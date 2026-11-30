export function startGoogleSignIn() {
  const signInPath = "/api/auth/google"

  if (window.self !== window.top) {
    window.open(signInPath, "_blank", "noopener,noreferrer")
    return
  }

  window.location.assign(signInPath)
}
