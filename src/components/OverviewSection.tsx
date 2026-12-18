import { ACHIEVEMENTS, CHAPTER_INFO } from '../data/chapterData'
import { GOOGLE_ACCENT_STYLES } from '../lib/accents'

export function OverviewSection() {
  return (
    <section
      id="overview"
      className="border-b border-[#dadce0] bg-white py-16 transition-colors dark:border-[#2d2f2a] dark:bg-[#111210] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 border-b border-[#dadce0] pb-10 dark:border-[#2d2f2a] lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#1a73e8] dark:text-[#8ab4f8]">
              01 / Community Overview
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#202124] dark:text-[#f1f0e9] sm:text-4xl lg:text-5xl">
              Where curious students turn ideas into working software.
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b] sm:text-base lg:col-span-5">
            GDGC MSIT connects developers, UI/UX designers, and technical
            writers across Meghnad Saha Institute of Technology. Supported by
            Google Developers, we bridge university coursework and production
            engineering.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          <div className="group relative min-w-0 overflow-hidden rounded-2xl border border-[#dadce0] bg-[#f8f9fa] dark:border-[#2d2f2a] dark:bg-[#181917] md:col-span-6">
            <div className="aspect-[16/10] overflow-hidden">
              <img
                src={CHAPTER_INFO.assets.aboutCollage}
                alt="GDGC MSIT community overview showcase"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-[#dadce0] px-4 py-3 text-xs dark:border-[#2d2f2a]">
              <span className="font-medium text-[#202124] dark:text-[#f1f0e9]">
                Developers, Designers &amp; Storytellers
              </span>
              <span className="font-mono text-[#5f6368] dark:text-[#a1a39b]">
                MSIT KOLKATA
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-6">
            {CHAPTER_INFO.assets.gallery.slice(0, 4).map((photo) => (
              <div
                key={photo.src}
                className="group overflow-hidden rounded-2xl border border-[#dadce0] bg-[#f8f9fa] dark:border-[#2d2f2a] dark:bg-[#181917]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="border-t border-[#dadce0] px-3 py-2 text-xs font-medium text-[#3c4043] dark:border-[#2d2f2a] dark:text-[#d7d6cf]">
                  {photo.caption}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between">
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#5f6368] dark:text-[#a1a39b]">
              Chapter Milestones &amp; Achievements
            </p>
            <span className="font-mono text-xs text-[#5f6368] dark:text-[#a1a39b]">
              2024 — 2026
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ACHIEVEMENTS.map((item) => (
              <article
                key={item.code}
                className={`rounded-2xl border border-[#dadce0] border-t-[3px] bg-[#f8f9fa] p-5 transition-colors hover:bg-white dark:border-[#2d2f2a] dark:bg-[#181917] dark:hover:bg-[#20221f] ${GOOGLE_ACCENT_STYLES[item.accent].borderTop}`}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#5f6368] dark:text-[#a1a39b]">
                  <span>{item.code}</span>
                  <span>{item.year}</span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold leading-snug text-[#202124] dark:text-[#f1f0e9]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
                  {item.subtitle}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

