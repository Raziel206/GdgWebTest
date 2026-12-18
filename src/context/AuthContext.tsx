import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { onAuthStateChanged, type User } from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../lib/firebase'
import { checkIsAdmin, fetchMemberProfile } from '../lib/memberService'
import type { MemberRecord } from '../types/chapter'
import { AuthContext } from './appContexts'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [memberProfile, setMemberProfile] = useState<MemberRecord | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(isFirebaseConfigured)

  const syncUserMetadata = useCallback(async (currentUser: User | null) => {
    if (!currentUser) {
      setMemberProfile(null)
      setIsAdmin(false)
      return
    }

    const [profile, adminFlag] = await Promise.all([
      fetchMemberProfile(currentUser.uid).catch(() => null),
      checkIsAdmin(currentUser.uid, currentUser.email).catch(() => false),
    ])

    setMemberProfile(profile)
    setIsAdmin(adminFlag)
  }, [])

  useEffect(() => {
    if (!auth) return

    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser)
      await syncUserMetadata(nextUser)
      setLoading(false)
    })

    return unsubscribe
  }, [syncUserMetadata])

  const refreshProfile = useCallback(async () => {
    await syncUserMetadata(auth?.currentUser ?? user)
  }, [syncUserMetadata, user])

  return (
    <AuthContext.Provider
      value={{
        user,
        memberProfile,
        isAdmin,
        loading,
        isConfigured: isFirebaseConfigured,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
