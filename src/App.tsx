import { useEffect } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import BenefitsSection from './components/BenefitsSection'
import UsageSection from './components/UsageSection'
import SpecificationsTable from './components/SpecificationsTable'
import PortsSection from './components/PortsSection'
import PerformanceSection from './components/PerformanceSection'
import DownloadsSection from './components/DownloadsSection'
import ContactForm from './components/ContactForm'
import Footer from './components/Footer'
import ScrollytellingSection from './components/ScrollytellingSection'

export default function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    revealElements.forEach((element) => observer.observe(element))

    const updateCardGlow = (event: PointerEvent) => {
      const target = (event.currentTarget as HTMLElement)
      const rect = target.getBoundingClientRect()
      target.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
      target.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
    }

    const cards = document.querySelectorAll<HTMLElement>('[data-card-glow]')
    cards.forEach((card) => card.addEventListener('pointermove', updateCardGlow))

    return () => {
      observer.disconnect()
      cards.forEach((card) => card.removeEventListener('pointermove', updateCardGlow))
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Přejít na obsah</a>
      <Header />
      <main id="main-content">
        <ScrollytellingSection />
      </main>
      <Footer />
      <nav className="mobile-quick-actions" aria-label="Rychlé odkazy">
        <a className="mobile-quick-specs" href="#specifikace">Specifikace</a>
        <a className="mobile-quick-contact" href="#kontakt">
          Poptat produkt <span aria-hidden="true">→</span>
        </a>
      </nav>
    </>
  )
}