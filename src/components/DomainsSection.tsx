import { useState } from 'react'
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { DOMAINS } from '../data/chapterData'
import { GOOGLE_ACCENT_STYLES } from '../lib/accents'

export function DomainsSection() {
  const [selectedId, setSelectedId] = useState(DOMAINS[0].id)
  const activeDomain = DOMAINS.find((d) => d.id === selectedId) ?? DOMAINS[0]
  const accentStyle = GOOGLE_ACCENT_STYLES[activeDomain.accent]

  return (
    <section
      id="domains"
      className="border-b border-[#dadce0] bg-[#f8f9fa] py-16 transition-colors dark:border-[#2d2f2a] dark:bg-[#181917] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#dadce0] pb-8 dark:border-[#2d2f2a] md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#1a73e8] dark:text-[#8ab4f8]">
              02 / Technical Domains
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#202124] dark:text-[#f1f0e9] sm:text-4xl lg:text-5xl">
              Six focused tracks. One collaborative chapter.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#5f6368] dark:text-[#a1a39b]">
            Pick any domain below to inspect the core technologies, lead
            mentorship, and recent workshops at MSIT.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 divide-y divide-[#dadce0] overflow-hidden rounded-2xl border border-[#dadce0] bg-white dark:divide-[#2d2f2a] dark:border-[#2d2f2a] dark:bg-[#111210] lg:col-span-5">
            {DOMAINS.map((domain) => {
              const isActive = domain.id === activeDomain.id
              const dotClass = GOOGLE_ACCENT_STYLES[domain.accent].dot
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedId(domain.id)}
                  className={`flex w-full items-center justify-between px-5 py-4 text-left transition-colors ${
                    isActive
                      ? 'bg-[#f1f3f4] dark:bg-[#20221f]'
                      : 'hover:bg-[#f8f9fa] dark:hover:bg-[#181917]'
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] tracking-wider uppercase text-[#5f6368] dark:text-[#a1a39b]">
                      {domain.shortTag}
                    </span>
                    <p className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold text-[#202124] dark:text-[#f1f0e9]">
                      {domain.name}
                    </p>
                  </div>

                  <span className="flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-transform ${dotClass} ${
                        isActive ? 'scale-125' : 'opacity-60'
                      }`}
                    />
                    <span className="font-mono text-xs text-[#5f6368] dark:text-[#a1a39b]">
                      {isActive ? 'ACTIVE' : '→'}
                    </span>
                  </span>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7">
            <div
              key={activeDomain.id}
              className="animate-fade-up flex h-full flex-col justify-between rounded-2xl border border-[#dadce0] bg-white p-6 dark:border-[#2d2f2a] dark:bg-[#111210] sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs font-medium ${accentStyle.badge}`}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>{activeDomain.shortTag}</span>
                  </span>
                  <span className="font-mono text-xs text-[#5f6368] dark:text-[#a1a39b]">
                    Domain Track
                  </span>
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#202124] dark:text-[#f1f0e9] sm:text-3xl">
                  {activeDomain.name}
                </h3>

                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
                  {activeDomain.summary}
                </p>

                <div className="mt-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                    Core Stack &amp; Tooling
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeDomain.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-xl border border-[#dadce0] bg-[#f8f9fa] px-3 py-1.5 text-xs font-medium text-[#202124] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#f1f0e9]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 border-t border-[#dadce0] pt-6 dark:border-[#2d2f2a] sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                    Recent Session
                  </p>
                  <p className="mt-1 inline-flex items-start gap-1.5 text-sm font-medium text-[#202124] dark:text-[#f1f0e9]">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#1a73e8] dark:text-[#8ab4f8]" />
                    <span>{activeDomain.recentHighlight}</span>
                  </p>
                </div>

                <div className="flex flex-col justify-between sm:items-end">
                  <div className="sm:text-right">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                      {activeDomain.leadRole}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#202124] dark:text-[#f1f0e9]">
                      {activeDomain.leadName}
                    </p>
                  </div>

                  <Link
                    to={`/portal?domain=${encodeURIComponent(activeDomain.name)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a73e8] hover:underline dark:text-[#8ab4f8]"
                  >
                    <span>Apply with {activeDomain.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

