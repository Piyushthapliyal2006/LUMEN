"use server"

import { z } from "zod"
import { db } from "@/lib/db"
import { userSettings } from "@/lib/db/schema"
import { getSignedInGoogleUserId } from "@/lib/google-session"
import { supportedLanguages } from "@/lib/settings-shared"

const settingsSchema = z.object({
  contactEmail: z
    .string()
    .trim()
    .max(254)
    .refine((value) => value === "" || z.string().email().safeParse(value).success),
  phoneNumber: z
    .string()
    .trim()
    .max(32)
    .refine((value) => value === "" || (/^\+?[\d\s().-]+$/.test(value) && value.replace(/\D/g, "").length >= 7)),
  appearance: z.enum(["light", "dark"]),
  language: z.enum(supportedLanguages),
  notificationsEnabled: z.boolean(),
})

export async function saveUserSettings(input: unknown) {
  const userId = await getSignedInGoogleUserId()
  if (!userId) return { ok: false as const, error: "unauthenticated" as const }

  const parsed = settingsSchema.safeParse(input)
  if (!parsed.success) return { ok: false as const, error: "invalid" as const }

  const values = {
    contactEmail: parsed.data.contactEmail || null,
    phoneNumber: parsed.data.phoneNumber || null,
    appearance: parsed.data.appearance,
    language: parsed.data.language,
    notificationsEnabled: parsed.data.notificationsEnabled,
    updatedAt: new Date(),
  }

  try {
    await db
      .insert(userSettings)
      .values({ userId, ...values })
      .onConflictDoUpdate({
        target: userSettings.userId,
        set: values,
      })
    return { ok: true as const }
  } catch {
    return { ok: false as const, error: "save-failed" as const }
  }
}
