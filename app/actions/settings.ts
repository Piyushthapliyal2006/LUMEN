"use server"

import { cookies } from "next/headers"
import { z } from "zod"
import { db } from "@/lib/db"
import { userSettings } from "@/lib/db/schema"
import { getSignedInGoogleUserId } from "@/lib/google-session"
import { supportedLanguages } from "@/lib/settings-shared"

const settingsSchema = z.object({
  appearance: z.enum(["light", "dark"]),
  language: z.enum(supportedLanguages),
})

export async function saveUserSettings(input: unknown) {
  const parsed = settingsSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const, error: "invalid" as const }

  const userId = await getSignedInGoogleUserId()
  const cookieStore = await cookies()
  const values = {
    appearance: parsed.data.appearance,
    language: parsed.data.language,
    updatedAt: new Date(),
  }

  try {
    if (userId) {
      await db
        .insert(userSettings)
        .values({ userId, ...values })
        .onConflictDoUpdate({
          target: userSettings.userId,
          set: values,
        })
    }

    const cookieOptions = {
      httpOnly: true,
      sameSite: "lax" as const,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    }
    cookieStore.set("lumen-appearance", parsed.data.appearance, cookieOptions)
    cookieStore.set("lumen-language", parsed.data.language, cookieOptions)
    return { ok: true as const }
  } catch {
    return { ok: false as const, error: "save-failed" as const }
  }
}
