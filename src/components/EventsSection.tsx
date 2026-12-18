import { useEffect, useState } from 'react'
import { ArrowUpRight, Calendar, X } from 'lucide-react'
import { CHAPTER_EVENTS, CHAPTER_INFO } from '../data/chapterData'
import type { ChapterEvent, EventCategory } from '../types/chapter'

const CATEGORIES: EventCategory[] = [
  'All',
  'AI & ML',
  'Cloud & Web',
  'Design & Hackathons',
]

export function EventsSection() {
  const [selectedCategory, setSelectedCategory] = useState<EventCategory>('All')
  const [activeEvent, setActiveEvent] = useState<ChapterEvent | null>(null)

  const filteredEvents =
    selectedCategory === 'All'
      ? CHAPTER_EVENTS
      : CHAPTER_EVENTS.filter((ev) => ev.category === selectedCategory)

  useEffect(() => {
    if (!activeEvent) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEvent(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeEvent])

  return (
    <section
      id="events"
      className="border-b border-[#dadce0] bg-white py-16 transition-colors dark:border-[#2d2f2a] dark:bg-[#111210] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#dadce0] pb-8 dark:border-[#2d2f2a] lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#1a73e8] dark:text-[#8ab4f8]">
              03 / Events &amp; Activities
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#202124] dark:text-[#f1f0e9] sm:text-4xl lg:text-5xl">
              Workshops, study jams &amp; campus make-a-thons.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = category === selectedCategory
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#202124] text-white dark:bg-[#f1f0e9] dark:text-[#111210]'
                      : 'border border-[#dadce0] bg-[#f8f9fa] text-[#5f6368] hover:text-[#202124] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#a1a39b] dark:hover:text-[#f1f0e9]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredEvents.map((event) => (
            <button
              key={event.id}
              type="button"
              onClick={() => setActiveEvent(event)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#dadce0] bg-[#f8f9fa] text-left transition-all hover:-translate-y-0.5 hover:border-[#1a73e8]/50 hover:bg-white dark:border-[#2d2f2a] dark:bg-[#181917] dark:hover:border-[#8ab4f8]/50 dark:hover:bg-[#20221f]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#dadce0] bg-[#e8eaed] dark:border-[#2d2f2a] dark:bg-[#20221f]">
                <img
                  src={event.image}
                  alt={event.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[#5f6368] dark:text-[#a1a39b]">
                    <span>{event.date}</span>
                    <span>{event.category}</span>
                  </div>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold leading-snug text-[#202124] group-hover:text-[#1a73e8] dark:text-[#f1f0e9] dark:group-hover:text-[#8ab4f8]">
                    {event.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
                    {event.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#dadce0] pt-3 text-xs font-medium text-[#3c4043] dark:border-[#2d2f2a] dark:text-[#d7d6cf]">
                  <span>{event.format}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <a
            href={CHAPTER_INFO.chapterUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1a73e8] hover:underline dark:text-[#8ab4f8]"
          >
            <span>View all 24+ chapter events on GDG Community Dev</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {activeEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          onClick={() => setActiveEvent(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#dadce0] bg-white shadow-xl dark:border-[#2d2f2a] dark:bg-[#181917]"
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#dadce0] dark:border-[#2d2f2a]">
              <img
                src={activeEvent.image}
                alt={activeEvent.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveEvent(null)}
                aria-label="Close event dialog"
                className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#202124] shadow-sm transition-colors hover:bg-white dark:bg-[#111210]/90 dark:text-[#f1f0e9]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#5f6368] dark:text-[#a1a39b]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{activeEvent.date}</span>
                </span>
                <span>•</span>
                <span>{activeEvent.format}</span>
              </div>

              <h3
                id="event-modal-title"
                className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold text-[#202124] dark:text-[#f1f0e9]"
              >
                {activeEvent.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
                {activeEvent.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#dadce0] pt-4 dark:border-[#2d2f2a]">
                <span className="rounded-full bg-[#f1f3f4] px-3 py-1 text-xs font-medium text-[#3c4043] dark:bg-[#20221f] dark:text-[#d7d6cf]">
                  {activeEvent.category}
                </span>
                <a
                  href={activeEvent.eventUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#1a73e8] px-5 text-xs font-semibold text-white hover:bg-[#1557b0] dark:bg-[#8ab4f8] dark:text-[#111210]"
                >
                  <span>Open Event Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

