import type { Metadata } from "next"
import { cookies } from "next/headers"
import { getSignedInGoogleUserId } from "@/lib/google-session"
import { isAppLanguage, type UserSettings } from "@/lib/settings-shared"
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
  const cookieStore = await cookies()
  const accountEmail = decodeCookieValue(cookieStore.get("lumen-account-email")?.value)
  const accountName = decodeCookieValue(cookieStore.get("lumen-account-name")?.value) || "Lumen account"
  const appearance = cookieStore.get("lumen-appearance")?.value === "dark" ? "dark" : "light"
  const savedLanguage = cookieStore.get("lumen-language")?.value ?? "en"
  const language = isAppLanguage(savedLanguage) ? savedLanguage : "en"
  const initialSettings: UserSettings = userId
    ? await loadUserSettings(userId, accountEmail)
    : {
        contactEmail: accountEmail,
        phoneNumber: "",
        appearance,
        language,
        notificationsEnabled: true,
      }

  return (
    <SettingsClient
      initialSettings={initialSettings}
      accountName={accountName}
      accountEmail={accountEmail}
    />
  )
}
