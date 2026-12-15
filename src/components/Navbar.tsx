import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { company, navigation } from '../data/content'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el))

    if (!sections.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-38% 0px -48% 0px', threshold: [0, 0.01, 0.2] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 md:pt-4">
      <div className="section-inner">
        <nav
          aria-label="Navigasi utama"
          className="pointer-events-auto relative flex h-14 w-full items-center justify-between gap-3 rounded-full border border-white/80 bg-white/90 pr-2 pl-3 shadow-float ring-1 ring-navy-900/5 backdrop-blur-xl md:h-16 md:pr-3 md:pl-5"
        >
          <a
            href="#top"
            className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-full"
            aria-label="PT Syukur Bersaudara — kembali ke atas"
          >
            <img
              src="/logo-sb.png"
              alt=""
              width={34}
              height={34}
              className="h-8 w-8 shrink-0 object-contain md:h-9 md:w-9"
            />
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[13px] font-bold tracking-[-0.02em] text-navy-900 md:text-[15px]">
                PT Syukur Bersaudara
              </span>
              <span className="hidden font-mono text-[9px] font-medium tracking-[0.16em] text-steel-500 uppercase sm:block">
                Shipyard &amp; Marine Services
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navigation.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    className={`inline-flex items-center rounded-full px-3.5 py-2 text-[13px] font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'bg-brand-strong text-white shadow-[0_10px_22px_-14px_rgba(197,0,0,0.9)]'
                        : 'text-steel-600 hover:bg-brand-soft hover:text-brand-strong'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={company.phoneHref}
              className="hidden min-h-10 items-center gap-2 rounded-full bg-brand-strong px-4 text-[13px] font-semibold text-white shadow-[0_12px_24px_-14px_rgba(197,0,0,0.8)] transition duration-300 hover:bg-brand-dark md:inline-flex"
            >
              <Phone size={14} strokeWidth={2} aria-hidden="true" />
              Hubungi Kami
            </a>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-strong ring-1 ring-brand/15 transition hover:bg-brand-soft lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>

          <div
            id="mobile-menu"
            className={`pointer-events-auto absolute inset-x-0 top-[calc(100%+10px)] origin-top rounded-[26px] border border-white/80 bg-white/95 p-3 shadow-card ring-1 ring-navy-900/5 backdrop-blur-xl transition duration-200 lg:hidden ${
              open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
            }`}
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active === item.id ? 'location' : undefined}
                    className={`flex min-h-12 items-center justify-between rounded-2xl px-4 text-sm font-semibold transition ${
                      active === item.id
                        ? 'bg-brand-strong text-white shadow-[0_10px_22px_-14px_rgba(197,0,0,0.9)]'
                        : 'bg-brand-soft/60 text-navy-900 hover:bg-brand-soft'
                    }`}
                  >
                    {item.label}
                    <span aria-hidden="true" className="font-mono text-[10px] opacity-50">
                      0{navigation.findIndex((nav) => nav.id === item.id) + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={company.phoneHref}
              onClick={() => setOpen(false)}
              className="mt-2 flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-brand-strong px-4 text-sm font-semibold text-white"
            >
              <Phone size={15} strokeWidth={2} aria-hidden="true" />
              {company.phoneDisplay}
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
