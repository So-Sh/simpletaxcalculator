import Link from 'next/link'

const tools = [
    { label: 'Sales Tax Calculator', href: '/sales-tax' },
    { label: 'Property Tax Estimator', href: '/property-tax' },
    { label: 'Gas Tax Calculator', href: '/gas-tax' },
    { label: 'Capital Gains Calculator', href: '/capital-gains' },
    { label: 'Inheritance Tax Calculator', href: '/inheritance-tax' },
    { label: 'Home Affordability Estimator', href: '/home-affordability' },
]

const company = [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Editorial Policy', href: '/editorial-policy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Contact', href: '/contact' },
]

export default function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="footer-surface text-white/70 mt-20 border-t border-white/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14 mb-12">

                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2.5 mb-4">
                            <span className="w-8 h-8 rounded-xl bg-white/5 ring-1 ring-white/10 flex items-center justify-center">
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                    <rect x="1" y="1" width="5" height="5" rx="1" fill="var(--accent)" />
                                    <rect x="8" y="1" width="5" height="5" rx="1" fill="var(--accent)" opacity="0.55" />
                                    <rect x="1" y="8" width="5" height="5" rx="1" fill="var(--accent)" opacity="0.55" />
                                    <rect x="8" y="8" width="5" height="5" rx="1" fill="var(--accent)" />
                                </svg>
                            </span>
                            <span className="text-white font-semibold text-[15px] tracking-tight">simpletaxcalculator.app</span>
                        </div>
                        <p className="text-sm leading-relaxed text-white/65 max-w-xs">
                            Free, accurate US tax calculators. Rates audited quarterly against official
                            state Department of Revenue sources.
                        </p>
                        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/65">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                            Free forever · No signup required
                        </div>
                    </div>

                    {/* Tools */}
                    <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-white/55 uppercase mb-4">Tools</p>
                        <ul className="space-y-2.5">
                            {tools.map((t) => (
                                <li key={t.href}>
                                    <Link prefetch={false} href={t.href} className="text-sm text-white/70 hover:text-accent transition-colors">
                                        {t.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <p className="text-xs font-semibold tracking-[0.14em] text-white/55 uppercase mb-4">Company</p>
                        <ul className="space-y-2.5">
                            {company.map((c) => (
                                <li key={c.href}>
                                    <Link prefetch={false} href={c.href} className="text-sm text-white/70 hover:text-accent transition-colors">
                                        {c.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

                <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/50">
                    <p>© {year} simpletaxcalculator.app · Operated by Kobina AB</p>
                    <p>For informational purposes only. Not tax advice.</p>
                </div>
            </div>
        </footer>
    )
}
