import { useState } from 'react'
import { ArrowUpRight, Menu, ShieldCheck, UserCheck, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/appContexts'
import { BrandMark } from './BrandMark'
import { ThemeToggle } from './ThemeToggle'

const SECTION_LINKS = [
  { label: 'Overview', href: '#overview' },
  { label: 'Domains', href: '#domains' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'FAQ', href: '#faq' },
]

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const { user, isAdmin } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  const handleSectionClick = (hash: string) => {
    setDrawerOpen(false)
    if (location.pathname !== '/') {
      navigate('/' + hash)
      return
    }
    const target = document.querySelector(hash)
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#dadce0]/80 bg-white/90 backdrop-blur-md transition-colors dark:border-[#2d2f2a] dark:bg-[#111210]/90">
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1a73e8]"
        >
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {SECTION_LINKS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleSectionClick(item.href)}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-[#5f6368] transition-colors hover:bg-[#f1f3f4] hover:text-[#202124] dark:text-[#a1a39b] dark:hover:bg-[#20221f] dark:hover:text-[#f1f0e9]"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />

          <Link
            to="/admin"
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#dadce0] px-3.5 text-xs font-medium text-[#3c4043] transition-colors hover:border-[#202124]/40 hover:bg-[#f8f9fa] dark:border-[#2d2f2a] dark:text-[#d7d6cf] dark:hover:bg-[#181917]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#1e8e3e] dark:text-[#81c995]" />
            <span>{isAdmin ? 'Admin Console' : 'Admin'}</span>
          </Link>

          <Link
            to="/portal"
            className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#1a73e8] px-4 text-xs font-semibold text-white transition-all hover:bg-[#1557b0] active:scale-[0.98] dark:bg-[#8ab4f8] dark:text-[#111210] dark:hover:bg-[#aecbfa]"
          >
            {user ? (
              <>
                <UserCheck className="h-3.5 w-3.5" />
                <span>Member Hub</span>
              </>
            ) : (
              <>
                <span>Join Chapter</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </>
            )}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#dadce0] text-[#202124] dark:border-[#2d2f2a] dark:text-[#f1f0e9]"
          >
            {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {drawerOpen && (
        <div className="border-t border-[#dadce0] bg-white px-4 py-4 dark:border-[#2d2f2a] dark:bg-[#111210] lg:hidden">
          <div className="flex flex-col gap-1">
            {SECTION_LINKS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleSectionClick(item.href)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#202124] hover:bg-[#f1f3f4] dark:text-[#f1f0e9] dark:hover:bg-[#181917]"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[11px] text-[#5f6368] dark:text-[#a1a39b]">
                  →
                </span>
              </button>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#dadce0] pt-4 dark:border-[#2d2f2a]">
            <Link
              to="/admin"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[#dadce0] text-xs font-medium text-[#202124] dark:border-[#2d2f2a] dark:text-[#f1f0e9]"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#1e8e3e]" />
              <span>Admin Login</span>
            </Link>
            <Link
              to="/portal"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-[#1a73e8] text-xs font-semibold text-white dark:bg-[#8ab4f8] dark:text-[#111210]"
            >
              <span>{user ? 'Member Hub' : 'Join as Member'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
