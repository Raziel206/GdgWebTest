export function formatAuthError(error: unknown): string {
  if (!(error instanceof Error)) return 'Something went wrong. Please try again.'

  const msg = error.message
  if (msg.includes('auth/configuration-not-found')) {
    return 'Firebase Authentication is not initialized yet for project "gdgwebtest". Open Firebase Console -> Authentication -> Get Started and enable Email/Password.'
  }
  if (msg.includes('auth/operation-not-allowed')) {
    return 'Email/Password sign-in is disabled. Enable it in Firebase Console -> Authentication -> Sign-in method.'
  }
  if (msg.includes('auth/email-already-in-use')) {
    return 'An account with this email is already registered. Try logging in instead.'
  }
  if (msg.includes('auth/invalid-credential') || msg.includes('auth/wrong-password')) {
    return 'Invalid email or password. Please check your credentials and try again.'
  }
  if (msg.includes('auth/user-not-found')) {
    return 'No account found with this email. Please register first.'
  }
  if (msg.includes('auth/weak-password')) {
    return 'Password should be at least 6 characters.'
  }
  if (msg.includes('auth/too-many-requests')) {
    return 'Too many attempts. Please wait a moment and try again.'
  }
  if (msg.includes('permission-denied')) {
    return 'Firestore permission denied. Make sure you deployed firestore.rules and authorized this account.'
  }
  return msg
}

