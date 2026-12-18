import { ArrowDown, ArrowUpRight, Calendar, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CHAPTER_INFO, CHAPTER_STATS, TICKER_ITEMS } from '../data/chapterData'
import { GOOGLE_ACCENT_STYLES } from '../lib/accents'

export function HeroSection() {
  return (
    <section
      id="hero"
      className="border-b border-[#dadce0] bg-white transition-colors dark:border-[#2d2f2a] dark:bg-[#111210]"
    >
      <div className="mx-auto max-w-[1320px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-16 lg:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dadce0] pb-4 font-mono text-[11px] tracking-[0.12em] uppercase text-[#5f6368] dark:border-[#2d2f2a] dark:text-[#a1a39b]">
          <span className="inline-flex items-center gap-2">
            <span className="inline-flex gap-1" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-[#4285f4]" />
              <span className="h-2 w-2 rounded-full bg-[#ea4335]" />
              <span className="h-2 w-2 rounded-full bg-[#fbbc04]" />
              <span className="h-2 w-2 rounded-full bg-[#34a853]" />
            </span>
            <span>GDG on Campus // MSIT</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5" />
            <span>{CHAPTER_INFO.location}</span>
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="animate-fade-up min-w-0 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#dadce0] bg-[#f8f9fa] px-3 py-1 text-xs font-medium text-[#3c4043] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#d7d6cf]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1e8e3e]" />
              <span>{CHAPTER_INFO.campus}</span>
            </p>

            <h1 className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2.25rem,6vw,5.15rem)] font-bold leading-[1.02] tracking-[-0.035em] text-[#202124] dark:text-[#f1f0e9]">
              Learn with{' '}
              <span className="text-[#1a73e8] dark:text-[#8ab4f8]">
                Google
              </span>
              .
              <br />
              Build at MSIT.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#5f6368] dark:text-[#a1a39b] sm:text-lg">
              A student-led community of coders, designers, cloud builders, and
              writers turning classroom theory into shipped software through study
              jams, open days, and campus hackathons.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/portal"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1a73e8] px-6 text-sm font-semibold text-white transition-all hover:bg-[#1557b0] active:scale-[0.98] dark:bg-[#8ab4f8] dark:text-[#111210] dark:hover:bg-[#aecbfa]"
              >
                <span>Join as a Member</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href="#events"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[#dadce0] bg-white px-6 text-sm font-medium text-[#202124] transition-colors hover:bg-[#f8f9fa] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#f1f0e9] dark:hover:bg-[#20221f]"
              >
                <Calendar className="h-4 w-4 text-[#5f6368] dark:text-[#a1a39b]" />
                <span>Explore Events</span>
              </a>

              <a
                href="#overview"
                aria-label="Scroll to overview"
                className="ml-auto hidden h-12 w-12 items-center justify-center rounded-full border border-[#dadce0] text-[#5f6368] transition-colors hover:border-[#202124] hover:text-[#202124] sm:inline-flex dark:border-[#2d2f2a] dark:text-[#a1a39b] dark:hover:border-[#f1f0e9] dark:hover:text-[#f1f0e9]"
              >
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#dadce0] bg-[#f8f9fa] dark:border-[#2d2f2a] dark:bg-[#181917]">
              <div className="flex items-center justify-between border-b border-[#dadce0] bg-white px-4 py-2.5 font-mono text-[10px] font-medium tracking-wider uppercase text-[#5f6368] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#a1a39b]">
                <span>Latest Flagship</span>
                <span className="text-[#1a73e8] dark:text-[#8ab4f8]">Open Day 2026</span>
              </div>
              <div className="aspect-[16/10] overflow-hidden border-b border-[#dadce0] bg-white dark:border-[#2d2f2a] dark:bg-[#20221f]">
                <img
                  src="/assets/events/gdgoc-msit-open-day-2026.jpg"
                  alt="GDGoC MSIT Open Day 2026 event banner"
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="grid grid-cols-2 divide-x divide-y divide-[#dadce0] dark:divide-[#2d2f2a]">
                {CHAPTER_STATS.map((stat) => (
                  <div key={stat.label} className="p-4 sm:p-5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${GOOGLE_ACCENT_STYLES[stat.accent].dot}`}
                      />
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                        {stat.label}
                      </span>
                    </div>
                    <p className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#202124] dark:text-[#f1f0e9] sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5f6368] dark:text-[#a1a39b]">
                      {stat.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-full overflow-hidden border-t border-[#dadce0] bg-[#f8f9fa] py-3 dark:border-[#2d2f2a] dark:bg-[#181917]">
        <div className="animate-marquee font-mono text-xs font-medium tracking-[0.16em] text-[#5f6368] dark:text-[#a1a39b]">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="mx-6 inline-flex items-center gap-6">
              <span>{item}</span>
              <span className="text-[#dadce0] dark:text-[#3d4039]" aria-hidden="true">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

