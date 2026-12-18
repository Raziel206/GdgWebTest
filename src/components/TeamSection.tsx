import { useState } from 'react'
import { TEAM_MEMBERS } from '../data/chapterData'
import { GOOGLE_ACCENT_STYLES } from '../lib/accents'

const TEAM_FILTERS = [
  'All Leads',
  'Leadership',
  'Web Dev',
  'AI & ML',
  'App Dev',
  'Cloud',
  'Design',
  'Content',
  'Management',
]

export function TeamSection() {
  const [selectedTeam, setSelectedTeam] = useState('All Leads')

  const visibleMembers =
    selectedTeam === 'All Leads'
      ? TEAM_MEMBERS
      : TEAM_MEMBERS.filter((m) => m.team === selectedTeam)

  return (
    <section
      id="team"
      className="border-b border-[#dadce0] bg-[#f8f9fa] py-16 transition-colors dark:border-[#2d2f2a] dark:bg-[#181917] lg:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#dadce0] pb-8 dark:border-[#2d2f2a] lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#1a73e8] dark:text-[#8ab4f8]">
              04 / Team Highlights
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.03em] text-[#202124] dark:text-[#f1f0e9] sm:text-4xl lg:text-5xl">
              People behind the chapter.
            </h2>
          </div>
          <p className="font-mono text-xs text-[#5f6368] dark:text-[#a1a39b]">
            Public Leads Showcase (2024–25 Reference Roster)
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {TEAM_FILTERS.map((teamName) => {
            const active = selectedTeam === teamName
            return (
              <button
                key={teamName}
                type="button"
                onClick={() => setSelectedTeam(teamName)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#1a73e8] text-white dark:bg-[#8ab4f8] dark:text-[#111210]'
                    : 'border border-[#dadce0] bg-white text-[#5f6368] hover:text-[#202124] dark:border-[#2d2f2a] dark:bg-[#111210] dark:text-[#a1a39b] dark:hover:text-[#f1f0e9]'
                }`}
              >
                {teamName}
              </button>
            )
          })}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {visibleMembers.map((member) => (
            <article
              key={member.id}
              className={`group flex flex-col overflow-hidden rounded-2xl border border-[#dadce0] border-t-[3px] bg-white transition-all hover:-translate-y-0.5 dark:border-[#2d2f2a] dark:bg-[#111210] ${GOOGLE_ACCENT_STYLES[member.accent].borderTop}`}
            >
              <div className="aspect-square overflow-hidden border-b border-[#dadce0] bg-[#e8eaed] dark:border-[#2d2f2a] dark:bg-[#20221f]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#5f6368] dark:text-[#a1a39b]">
                    {member.team}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-display)] text-base font-semibold text-[#202124] dark:text-[#f1f0e9]">
                    {member.name}
                  </h3>
                  <p className="text-xs text-[#5f6368] dark:text-[#a1a39b]">
                    {member.designation}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-[#dadce0] pt-3 dark:border-[#2d2f2a]">
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#dadce0] font-sans text-[11px] font-bold text-[#5f6368] transition-colors hover:border-[#1a73e8] hover:text-[#1a73e8] dark:border-[#2d2f2a] dark:text-[#a1a39b] dark:hover:border-[#8ab4f8] dark:hover:text-[#8ab4f8]"
                    >
                      in
                    </a>
                  )}
                  {member.xUrl && (
                    <a
                      href={member.xUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on X`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#dadce0] font-mono text-[11px] font-bold text-[#5f6368] transition-colors hover:border-[#202124] hover:text-[#202124] dark:border-[#2d2f2a] dark:text-[#a1a39b] dark:hover:border-[#f1f0e9] dark:hover:text-[#f1f0e9]"
                    >
                      𝕏
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
