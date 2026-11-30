export function getGoogleAppOrigin(requestUrl: URL) {
  for (const configuredUrl of [process.env.AUTH_URL, process.env.NEXTAUTH_URL]) {
    if (!configuredUrl) continue

    try {
      const parsedUrl = new URL(configuredUrl)
      if (
        parsedUrl.protocol === "https:" ||
        parsedUrl.hostname === "localhost" ||
        parsedUrl.hostname === "127.0.0.1"
      ) {
        return parsedUrl.origin
      }
    } catch {
      continue
    }
  }

  return requestUrl.origin.replace("://0.0.0.0", "://localhost")
}
