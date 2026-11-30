"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useRouter } from "next/navigation"
import { saveUserSettings } from "@/app/actions/settings"
import { getAppMessage, type AppMessageKey } from "@/lib/app-translations"
import type { AppLanguage, Appearance } from "@/lib/settings-shared"

type AppPreferences = {
  language: AppLanguage
  appearance: Appearance
}

type AppPreferencesContextValue = AppPreferences & {
  t: (key: AppMessageKey) => string
  updatePreferences: (updates: Partial<AppPreferences>) => Promise<boolean>
}

const AppPreferencesContext = createContext<AppPreferencesContextValue | null>(null)

export function AppPreferencesProvider({
  children,
  initialLanguage,
  initialAppearance,
}: {
  children: ReactNode
  initialLanguage: AppLanguage
  initialAppearance: Appearance
}) {
  const router = useRouter()
  const [preferences, setPreferences] = useState<AppPreferences>({
    language: initialLanguage,
    appearance: initialAppearance,
  })
  const preferencesRef = useRef(preferences)
  const saveQueueRef = useRef<Promise<void>>(Promise.resolve())

  useEffect(() => {
    preferencesRef.current = preferences
    document.documentElement.classList.toggle("dark", preferences.appearance === "dark")
    document.documentElement.lang = preferences.language
    document.documentElement.dir = preferences.language === "ar" ? "rtl" : "ltr"
  }, [preferences])

  const updatePreferences = useCallback(async (updates: Partial<AppPreferences>) => {
    const nextPreferences = { ...preferencesRef.current, ...updates }
    preferencesRef.current = nextPreferences
    setPreferences(nextPreferences)

    const saveRequest = saveQueueRef.current.then(() => saveUserSettings(nextPreferences))
    saveQueueRef.current = saveRequest.then(() => undefined, () => undefined)

    try {
      const result = await saveRequest
      if (result.ok) router.refresh()
      return result.ok
    } catch {
      return false
    }
  }, [router])

  const t = useCallback((key: AppMessageKey) => getAppMessage(preferences.language, key), [preferences.language])
  const contextValue = useMemo(
    () => ({ ...preferences, t, updatePreferences }),
    [preferences, t, updatePreferences],
  )

  return <AppPreferencesContext.Provider value={contextValue}>{children}</AppPreferencesContext.Provider>
}

export function useAppPreferences() {
  const context = useContext(AppPreferencesContext)
  if (!context) throw new Error("useAppPreferences must be used inside AppPreferencesProvider")
  return context
}
