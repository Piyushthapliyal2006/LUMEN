import { drizzle } from "drizzle-orm/node-postgres"
import { Pool } from "pg"
import * as schema from "./schema"

const globalForDatabase = globalThis as typeof globalThis & { lumenPool?: Pool }

export const pool =
  globalForDatabase.lumenPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  })

if (process.env.NODE_ENV !== "production") {
  globalForDatabase.lumenPool = pool
}

export const db = drizzle(pool, { schema })
