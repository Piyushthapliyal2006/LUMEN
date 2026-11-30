import { NextResponse } from "next/server"
import { GOOGLE_SESSION_COOKIE } from "@/lib/google-session"

const AUTH_COOKIES = [
  GOOGLE_SESSION_COOKIE,
  "lumen-account-created",
  "lumen-account-name",
  "lumen-account-email",
  "lumen-account-picture",
  "lumen-google-state",
  "lumen-google-return",
]

export async function POST() {
  const response = NextResponse.json({ ok: true })
  for (const name of AUTH_COOKIES) {
    response.cookies.set(name, "", {
      expires: new Date(0),
      httpOnly: name === GOOGLE_SESSION_COOKIE || name === "lumen-account-created",
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
    })
  }
  return response
}
