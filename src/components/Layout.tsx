import { useState, type ReactNode } from 'react';
import { CurrencyToggle } from './shared/CurrencyToggle';

interface LayoutProps {
  children: ReactNode;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onReset: () => void;
}

export function Layout({ children, isDarkMode, onToggleDarkMode, onReset }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-xl border-b border-gray-100 dark:border-[#1E293B]">
        {/* Gradient accent line */}
        <div className="h-1 w-full bg-gradient-to-r from-primary via-secondary to-accent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo/Title */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary to-[#00D4FF] flex items-center justify-center shadow-lg shadow-primary/30">
                  <span className="text-white font-bold text-lg">AU</span>
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#1A1A2E] dark:text-white tracking-tight">
                  WHV Finance Tracker
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block font-medium">
                  UK to Australia Move Planner
                </p>
              </div>
            </div>

            {/* Desktop Controls */}
            <div className="hidden md:flex items-center gap-3">
              <CurrencyToggle />

              <div className="w-px h-6 bg-gray-200 dark:bg-[#334155]" />

              <button
                onClick={onToggleDarkMode}
                className="p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-[#1E293B] transition-all duration-200 hover:scale-105"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
              </button>

              <button
                onClick={onReset}
                className="px-3 py-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-danger hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200"
              >
                Reset
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl hover:bg-gray-100 dark:hover:bg-[#1E293B] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100 dark:border-[#1E293B] animate-fade-in">
              <div className="flex flex-col gap-4">
                <div className="flex justify-center">
                  <CurrencyToggle />
                </div>
                <div className="flex justify-center gap-3">
                  <button
                    onClick={onToggleDarkMode}
                    className="px-4 py-2.5 rounded-xl bg-gray-100 dark:bg-[#1E293B] font-medium text-sm transition-colors hover:bg-gray-200 dark:hover:bg-[#334155]"
                  >
                    {isDarkMode ? 'Light Mode' : 'Dark Mode'}
                  </button>
                  <button
                    onClick={onReset}
                    className="px-4 py-2.5 text-danger font-medium text-sm hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                  >
                    Reset Data
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 dark:border-[#1E293B] py-8 mt-12 bg-white/50 dark:bg-[#0F172A]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-primary to-[#00D4FF] flex items-center justify-center">
                <span className="text-white font-bold text-xs">AU</span>
              </div>
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">WHV Finance Tracker</span>
            </div>
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              All figures are estimates. Verify visa fees and costs with{' '}
              <a
                href="https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-417"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                official sources
              </a>
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Built for UK to Australia movers
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
