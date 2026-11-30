import { createHmac, timingSafeEqual } from "node:crypto"
import { cookies } from "next/headers"

export const GOOGLE_SESSION_COOKIE = "lumen-google-session"
const SESSION_LIFETIME_SECONDS = 60 * 60 * 24 * 30

type SessionPayload = {
  userId: string
  issuedAt: number
}

function signPayload(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url")
}

export function createGoogleSessionToken(userId: string) {
  const secret = process.env.GOOGLE_CLIENT_SECRET
  if (!secret) throw new Error("Google OAuth is not configured")

  const payload = Buffer.from(
    JSON.stringify({ userId, issuedAt: Math.floor(Date.now() / 1000) } satisfies SessionPayload),
  ).toString("base64url")

  return `${payload}.${signPayload(payload, secret)}`
}

export function verifyGoogleSessionToken(token?: string) {
  const secret = process.env.GOOGLE_CLIENT_SECRET
  if (!secret || !token) return null

  const [payload, signature, ...extra] = token.split(".")
  if (!payload || !signature || extra.length > 0) return null

  const expected = Buffer.from(signPayload(payload, secret))
  const received = Buffer.from(signature)
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as SessionPayload
    const now = Math.floor(Date.now() / 1000)
    if (
      typeof session.userId !== "string" ||
      session.userId.length === 0 ||
      session.userId.length > 256 ||
      typeof session.issuedAt !== "number" ||
      session.issuedAt > now + 60 ||
      now - session.issuedAt > SESSION_LIFETIME_SECONDS
    ) {
      return null
    }
    return session.userId
  } catch {
    return null
  }
}

export async function getSignedInGoogleUserId() {
  const cookieStore = await cookies()
  return verifyGoogleSessionToken(cookieStore.get(GOOGLE_SESSION_COOKIE)?.value)
}
