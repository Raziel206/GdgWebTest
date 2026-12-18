import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CHAPTER_INFO } from '../data/chapterData'
import { BrandMark } from './BrandMark'

export function Footer() {
  const socials = [
    { label: 'LinkedIn', href: CHAPTER_INFO.socials.linkedin },
    { label: 'Instagram', href: CHAPTER_INFO.socials.instagram },
    { label: 'X / Twitter', href: CHAPTER_INFO.socials.x },
    { label: 'GitHub', href: CHAPTER_INFO.socials.github },
    { label: 'GDG Community', href: CHAPTER_INFO.chapterUrl },
  ]

  return (
    <footer className="border-t border-[#dadce0] bg-[#f8f9fa] transition-colors dark:border-[#2d2f2a] dark:bg-[#111210]">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="min-w-0 md:col-span-5">
            <BrandMark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
              {CHAPTER_INFO.fullName}. Empowering student developers, designers,
              and problem-solvers at {CHAPTER_INFO.campus}, {CHAPTER_INFO.location}.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#dadce0] bg-white px-3 py-1 font-mono text-[11px] text-[#5f6368] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#a1a39b]">
              <span className="h-2 w-2 rounded-full bg-[#1e8e3e]" />
              <span>Chapter Active • Firebase Auth &amp; Firestore Connected</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#5f6368] dark:text-[#a1a39b]">
              Portal &amp; Routes
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-[#202124] hover:text-[#1a73e8] dark:text-[#f1f0e9] dark:hover:text-[#8ab4f8]"
                >
                  Landing Page
                </Link>
              </li>
              <li>
                <Link
                  to="/portal"
                  className="text-[#202124] hover:text-[#1a73e8] dark:text-[#f1f0e9] dark:hover:text-[#8ab4f8]"
                >
                  Member Registration &amp; Login
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="text-[#202124] hover:text-[#1a73e8] dark:text-[#f1f0e9] dark:hover:text-[#8ab4f8]"
                >
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#5f6368] dark:text-[#a1a39b]">
              Official Channels
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#202124] hover:text-[#1a73e8] dark:text-[#f1f0e9] dark:hover:text-[#8ab4f8]"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#dadce0] pt-6 text-xs text-[#5f6368] dark:border-[#2d2f2a] dark:text-[#a1a39b] sm:flex-row sm:items-center sm:justify-between">
          <p>
            GDG on Campus — Meghnad Saha Institute of Technology, Kolkata. Built
            with React, TypeScript, Tailwind CSS &amp; Firebase.
          </p>
          <p className="font-mono">
            Google Developer Groups on Campus • Independent Campus Chapter
          </p>
        </div>
      </div>
    </footer>
  )
}

