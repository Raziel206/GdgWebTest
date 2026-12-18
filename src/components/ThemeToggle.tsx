import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../context/appContexts'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#dadce0] bg-[#f8f9fa] px-3 text-xs font-medium text-[#202124] transition-colors hover:border-[#1a73e8]/50 hover:bg-[#f1f3f4] dark:border-[#2d2f2a] dark:bg-[#181917] dark:text-[#f1f0e9] dark:hover:border-[#8ab4f8]/50 dark:hover:bg-[#20221f]"
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5 text-[#f9ab00]" />
          <span className="hidden sm:inline">Light</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5 text-[#1a73e8]" />
          <span className="hidden sm:inline">Dark</span>
        </>
      )}
    </button>
  )
}
