import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  ArrowLeft,
  Download,
  ExternalLink,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { FirebaseNoticeBanner } from '../components/FirebaseNoticeBanner'
import { useAuth } from '../context/appContexts'
import { DOMAINS } from '../data/chapterData'
import { formatAuthError } from '../lib/firebaseErrors'
import {
  listAllMembers,
  loginAdmin,
  logoutAccount,
  updateMemberStatus,
} from '../lib/memberService'
import type { MemberRecord, MemberStatus } from '../types/chapter'

const STATUS_OPTIONS: MemberStatus[] = ['Active', 'Pending Review', 'Core Candidate']
const EMPTY_MEMBERS: MemberRecord[] = []

export function AdminDashboardPage() {
  const { user, isAdmin, loading, isConfigured, refreshProfile } = useAuth()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authSubmitting, setAuthSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [members, setMembers] = useState<MemberRecord[]>([])
  const [fetchingMembers, setFetchingMembers] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [domainFilter, setDomainFilter] = useState('All')
  const [selectedMember, setSelectedMember] = useState<MemberRecord | null>(null)

  const loadMembers = useCallback(async () => {
    if (!isAdmin) return
    setFetchingMembers(true)
    setError(null)
    try {
      const records = await listAllMembers()
      setMembers(records)
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setFetchingMembers(false)
    }
  }, [isAdmin])

  useEffect(() => {
    let active = true

    if (!isAdmin) {
      return () => {
        active = false
      }
    }

    listAllMembers()
      .then((records) => {
        if (active) setMembers(records)
      })
      .catch((err) => {
        if (active) setError(formatAuthError(err))
      })

    return () => {
      active = false
    }
  }, [isAdmin])

  const displayedMembers = isAdmin ? members : EMPTY_MEMBERS

  const handleAdminLogin = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)
    setAuthSubmitting(true)
    try {
      await loginAdmin(email, password)
      await refreshProfile()
    } catch (err) {
      setError(formatAuthError(err))
    } finally {
      setAuthSubmitting(false)
    }
  }

  const handleStatusChange = async (uid: string, nextStatus: MemberStatus) => {
    try {
      await updateMemberStatus(uid, nextStatus)
      setMembers((prev) =>
        prev.map((m) => (m.uid === uid ? { ...m, status: nextStatus } : m)),
      )
      setSelectedMember((prev) =>
        prev && prev.uid === uid ? { ...prev, status: nextStatus } : prev,
      )
    } catch (err) {
      setError(formatAuthError(err))
    }
  }

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return displayedMembers.filter((m) => {
      const matchesDomain = domainFilter === 'All' || m.domain === domainFilter
      const matchesSearch =
        !q ||
        m.fullName.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.rollNumber.toLowerCase().includes(q) ||
        m.yearDepartment.toLowerCase().includes(q)
      return matchesDomain && matchesSearch
    })
  }, [displayedMembers, searchQuery, domainFilter])

  const topDomain = useMemo(() => {
    if (displayedMembers.length === 0) return '—'
    const counts = new Map<string, number>()
    for (const m of displayedMembers) {
      counts.set(m.domain, (counts.get(m.domain) ?? 0) + 1)
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—'
  }, [displayedMembers])

  const handleExportCsv = () => {
    const headers = [
      'Full Name',
      'Email',
      'Roll ID',
      'Year & Department',
      'Primary Domain',
      'Status',
      'Profile URL',
      'Motivation',
      'Registered',
    ]
    const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`
    const rows = filteredMembers.map((m) =>
      [
        m.fullName,
        m.email,
        m.rollNumber,
        m.yearDepartment,
        m.domain,
        m.status,
        m.profileUrl,
        m.motivation,
        m.createdAt ?? '',
      ]
        .map(escapeCell)
        .join(','),
    )
    const csv = [headers.join(','), ...rows].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'gdgc-msit-members.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-[calc(100vh-140px)] bg-[#f8f9fa] py-12 transition-colors dark:bg-[#111210] sm:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5f6368] hover:text-[#202124] dark:text-[#a1a39b] dark:hover:text-[#f1f0e9]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to GDGC MSIT Home</span>
        </Link>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-[#dadce0] pb-6 dark:border-[#2d2f2a]">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#1e8e3e] dark:text-[#81c995]">
              <ShieldCheck className="h-4 w-4" />
              <span>Restricted Access // Admin Console</span>
            </p>
            <h1 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#202124] dark:text-[#f1f0e9]">
              Member Directory &amp; Records
            </h1>
          </div>

          {user && (
            <button
              type="button"
              onClick={() => void logoutAccount()}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#dadce0] bg-white px-4 text-xs font-medium text-[#202124] hover:bg-[#f1f3f4] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#f1f0e9]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out ({user.email})</span>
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

          {loading ? (
            <div className="rounded-2xl border border-[#dadce0] bg-white p-8 text-sm text-[#5f6368] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#a1a39b]">
              Verifying admin authorization...
            </div>
          ) : !isAdmin ? (
            <div className="mx-auto max-w-md rounded-2xl border border-[#dadce0] bg-white p-6 dark:border-[#2d2f2a] dark:bg-[#181917] sm:p-8">
              <div className="flex items-center gap-2.5 text-[#202124] dark:text-[#f1f0e9]">
                <Lock className="h-5 w-5 text-[#1e8e3e] dark:text-[#81c995]" />
                <h2 className="font-[family-name:var(--font-display)] text-xl font-bold">
                  Admin Sign In
                </h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
                Only authorized GDGC MSIT admins listed in Firestore{' '}
                <code className="font-mono">admins/{'{uid}'}</code> can view all
                registered members.
              </p>

              {user && (
                <div className="mt-4 rounded-xl border border-[#f9ab00]/40 bg-[#fef7e0] p-3 text-xs text-[#202124] dark:bg-[#f9ab00]/10 dark:text-[#f1f0e9]">
                  Currently signed in as <strong>{user.email}</strong> (not an
                  admin). To grant admin rights in Firebase Console, add a
                  document at{' '}
                  <code className="mt-1 block font-mono text-[11px] break-all">
                    admins/{user.uid}
                  </code>
                </div>
              )}

              <form onSubmit={handleAdminLogin} className="mt-5 space-y-4">
                <div>
                  <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="organizer@msit.edu"
                    className="mt-1.5 w-full rounded-xl border border-[#dadce0] bg-white px-3.5 py-2.5 text-sm text-[#202124] focus:border-[#1a73e8] focus:outline-none dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9]"
                  />
                </div>

                <div>
                  <label className="text-xs font-medium text-[#3c4043] dark:text-[#d7d6cf]">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Admin password"
                    className="mt-1.5 w-full rounded-xl border border-[#dadce0] bg-white px-3.5 py-2.5 text-sm text-[#202124] focus:border-[#1a73e8] focus:outline-none dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={authSubmitting || !isConfigured}
                  className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#202124] text-sm font-semibold text-white transition-colors hover:bg-black disabled:opacity-50 dark:bg-[#f1f0e9] dark:text-[#111210] dark:hover:bg-white"
                >
                  {authSubmitting ? 'Verifying...' : 'Access Admin Dashboard'}
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#dadce0] bg-white p-5 dark:border-[#2d2f2a] dark:bg-[#181917]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                    Total Registered Members
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#202124] dark:text-[#f1f0e9]">
                    {displayedMembers.length}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#dadce0] bg-white p-5 dark:border-[#2d2f2a] dark:bg-[#181917]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                    Top Preferred Domain
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#1a73e8] dark:text-[#8ab4f8]">
                    {topDomain}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#dadce0] bg-white p-5 dark:border-[#2d2f2a] dark:bg-[#181917]">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                    Core Candidates
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold text-[#1e8e3e] dark:text-[#81c995]">
                    {displayedMembers.filter((m) => m.status === 'Core Candidate').length}
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#dadce0] bg-white p-4 dark:border-[#2d2f2a] dark:bg-[#181917] md:flex-row md:items-center">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5f6368]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name, email, roll ID, or department..."
                    className="h-10 w-full rounded-xl border border-[#dadce0] bg-[#f8f9fa] pr-4 pl-10 text-sm text-[#202124] focus:border-[#1a73e8] focus:bg-white focus:outline-none dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9]"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={domainFilter}
                    onChange={(e) => setDomainFilter(e.target.value)}
                    className="h-10 rounded-xl border border-[#dadce0] bg-[#f8f9fa] px-3 text-xs font-medium text-[#202124] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9]"
                  >
                    <option value="All">All Domains</option>
                    {DOMAINS.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => void loadMembers()}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#dadce0] px-3.5 text-xs font-medium text-[#202124] hover:bg-[#f8f9fa] dark:border-[#2d2f2a] dark:text-[#f1f0e9] dark:hover:bg-[#20221f]"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${fetchingMembers ? 'animate-spin' : ''}`}
                    />
                    <span>Refresh</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleExportCsv}
                    disabled={filteredMembers.length === 0}
                    className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#1a73e8] px-4 text-xs font-semibold text-white hover:bg-[#1557b0] disabled:opacity-50 dark:bg-[#8ab4f8] dark:text-[#111210]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#dadce0] bg-white dark:border-[#2d2f2a] dark:bg-[#181917]">
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#dadce0] bg-[#f8f9fa] font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#a1a39b]">
                        <th className="px-5 py-3.5">Member</th>
                        <th className="px-5 py-3.5">Roll ID</th>
                        <th className="px-5 py-3.5">Year &amp; Dept</th>
                        <th className="px-5 py-3.5">Domain</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5">Joined</th>
                        <th className="px-5 py-3.5 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#dadce0] dark:divide-[#2d2f2a]">
                      {filteredMembers.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="px-5 py-10 text-center text-sm text-[#5f6368] dark:text-[#a1a39b]"
                          >
                            {fetchingMembers
                              ? 'Loading registered members from Firestore...'
                              : 'No matching member records found.'}
                          </td>
                        </tr>
                      ) : (
                        filteredMembers.map((member) => (
                          <tr
                            key={member.uid}
                            className="transition-colors hover:bg-[#f8f9fa] dark:hover:bg-[#20221f]"
                          >
                            <td className="px-5 py-4">
                              <p className="font-medium text-[#202124] dark:text-[#f1f0e9]">
                                {member.fullName}
                              </p>
                              <p className="text-xs text-[#5f6368] dark:text-[#a1a39b]">
                                {member.email}
                              </p>
                            </td>
                            <td className="px-5 py-4 font-mono text-xs text-[#3c4043] dark:text-[#d7d6cf]">
                              {member.rollNumber}
                            </td>
                            <td className="px-5 py-4 text-xs text-[#3c4043] dark:text-[#d7d6cf]">
                              {member.yearDepartment}
                            </td>
                            <td className="px-5 py-4">
                              <span className="rounded-full border border-[#dadce0] bg-[#f8f9fa] px-2.5 py-1 text-xs font-medium text-[#202124] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9]">
                                {member.domain}
                              </span>
                            </td>
                            <td className="px-5 py-4">
                              <select
                                value={member.status}
                                onChange={(e) =>
                                  void handleStatusChange(
                                    member.uid,
                                    e.target.value as MemberStatus,
                                  )
                                }
                                className="rounded-lg border border-[#dadce0] bg-white px-2.5 py-1 text-xs font-medium text-[#202124] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9]"
                              >
                                {STATUS_OPTIONS.map((status) => (
                                  <option key={status} value={status}>
                                    {status}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="px-5 py-4 font-mono text-xs text-[#5f6368] dark:text-[#a1a39b]">
                              {member.createdAt}
                            </td>
                            <td className="px-5 py-4 text-right">
                              <button
                                type="button"
                                onClick={() => setSelectedMember(member)}
                                className="rounded-full border border-[#dadce0] px-3 py-1 text-xs font-medium text-[#1a73e8] hover:bg-[#e8f0fe] dark:border-[#2d2f2a] dark:text-[#8ab4f8] dark:hover:bg-[#1a73e8]/15"
                              >
                                Inspect
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedMember(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-[#dadce0] bg-white p-6 shadow-xl dark:border-[#2d2f2a] dark:bg-[#181917]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#dadce0] pb-4 dark:border-[#2d2f2a]">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                  Member Record • {selectedMember.rollNumber}
                </p>
                <h3 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-[#202124] dark:text-[#f1f0e9]">
                  {selectedMember.fullName}
                </h3>
                <p className="text-xs text-[#5f6368] dark:text-[#a1a39b]">
                  {selectedMember.email}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close record dialog"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#dadce0] text-[#5f6368] dark:border-[#2d2f2a] dark:text-[#a1a39b]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#f8f9fa] p-3 dark:bg-[#111210]">
                  <p className="font-mono text-[10px] uppercase text-[#5f6368] dark:text-[#a1a39b]">
                    Year &amp; Dept
                  </p>
                  <p className="mt-1 font-medium text-[#202124] dark:text-[#f1f0e9]">
                    {selectedMember.yearDepartment}
                  </p>
                </div>
                <div className="rounded-xl bg-[#f8f9fa] p-3 dark:bg-[#111210]">
                  <p className="font-mono text-[10px] uppercase text-[#5f6368] dark:text-[#a1a39b]">
                    Primary Domain
                  </p>
                  <p className="mt-1 font-medium text-[#1a73e8] dark:text-[#8ab4f8]">
                    {selectedMember.domain}
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-[#f8f9fa] p-3 dark:bg-[#111210]">
                <p className="font-mono text-[10px] uppercase text-[#5f6368] dark:text-[#a1a39b]">
                  Why Join GDGC MSIT
                </p>
                <p className="mt-1 leading-relaxed text-[#202124] dark:text-[#f1f0e9]">
                  {selectedMember.motivation}
                </p>
              </div>

              {selectedMember.profileUrl && (
                <a
                  href={selectedMember.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a73e8] hover:underline dark:text-[#8ab4f8]"
                >
                  <span>Open GitHub / LinkedIn Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
