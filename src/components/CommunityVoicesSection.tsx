import { useState } from 'react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { BLOG_ARTICLES, FAQ_ITEMS, MEMBER_VOICES } from '../data/chapterData'

export function CommunityVoicesSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-b border-[#dadce0] bg-white py-16 transition-colors dark:border-[#2d2f2a] dark:bg-[#111210] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#1a73e8] dark:text-[#8ab4f8]">
            05 / Member Voices &amp; Writing
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#202124] dark:text-[#f1f0e9] sm:text-4xl">
            Heard around campus.
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {MEMBER_VOICES.map((voice) => (
              <blockquote
                key={voice.author}
                className="flex flex-col justify-between rounded-2xl border border-[#dadce0] bg-[#f8f9fa] p-6 dark:border-[#2d2f2a] dark:bg-[#181917]"
              >
                <p className="text-sm leading-relaxed text-[#202124] dark:text-[#f1f0e9]">
                  “{voice.quote}”
                </p>
                <footer className="mt-6 border-t border-[#dadce0] pt-4 dark:border-[#2d2f2a]">
                  <p className="font-[family-name:var(--font-display)] text-sm font-semibold text-[#202124] dark:text-[#f1f0e9]">
                    {voice.author}
                  </p>
                  <p className="font-mono text-[11px] text-[#5f6368] dark:text-[#a1a39b]">
                    {voice.role} • {voice.domain}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#dadce0] pt-14 dark:border-[#2d2f2a] lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5f6368] dark:text-[#a1a39b]">
              From GDGC MSIT Blog
            </p>
            {BLOG_ARTICLES.map((post) => (
              <a
                key={post.title}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="group mt-4 block rounded-2xl border border-[#dadce0] bg-[#f8f9fa] p-6 transition-colors hover:border-[#1a73e8]/60 hover:bg-white dark:border-[#2d2f2a] dark:bg-[#181917] dark:hover:border-[#8ab4f8]/50 dark:hover:bg-[#20221f]"
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#5f6368] dark:text-[#a1a39b]">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold leading-snug text-[#202124] group-hover:text-[#1a73e8] dark:text-[#f1f0e9] dark:group-hover:text-[#8ab4f8]">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b]">
                  {post.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#dadce0] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#3c4043] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#d7d6cf]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1a73e8] dark:text-[#8ab4f8]">
                  <span>Read on Medium ({post.author})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5f6368] dark:text-[#a1a39b]">
              Frequently Asked Questions
            </p>
            <div className="mt-4 divide-y divide-[#dadce0] rounded-2xl border border-[#dadce0] bg-white dark:divide-[#2d2f2a] dark:border-[#2d2f2a] dark:bg-[#181917]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#f8f9fa] dark:hover:bg-[#20221f] sm:px-6"
                    >
                      <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[#202124] dark:text-[#f1f0e9]">
                        {faq.question}
                      </span>
                      <Plus
                        className={`h-4 w-4 shrink-0 text-[#5f6368] transition-transform duration-200 dark:text-[#a1a39b] ${
                          isOpen ? 'rotate-45 text-[#1a73e8] dark:text-[#8ab4f8]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm leading-relaxed text-[#5f6368] dark:text-[#a1a39b] sm:px-6">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

