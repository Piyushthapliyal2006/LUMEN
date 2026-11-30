import type React from "react"
import type { Metadata } from "next"
import { cookies } from "next/headers"
import { Geist, Geist_Mono, Noto_Sans_Arabic, Noto_Sans_Devanagari } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { AppPreferencesProvider } from "@/components/app-preferences-provider"
import { getSignedInGoogleUserId } from "@/lib/google-session"
import { isAppLanguage } from "@/lib/settings-shared"
import { loadUserSettings } from "@/lib/user-settings"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const _arabic = Noto_Sans_Arabic({ subsets: ["arabic"], variable: "--font-arabic" })
const _devanagari = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-devanagari" })

export const metadata: Metadata = {
  title: "Search AI - Modern AI Search Interface",
  description: "A modern, clean AI search interface inspired by Perplexity",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const userId = await getSignedInGoogleUserId()
  const preferences = userId ? await loadUserSettings(userId) : null
  const cookieStore = await cookies()
  const cookieLanguage = cookieStore.get("lumen-language")?.value ?? "en"
  const language = preferences && isAppLanguage(preferences.language)
    ? preferences.language
    : isAppLanguage(cookieLanguage)
      ? cookieLanguage
      : "en"
  const appearance = preferences?.appearance === "dark"
    ? "dark"
    : !preferences && cookieStore.get("lumen-appearance")?.value === "dark"
      ? "dark"
      : "light"

  return (
    <html lang={language} dir={language === "ar" ? "rtl" : "ltr"} className={appearance === "dark" ? "dark" : undefined}>
      <body className={`font-sans antialiased ${_arabic.variable} ${_devanagari.variable}`}>
        <AppPreferencesProvider initialLanguage={language} initialAppearance={appearance}>
          {children}
          <Analytics />
        </AppPreferencesProvider>
      </body>
    </html>
  )
}
