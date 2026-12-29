'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const tools = [
    { label: 'Sales Tax', href: '/sales-tax' },
    { label: 'Property Tax', href: '/property-tax' },
    { label: 'Gas Tax', href: '/gas-tax' },
    { label: 'Capital Gains', href: '/capital-gains' },
    { label: 'Inheritance', href: '/inheritance-tax' },
    { label: 'Affordability', href: '/home-affordability' },
    { label: 'Blog', href: '/blog' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const pathname = usePathname()

    useEffect(() => {
        setOpen(false)
    }, [pathname])

    const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

    return (
        <header className="sticky top-0 z-50 border-b border-border/80 nav-glass">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

                {/* Logo */}
                <Link prefetch={false} href="/" className="flex items-center gap-2.5 group shrink-0">
                    <span className="w-8 h-8 rounded-xl bg-brand ring-1 ring-white/10 shadow-sm flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:-rotate-3">
                        <svg width="15" height="15" viewBox="0 0 14 14" fill="none">
                            <rect x="1" y="1" width="5" height="5" rx="1" fill="var(--accent)" />
                            <rect x="8" y="1" width="5" height="5" rx="1" fill="var(--accent)" opacity="0.55" />
                            <rect x="1" y="8" width="5" height="5" rx="1" fill="var(--accent)" opacity="0.55" />
                            <rect x="8" y="8" width="5" height="5" rx="1" fill="var(--accent)" />
                        </svg>
                    </span>
                    <span className="font-semibold text-primary text-[15px] tracking-tight">
                        simple<span className="text-accent">tax</span>calculator
                    </span>
                </Link>

                {/* Desktop nav */}
                <nav className="hidden lg:flex items-center gap-0.5 rounded-xl border border-border/70 bg-bg/50 p-1">
                    {tools.map((tool) => {
                        const active = isActive(tool.href)
                        return (
                            <Link
                                prefetch={false}
                                key={tool.href}
                                href={tool.href}
                                className={`text-[13px] rounded-lg px-3 py-1.5 transition-all duration-150 ${
                                    active
                                        ? 'bg-surface text-primary font-medium shadow-sm ring-1 ring-border/70'
                                        : 'text-muted hover:text-primary hover:bg-surface/70'
                                }`}
                            >
                                {tool.label}
                            </Link>
                        )
                    })}
                </nav>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    {/* Mobile menu button */}
                    <button
                        className="lg:hidden p-2 rounded-xl text-muted hover:text-primary hover:bg-bg border border-transparent hover:border-border transition-colors"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                        aria-expanded={open}
                    >
                        {open ? (
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M2 2l14 14M16 2L2 16" />
                            </svg>
                        ) : (
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M2 5h14M2 9h14M2 13h14" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {open && (
                <div className="lg:hidden border-t border-border nav-glass px-4 py-3 flex flex-col gap-1 shadow-lg">
                    {tools.map((tool) => {
                        const active = isActive(tool.href)
                        return (
                            <Link
                                prefetch={false}
                                key={tool.href}
                                href={tool.href}
                                onClick={() => setOpen(false)}
                                className={`text-sm px-3 py-2.5 rounded-xl transition-colors ${
                                    active
                                        ? 'bg-accent/10 text-accent font-medium'
                                        : 'text-muted hover:text-primary hover:bg-bg'
                                }`}
                            >
                                {tool.label}
                            </Link>
                        )
                    })}
                </div>
            )}
        </header>
    )
}
