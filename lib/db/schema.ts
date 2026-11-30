import { boolean, pgTable, text, timestamp } from "drizzle-orm/pg-core"

export const userSettings = pgTable("lumen_user_settings", {
  userId: text("user_id").primaryKey(),
  contactEmail: text("contact_email"),
  phoneNumber: text("phone_number"),
  appearance: text("appearance").notNull().default("light"),
  language: text("language").notNull().default("en"),
  notificationsEnabled: boolean("notifications_enabled").notNull().default(true),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
})
