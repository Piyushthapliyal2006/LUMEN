import type { Metadata } from "next"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { getSignedInGoogleUserId } from "@/lib/google-session"
import { loadUserSettings } from "@/lib/user-settings"
import { SettingsClient } from "./settings-client"

export const metadata: Metadata = {
  title: "Settings | Lumen",
  description: "Manage your Lumen profile, appearance, language, and notifications.",
}

function decodeCookieValue(value?: string) {
  if (!value) return ""
  try {
    return decodeURIComponent(value)
  } catch {
    return value
  }
}

export default async function SettingsPage() {
  const userId = await getSignedInGoogleUserId()
  if (!userId) redirect("/api/auth/google?next=%2Fsettings")

  const cookieStore = await cookies()
  const initialSettings = await loadUserSettings(
    userId,
    decodeCookieValue(cookieStore.get("lumen-account-email")?.value),
  )
  const accountName = decodeCookieValue(cookieStore.get("lumen-account-name")?.value) || "Lumen account"

  return <SettingsClient initialSettings={initialSettings} accountName={accountName} />
}
