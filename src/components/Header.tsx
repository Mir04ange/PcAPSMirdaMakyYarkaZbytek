import { useEffect, useState } from 'react'

const links = [
  { label: 'Úvod', href: '#uvod' },
  { label: 'Výhody', href: '#vyhody' },
  { label: 'Specifikace', href: '#specifikace' },
  { label: 'Konektory', href: '#konektory' },
  { label: 'Dokumenty', href: '#dokumenty' },
  { label: 'Kontakt', href: '#kontakt' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('uvod')

  useEffect(() => {
    const closeMenu = () => setOpen(false)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('resize', closeMenu)
    window.addEventListener('keydown', closeOnEscape)

    const sections = links
      .map((link) => document.querySelector<HTMLElement>(link.href))
      .filter((section): section is HTMLElement => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio)[0]

        if (visible) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 0.75] },
    )
    sections.forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('resize', closeMenu)
      window.removeEventListener('keydown', closeOnEscape)
      observer.disconnect()
    }
  }, [])

  return (
    <header className="site-header sticky top-0 z-50 border-b border-white/10 bg-[#111214]/95 backdrop-blur">
      <nav className="page-shell flex h-16 items-center justify-between" aria-label="Hlavní navigace">
        <a href="#uvod" className="brand-lockup max-w-[65%] text-sm font-extrabold tracking-tight text-white sm:text-base">
          <span className="brand-mark" aria-hidden="true">M</span>
          <span>MSI CUBI 5 <small>1M-496EU</small></span>
        </a>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? 'Zavřít menu' : 'Otevřít menu'}
          onClick={() => setOpen((value) => !value)}
          className={`menu-toggle grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white md:hidden ${open ? 'is-open' : ''}`}
        >
          <span className="menu-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
        <div
          id="primary-navigation"
          className={`mobile-nav ${open ? 'flex is-open' : 'hidden'} absolute left-0 right-0 top-16 flex-col border-b border-white/10 bg-[#111214] px-5 py-4 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0`}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
              className="mobile-nav-link rounded-md px-3 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white md:py-2"
            >
              <span className="nav-link-label">{link.label}</span>
            </a>
          ))}
        </div>
      </nav>
      {open && (
        <button
          type="button"
          className="mobile-nav-backdrop"
          aria-label="Zavřít navigační menu"
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  )
}
