import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore'
import {
  auth,
  db,
  defaultAdminCredentials,
  isFirebaseConfigured,
} from './firebase'
import type {
  DomainKey,
  MemberRecord,
  MemberRegistrationInput,
  MemberStatus,
} from '../types/chapter'

function assertFirebaseReady() {
  if (!isFirebaseConfigured || !auth || !db) {
    throw new Error(
      'Firebase is not configured yet. Add your project keys to a .env file (see .env.example) and restart the dev server.',
    )
  }
  return { auth, db }
}

function formatCreatedAt(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }
  if (typeof value === 'string') return value
  return 'Just now'
}

function mapDocToMember(uid: string, data: Record<string, unknown>): MemberRecord {
  return {
    uid,
    fullName: String(data.fullName ?? ''),
    email: String(data.email ?? ''),
    rollNumber: String(data.rollNumber ?? ''),
    yearDepartment: String(data.yearDepartment ?? ''),
    domain: (data.domain as DomainKey) ?? 'Web Development',
    profileUrl: String(data.profileUrl ?? ''),
    motivation: String(data.motivation ?? ''),
    role: 'member',
    status: (data.status as MemberStatus) ?? 'Active',
    createdAt: formatCreatedAt(data.createdAt),
  }
}

export async function registerMember(
  input: MemberRegistrationInput,
): Promise<MemberRecord> {
  const { auth: fbAuth, db: fbDb } = assertFirebaseReady()
  const normalizedEmail = input.email.trim().toLowerCase()

  if (defaultAdminCredentials.email && normalizedEmail === defaultAdminCredentials.email) {
    throw new Error('This email is reserved for the chapter admin account.')
  }

  const credential = await createUserWithEmailAndPassword(
    fbAuth,
    normalizedEmail,
    input.password,
  )

  await updateProfile(credential.user, {
    displayName: input.fullName.trim(),
  })

  const uid = credential.user.uid
  const memberPayload = {
    uid,
    fullName: input.fullName.trim(),
    email: input.email.trim().toLowerCase(),
    rollNumber: input.rollNumber.trim().toUpperCase(),
    yearDepartment: input.yearDepartment.trim(),
    domain: input.domain,
    profileUrl: input.profileUrl.trim(),
    motivation: input.motivation.trim(),
    role: 'member' as const,
    status: 'Active' as const,
    createdAt: serverTimestamp(),
  }

  await setDoc(doc(fbDb, 'members', uid), memberPayload)

  return {
    ...memberPayload,
    createdAt: 'Just now',
  }
}

export async function loginMember(email: string, password: string) {
  const { auth: fbAuth } = assertFirebaseReady()
  const credential = await signInWithEmailAndPassword(fbAuth, email.trim(), password)
  return credential.user
}

export async function fetchMemberProfile(uid: string): Promise<MemberRecord | null> {
  const { db: fbDb } = assertFirebaseReady()
  const snap = await getDoc(doc(fbDb, 'members', uid))
  if (!snap.exists()) return null
  return mapDocToMember(snap.id, snap.data())
}

export async function updateOwnMemberProfile(
  uid: string,
  updates: Pick<MemberRecord, 'domain' | 'profileUrl' | 'yearDepartment' | 'motivation'>,
) {
  const { db: fbDb } = assertFirebaseReady()
  await updateDoc(doc(fbDb, 'members', uid), {
    domain: updates.domain,
    profileUrl: updates.profileUrl.trim(),
    yearDepartment: updates.yearDepartment.trim(),
    motivation: updates.motivation.trim(),
  })
}

export async function checkIsAdmin(
  uid: string,
  email?: string | null,
): Promise<boolean> {
  const { db: fbDb } = assertFirebaseReady()
  if (
    email &&
    defaultAdminCredentials.email &&
    email.trim().toLowerCase() === defaultAdminCredentials.email
  ) {
    return true
  }
  try {
    const snap = await getDoc(doc(fbDb, 'admins', uid))
    return snap.exists()
  } catch {
    return false
  }
}

export async function loginAdmin(email: string, password: string) {
  const { auth: fbAuth } = assertFirebaseReady()
  const normalizedEmail = email.trim().toLowerCase()
  const matchesDefaultAdmin =
    Boolean(defaultAdminCredentials.email && defaultAdminCredentials.password) &&
    normalizedEmail === defaultAdminCredentials.email &&
    password === defaultAdminCredentials.password

  let user
  try {
    const credential = await signInWithEmailAndPassword(fbAuth, normalizedEmail, password)
    user = credential.user
  } catch (err) {
    const code = (err as { code?: string }).code ?? ''
    const canProvisionDefault =
      matchesDefaultAdmin &&
      (code === 'auth/user-not-found' || code === 'auth/invalid-credential')

    if (!canProvisionDefault) {
      throw err
    }

    const created = await createUserWithEmailAndPassword(
      fbAuth,
      normalizedEmail,
      password,
    )
    await updateProfile(created.user, { displayName: 'GDGC MSIT Admin' })
    user = created.user
  }

  const isAdmin = await checkIsAdmin(user.uid, user.email)
  if (!isAdmin) {
    throw new Error(
      `Signed in as ${user.email}, but UID "${user.uid}" is not listed in the Firestore "admins" collection.`,
    )
  }
  return user
}

function getCreatedAtMillis(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis()
  return 0
}

export async function listAllMembers(): Promise<MemberRecord[]> {
  const { db: fbDb } = assertFirebaseReady()
  const snapshot = await getDocs(collection(fbDb, 'members'))
  return snapshot.docs
    .sort((a, b) => getCreatedAtMillis(b.data().createdAt) - getCreatedAtMillis(a.data().createdAt))
    .map((item) => mapDocToMember(item.id, item.data()))
}

export async function updateMemberStatus(uid: string, status: MemberStatus) {
  const { db: fbDb } = assertFirebaseReady()
  await updateDoc(doc(fbDb, 'members', uid), { status })
}

export async function logoutAccount() {
  if (!auth) return
  await signOut(auth)
}
