import { heroHighlights, product } from '../data/product'
import heroImage from '../assets/hero.png'

export default function HeroSection() {
  return (
    <section id="uvod" className="hero-section scroll-mt-20">
      <div className="hero-content page-shell">
        <div className="hero-copy">
          <p className="hero-kicker">MSI / Mini PC / 2026</p>
          <h1>
            {product.heroTitle}
          </h1>
          <p className="hero-description">
            {product.heroSubtitle}
          </p>
          <div className="hero-actions">
            <a href="#specifikace" className="button button-primary">Zobrazit specifikace</a>
            <a href="#kontakt" className="button button-secondary">Poptat produkt</a>
          </div>
        </div>

        <div className="hero-product" aria-label="Představení produktu">
          <div className="hero-product-label">
            <span>01</span>
            <span>CUBI / 5</span>
          </div>
          <img src={heroImage} alt="MSI Cubi 5 Mini PC" />
          <div className="hero-spec-grid">
            {heroHighlights.map((highlight, index) => (
              <div key={highlight}>
                <span>0{index + 1}</span>
                <strong>{highlight}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
