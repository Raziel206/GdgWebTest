import { useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  LogOut,
  Save,
  UserPlus,
} from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { FirebaseNoticeBanner } from '../components/FirebaseNoticeBanner'
import { useAuth } from '../context/appContexts'
import { DOMAINS } from '../data/chapterData'
import { formatAuthError } from '../lib/firebaseErrors'
import {
  loginMember,
  logoutAccount,
  registerMember,
  updateOwnMemberProfile,
} from '../lib/memberService'
import type { DomainKey, MemberRecord, MemberRegistrationInput } from '../types/chapter'

const DOMAIN_OPTIONS: DomainKey[] = DOMAINS.map((d) => d.name)

const INPUT_CLASS =
  'mt-1.5 w-full rounded-xl border border-[#dadce0] bg-white px-3.5 py-2.5 text-sm text-[#202124] placeholder:text-[#80868b] focus:border-[#1a73e8] focus:outline-none dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9] dark:focus:border-[#8ab4f8]'

interface MemberProfileEditorProps {
  uid: string
  initialProfile: MemberRecord | null
  isConfigured: boolean
  onSaved: () => Promise<void>
  onError: (message: string) => void
  onSuccess: (message: string) => void
}

function MemberProfileEditor({
  uid,
  initialProfile,
  isConfigured,
  onSaved,
  onError,
  onSuccess,
}: MemberProfileEditorProps) {
  const [domain, setDomain] = useState<DomainKey>(
    initialProfile?.domain ?? 'Web Development',
  )
  const [yearDepartment, setYearDepartment] = useState(
    initialProfile?.yearDepartment ?? '',
  )
  const [profileUrl, setProfileUrl] = useState(initialProfile?.profileUrl ?? '')
  const [motivation, setMotivation] = useState(initialProfile?.motivation ?? '')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await updateOwnMemberProfile(uid, {
        domain,
        yearDepartment,
        profileUrl,
        motivation,
      })
      await onSaved()
      onSuccess('Profile updated in Firestore.')
    } catch (err) {
      onError(formatAuthError(err))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#dadce0] bg-white p-6 dark:border-[#2d2f2a] dark:bg-[#181917] md:col-span-7"
    >
      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#202124] dark:text-[#f1f0e9]">
        Update Chapter Details
      </h3>
      <p className="mt-1 text-xs text-[#5f6368] dark:text-[#a1a39b]">
        Changes sync directly to your Firestore member document.
      </p>

      <div className="mt-5 space-y-4">
        <div>
          <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
            Primary Domain
          </label>
          <select
            value={domain}
            onChange={(e) => setDomain(e.target.value as DomainKey)}
            className={INPUT_CLASS}
          >
            {DOMAIN_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
            Year &amp; Department
          </label>
          <input
            type="text"
            required
            value={yearDepartment}
            onChange={(e) => setYearDepartment(e.target.value)}
            placeholder="e.g. 2nd Year • CSE"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
            GitHub / LinkedIn URL
          </label>
          <input
            type="url"
            required
            value={profileUrl}
            onChange={(e) => setProfileUrl(e.target.value)}
            placeholder="https://github.com/username"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
            Why do you want to join GDGC MSIT?
          </label>
          <textarea
            rows={3}
            required
            value={motivation}
            onChange={(e) => setMotivation(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting || !isConfigured}
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-full bg-[#1a73e8] px-5 text-xs font-semibold text-white hover:bg-[#1557b0] disabled:opacity-50 dark:bg-[#8ab4f8] dark:text-[#111210]"
      >
        <Save className="h-3.5 w-3.5" />
        <span>{submitting ? 'Saving...' : 'Save Changes'}</span>
      </button>
    </form>
  )
}

export function MemberPortalPage() {
  const [searchParams] = useSearchParams()
  const initialDomain = searchParams.get('domain')
  const matchedDomain = DOMAIN_OPTIONS.find((d) => d === initialDomain) ?? 'Web Development'

  const { user, memberProfile, loading, isConfigured, refreshProfile } = useAuth()

  const [mode, setMode] = useState<'register' | 'login'>('register')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [successMsg, setSuccessMsg] = useState<string | null>(null)

  const [regForm, setRegForm] = useState<MemberRegistrationInput>({
    fullName: '',
    email: '',
    password: '',
    rollNumber: '',
    yearDepartment: '',
    domain: matchedDomain,
    profileUrl: '',
    motivation: '',
  })

  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  const handleRegister = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMsg(null)
    setSubmitting(true)
    try {
      await registerMember(regForm)
      await refreshProfile()
      setSuccessMsg('Welcome to GDGC MSIT! Your member record is now stored in Firestore.')
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setSuccessMsg(null)
    setSubmitting(true)
    try {
      await loginMember(loginEmail, loginPassword)
      await refreshProfile()
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setSubmitting(false)
    }
  }

  const handleLogout = async () => {
    setError(null)
    setSuccessMsg(null)
    await logoutAccount()
  }

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#f8f9fa] py-12 transition-colors dark:bg-[#111210] sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5f6368] hover:text-[#202124] dark:text-[#a1a39b] dark:hover:text-[#f1f0e9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to GDGC MSIT Home</span>
        </Link>

        <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[#dadce0] pb-6 dark:border-[#2d2f2a] sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#1a73e8] dark:text-[#8ab4f8]">
              Member Portal // Firebase Auth + Firestore
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#202124] dark:text-[#f1f0e9]">
              {user ? 'Your Member Hub' : 'Join GDGC MSIT as a Member'}
            </h1>
          </div>
          {user && (
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#dadce0] bg-white px-4 text-xs font-medium text-[#202124] hover:bg-[#f1f3f4] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#f1f0e9]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        <div className="mt-8">
          {!isConfigured && <FirebaseNoticeBanner />}

          {error && (
            <div className="mb-6 rounded-xl border border-[#ea4335]/40 bg-[#fce8e6] px-4 py-3 text-sm text-[#c5221f] dark:bg-[#ea4335]/15 dark:text-[#f28b82]">
              {error}
            </div>
          )}

          {successMsg && (
            <div className="mb-6 flex items-center gap-2 rounded-xl border border-[#1e8e3e]/40 bg-[#e6f4ea] px-4 py-3 text-sm text-[#137333] dark:bg-[#1e8e3e]/15 dark:text-[#81c995]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {loading || (submitting && !memberProfile) ? (
            <div className="rounded-2xl border border-[#dadce0] bg-white p-8 text-sm text-[#5f6368] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#a1a39b]">
              {submitting ? 'Setting up your member profile...' : 'Checking authentication session...'}
            </div>
          ) : user ? (
            <div className="grid gap-6 md:grid-cols-12">
              <div className="rounded-2xl border border-[#dadce0] bg-white p-6 dark:border-[#2d2f2a] dark:bg-[#181917] md:col-span-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                  Digital Chapter Card
                </p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#202124] dark:text-[#f1f0e9]">
                  {memberProfile?.fullName || user.displayName || 'Chapter Member'}
                </h2>
                <p className="text-xs text-[#5f6368] dark:text-[#a1a39b]">
                  {memberProfile?.email || user.email}
                </p>

                <div className="mt-5 space-y-3 border-t border-[#dadce0] pt-4 text-xs dark:border-[#2d2f2a]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5f6368] dark:text-[#a1a39b]">Roll / ID</span>
                    <span className="font-mono font-medium text-[#202124] dark:text-[#f1f0e9]">
                      {memberProfile?.rollNumber || '—'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5f6368] dark:text-[#a1a39b]">Track</span>
                    <span className="font-medium text-[#1a73e8] dark:text-[#8ab4f8]">
                      {memberProfile?.domain || '—'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5f6368] dark:text-[#a1a39b]">Status</span>
                    <span className="rounded-full bg-[#e6f4ea] px-2.5 py-0.5 font-medium text-[#137333] dark:bg-[#1e8e3e]/20 dark:text-[#81c995]">
                      {memberProfile?.status || 'Active'}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[#5f6368] dark:text-[#a1a39b]">Registered</span>
                    <span className="font-mono text-[#202124] dark:text-[#f1f0e9]">
                      {memberProfile?.createdAt || '—'}
                    </span>
                  </div>
                </div>

                {memberProfile?.profileUrl && (
                  <a
                    href={memberProfile.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#1a73e8] hover:underline dark:text-[#8ab4f8]"
                  >
                    <span>Linked GitHub / LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <MemberProfileEditor
                key={`${user.uid}-${memberProfile?.domain ?? ''}-${memberProfile?.yearDepartment ?? ''}`}
                uid={user.uid}
                initialProfile={memberProfile}
                isConfigured={isConfigured}
                onSaved={refreshProfile}
                onError={(msg) => {
                  setSuccessMsg(null)
                  setError(msg)
                }}
                onSuccess={(msg) => {
                  setError(null)
                  setSuccessMsg(msg)
                }}
              />
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-[#dadce0] bg-white dark:border-[#2d2f2a] dark:bg-[#181917]">
              <div className="grid grid-cols-2 border-b border-[#dadce0] dark:border-[#2d2f2a]">
                <button
                  type="button"
                  onClick={() => {
                    setMode('register')
                    setError(null)
                  }}
                  className={`py-4 text-sm font-semibold transition-colors ${
                    mode === 'register'
                      ? 'border-b-2 border-[#1a73e8] bg-white text-[#1a73e8] dark:border-[#8ab4f8] dark:bg-[#181917] dark:text-[#8ab4f8]'
                      : 'bg-[#f8f9fa] text-[#5f6368] hover:text-[#202124] dark:bg-[#111210] dark:text-[#a1a39b]'
                  }`}
                >
                  Join as a Member (Register)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login')
                    setError(null)
                  }}
                  className={`py-4 text-sm font-semibold transition-colors ${
                    mode === 'login'
                      ? 'border-b-2 border-[#1a73e8] bg-white text-[#1a73e8] dark:border-[#8ab4f8] dark:bg-[#181917] dark:text-[#8ab4f8]'
                      : 'bg-[#f8f9fa] text-[#5f6368] hover:text-[#202124] dark:bg-[#111210] dark:text-[#a1a39b]'
                  }`}
                >
                  Existing Member Login
                </button>
              </div>

              {mode === 'register' ? (
                <form onSubmit={handleRegister} className="p-6 sm:p-8">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.fullName}
                        onChange={(e) =>
                          setRegForm({ ...regForm, fullName: e.target.value })
                        }
                        placeholder="e.g. Aarav Chatterjee"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={regForm.email}
                        onChange={(e) =>
                          setRegForm({ ...regForm, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                        Password (min 6 characters) *
                      </label>
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={regForm.password}
                        onChange={(e) =>
                          setRegForm({ ...regForm, password: e.target.value })
                        }
                        placeholder="Create a password"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                        College Roll / Student ID *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.rollNumber}
                        onChange={(e) =>
                          setRegForm({ ...regForm, rollNumber: e.target.value })
                        }
                        placeholder="e.g. MSIT-2025-142"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                        Year &amp; Department *
                      </label>
                      <input
                        type="text"
                        required
                        value={regForm.yearDepartment}
                        onChange={(e) =>
                          setRegForm({ ...regForm, yearDepartment: e.target.value })
                        }
                        placeholder="e.g. 2nd Year • CSE"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                        Primary Domain *
                      </label>
                      <select
                        value={regForm.domain}
                        onChange={(e) =>
                          setRegForm({
                            ...regForm,
                            domain: e.target.value as DomainKey,
                          })
                        }
                        className={INPUT_CLASS}
                      >
                        {DOMAIN_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                      GitHub / LinkedIn URL *
                    </label>
                    <input
                      type="url"
                      required
                      value={regForm.profileUrl}
                      onChange={(e) =>
                        setRegForm({ ...regForm, profileUrl: e.target.value })
                      }
                      placeholder="https://github.com/your-handle"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="mt-4">
                    <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                      Why do you want to join GDGC MSIT? *
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={regForm.motivation}
                      onChange={(e) =>
                        setRegForm({ ...regForm, motivation: e.target.value })
                      }
                      placeholder="Tell us what you want to learn, build, or contribute..."
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#dadce0] pt-5 dark:border-[#2d2f2a]">
                    <p className="text-xs text-[#5f6368] dark:text-[#a1a39b]">
                      Stored securely in Firebase Authentication &amp; Cloud Firestore.
                    </p>
                    <button
                      type="submit"
                      disabled={submitting || !isConfigured}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1a73e8] px-6 text-sm font-semibold text-white hover:bg-[#1557b0] disabled:opacity-50 dark:bg-[#8ab4f8] dark:text-[#111210]"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>{submitting ? 'Creating Account...' : 'Register & Join'}</span>
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-4 p-6 sm:p-8">
                  <div>
                    <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                      Registered Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                      Password *
                    </label>
                    <input
                      type="password"
                      required
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your password"
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting || !isConfigured}
                      className="inline-flex h-11 items-center justify-center rounded-full bg-[#1a73e8] px-6 text-sm font-semibold text-white hover:bg-[#1557b0] disabled:opacity-50 dark:bg-[#8ab4f8] dark:text-[#111210]"
                    >
                      {submitting ? 'Signing In...' : 'Sign In as Member'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
