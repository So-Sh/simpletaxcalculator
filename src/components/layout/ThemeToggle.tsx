'use client'

import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark'

export default function ThemeToggle({ className = '' }: { className?: string }) {
    const [theme, setTheme] = useState<Theme>('light')
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const isDark = document.documentElement.classList.contains('dark')
        setTheme(isDark ? 'dark' : 'light')
        setMounted(true)
    }, [])

    function toggleTheme() {
        const next: Theme = theme === 'dark' ? 'light' : 'dark'
        setTheme(next)
        const root = document.documentElement
        root.classList.toggle('dark', next === 'dark')
        root.style.colorScheme = next
        try {
            window.localStorage.setItem('theme', next)
        } catch {
            // Storage unavailable (private mode / blocked) — theme still applies for this session.
        }
    }

    const label = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    const nextLabel = theme === 'dark' ? 'light' : 'dark'

    return (
        <button
            type="button"
            onClick={toggleTheme}
            aria-label={label}
            title={label}
            aria-pressed={theme === 'dark'}
            data-theme-toggle
            className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-surface/80 text-muted transition-all duration-200 hover:border-accent/40 hover:bg-bg hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${className}`}
        >
            {!mounted || theme === 'light' ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                        d="M13.2 9.7A5.5 5.5 0 0 1 6.3 2.8a5.5 5.5 0 1 0 6.9 6.9Z"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="8" cy="8" r="2.9" stroke="currentColor" strokeWidth="1.4" />
                    <path
                        d="M8 1.3v1.6M8 13.1v1.6M1.3 8h1.6M13.1 8h1.6M3.3 3.3l1.1 1.1M11.6 11.6l1.1 1.1M12.7 3.3l-1.1 1.1M4.4 11.6l-1.1 1.1"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                    />
                </svg>
            )}
            <span className="sr-only">Toggle {nextLabel} theme</span>
        </button>
    )
}
