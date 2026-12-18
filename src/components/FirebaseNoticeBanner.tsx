import { AlertCircle } from 'lucide-react'

export function FirebaseNoticeBanner() {
  return (
    <div className="mb-6 rounded-2xl border border-[#f9ab00]/50 bg-[#fef7e0] p-4 text-sm text-[#202124] dark:border-[#fdd663]/40 dark:bg-[#f9ab00]/10 dark:text-[#f1f0e9]">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b06000] dark:text-[#fdd663]" />
        <div>
          <p className="font-semibold">Firebase config not detected in .env</p>
          <p className="mt-1 text-xs leading-relaxed text-[#5f6368] dark:text-[#d7d6cf]">
            Copy <code className="font-mono">.env.example</code> to{' '}
            <code className="font-mono">.env</code> and add your Firebase Web App
            credentials (API Key, Auth Domain, Project ID, App ID), then restart{' '}
            <code className="font-mono">npm run dev</code>. See{' '}
            <code className="font-mono">README.md</code> for Firestore rules and
            Admin setup.
          </p>
        </div>
      </div>
    </div>
  )
}

