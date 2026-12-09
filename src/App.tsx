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
  return (
    <>
      <a className="skip-link" href="#main-content">Přejít na obsah</a>
      <Header />
      <main id="main-content">
        <HeroSection />
        <ScrollytellingSection />
        <BenefitsSection />
        <UsageSection />
        <SpecificationsTable />
        <PortsSection />
        <PerformanceSection />
        <DownloadsSection />
        <ContactForm />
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