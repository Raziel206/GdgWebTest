import type { GoogleAccent } from '../types/chapter'

export const GOOGLE_ACCENT_STYLES: Record<
  GoogleAccent,
  {
    dot: string
    borderTop: string
    badge: string
    ring: string
  }
> = {
  blue: {
    dot: 'bg-[#1a73e8] dark:bg-[#8ab4f8]',
    borderTop: 'border-t-[#1a73e8] dark:border-t-[#8ab4f8]',
    badge:
      'bg-[#e8f0fe] text-[#1967d2] dark:bg-[#1a73e8]/15 dark:text-[#8ab4f8]',
    ring: 'border-[#1a73e8]/40 dark:border-[#8ab4f8]/40',
  },
  red: {
    dot: 'bg-[#ea4335] dark:bg-[#f28b82]',
    borderTop: 'border-t-[#ea4335] dark:border-t-[#f28b82]',
    badge:
      'bg-[#fce8e6] text-[#c5221f] dark:bg-[#ea4335]/15 dark:text-[#f28b82]',
    ring: 'border-[#ea4335]/40 dark:border-[#f28b82]/40',
  },
  yellow: {
    dot: 'bg-[#f9ab00] dark:bg-[#fdd663]',
    borderTop: 'border-t-[#f9ab00] dark:border-t-[#fdd663]',
    badge:
      'bg-[#fef7e0] text-[#b06000] dark:bg-[#f9ab00]/15 dark:text-[#fdd663]',
    ring: 'border-[#f9ab00]/40 dark:border-[#fdd663]/40',
  },
  green: {
    dot: 'bg-[#1e8e3e] dark:bg-[#81c995]',
    borderTop: 'border-t-[#1e8e3e] dark:border-t-[#81c995]',
    badge:
      'bg-[#e6f4ea] text-[#137333] dark:bg-[#1e8e3e]/15 dark:text-[#81c995]',
    ring: 'border-[#1e8e3e]/40 dark:border-[#81c995]/40',
  },
}

