import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-50 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 text-xs font-bold text-white">
                CB
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                ChatLift
              </span>
            </div>
            <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
              Take your AI conversation anywhere. Summarize, export, and continue your ChatGPT, Claude, DeepSeek &amp; Gemini chats.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Product</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/" className="transition hover:text-violet-600">Home</Link></li>
              <li><Link href="/#how-it-works" className="transition hover:text-violet-600">How It Works</Link></li>
              <li><Link href="/#formats" className="transition hover:text-violet-600">Output Formats</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Legal</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li><Link href="/privacy" className="transition hover:text-violet-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition hover:text-violet-600">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Privacy First</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>No uploads — 100% in-browser</li>
              <li>No accounts, no cookies</li>
              <li>No tracking, no data collection</li>
              <li>Free forever</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-gray-400 dark:border-gray-800 dark:text-gray-500">
          &copy; {new Date().getFullYear()} ChatLift. All rights reserved. Built with privacy at the core.
        </div>
      </div>
    </footer>
  );
}