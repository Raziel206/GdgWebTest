import { ArrowUpRight, ShieldCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CHAPTER_INFO } from '../data/chapterData'

export function ConnectSection() {
  return (
    <section
      id="connect"
      className="bg-white py-16 transition-colors dark:bg-[#111210] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#dadce0] bg-[#f8f9fa] p-8 dark:border-[#2d2f2a] dark:bg-[#181917] sm:p-12 lg:p-14">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#1a73e8] dark:text-[#8ab4f8]">
                06 / Join &amp; Connect
              </p>
              <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#202124] dark:text-[#f1f0e9] sm:text-4xl">
                Ready to build with GDGC MSIT?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b] sm:text-base">
                Create your chapter member account to save your domain track,
                collaborate on Google technologies, and receive session updates—or
                sign in as an authorized organizer to inspect the member directory.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/portal"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1a73e8] px-6 text-sm font-semibold text-white transition-all hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#111210] dark:hover:bg-[#aecbfa]"
                >
                  <Users className="h-4 w-4" />
                  <span>Member Register / Login</span>
                </Link>

                <Link
                  to="/admin"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#dadce0] bg-white px-5 text-sm font-medium text-[#202124] transition-colors hover:bg-[#f1f3f4] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#f1f0e9] dark:hover:bg-[#20221f]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#1e8e3e] dark:text-[#81c995]" />
                  <span>Admin Dashboard</span>
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {[
                { label: 'LinkedIn', desc: 'Chapter posts & recaps', href: CHAPTER_INFO.socials.linkedin },
                { label: 'Instagram', desc: '@gdgc_msit updates', href: CHAPTER_INFO.socials.instagram },
                { label: 'GDG Community', desc: 'Official RSVP chapter', href: CHAPTER_INFO.chapterUrl },
                { label: 'GitHub', desc: 'Open source @gdgocmsit', href: CHAPTER_INFO.socials.github },
              ].map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-[#dadce0] bg-white p-4 transition-colors hover:border-[#1a73e8]/60 dark:border-[#2d2f2a] dark:bg-[#111210] dark:hover:border-[#8ab4f8]/50"
                >
                  <div>
                    <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#202124] dark:text-[#f1f0e9]">
                      {channel.label}
                    </p>
                    <p className="text-xs text-[#5f6368] dark:text-[#a1a39b]">
                      {channel.desc}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#5f6368] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1a73e8] dark:text-[#a1a39b] dark:group-hover:text-[#8ab4f8]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

