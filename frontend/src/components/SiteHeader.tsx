import { ArrowRight, Cloud, Lock, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COMPANY } from '../lib/companyData'

const NAV_ITEMS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Case Studies', href: '#work' },
  { label: 'Pricing', href: '#engagement' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
]

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070d1f]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[74px] w-full max-w-[1200px] items-center justify-between gap-4 px-5 sm:px-6">
        <a href="#top" className="group inline-flex items-center gap-2.5 text-white">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00a1e0] to-[#4d5fff] shadow-lg shadow-blue-500/25 transition-transform group-hover:scale-105">
            <Cloud className="h-5 w-5 text-white" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-[17px] font-bold tracking-tight text-white">
              {COMPANY.shortName}
              <span className="text-[#38bdf8]">Cloud</span>
            </span>
            <span className="mt-0.5 text-[10px] font-medium tracking-wide text-slate-400">
              Salesforce Consulting Partner
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-slate-300 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-white/25 hover:text-white"
          >
            <Lock className="h-3.5 w-3.5" />
            Admin CRM
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Book Free Audit
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0b132b] px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-3">
              <Link
                to="/admin/login"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 py-2.5 text-xs font-medium text-slate-200"
              >
                <Lock className="h-3.5 w-3.5" />
                Admin CRM Login
              </Link>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#00a1e0] to-[#4d5fff] py-2.5 text-xs font-semibold text-white"
              >
                Book Free Org Audit
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
