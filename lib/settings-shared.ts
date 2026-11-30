export const supportedLanguages = ["en", "es", "fr", "de", "hi", "ar", "ja", "zh", "pt"] as const

export type AppLanguage = (typeof supportedLanguages)[number]
export type Appearance = "light" | "dark"

export type UserSettings = {
  contactEmail: string
  phoneNumber: string
  appearance: Appearance
  language: AppLanguage
  notificationsEnabled: boolean
}

export function isAppLanguage(value: string): value is AppLanguage {
  return supportedLanguages.includes(value as AppLanguage)
}
