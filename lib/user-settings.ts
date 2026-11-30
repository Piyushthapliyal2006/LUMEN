import { eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { userSettings } from "@/lib/db/schema"
import { isAppLanguage, type UserSettings } from "@/lib/settings-shared"

export async function loadUserSettings(userId: string, fallbackEmail = ""): Promise<UserSettings> {
  const [row] = await db
    .select({
      contactEmail: userSettings.contactEmail,
      phoneNumber: userSettings.phoneNumber,
      appearance: userSettings.appearance,
      language: userSettings.language,
      notificationsEnabled: userSettings.notificationsEnabled,
    })
    .from(userSettings)
    .where(eq(userSettings.userId, userId))
    .limit(1)

  return {
    contactEmail: row?.contactEmail ?? fallbackEmail,
    phoneNumber: row?.phoneNumber ?? "",
    appearance: row?.appearance === "dark" ? "dark" : "light",
    language: row && isAppLanguage(row.language) ? row.language : "en",
    notificationsEnabled: row?.notificationsEnabled ?? true,
  }
}
