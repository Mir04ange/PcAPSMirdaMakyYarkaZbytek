import { heroHighlights, product } from '../data/product'

export default function HeroSection() {
  return (
    <section id="uvod" className="hero-section scroll-mt-20 border-b border-white/10 bg-[#111214]">
      <div className="hero-content page-shell grid min-h-[620px] items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.35fr_.65fr]">
        <div className="hero-copy">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-[#ff69b4]">Mini PC / kancelář / domácí práce</p>
          <h1 className="max-w-3xl text-4xl font-black leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {product.heroTitle}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {product.heroSubtitle}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#specifikace" className="button button-primary">Zobrazit specifikace</a>
            <a href="#dokumenty" className="button button-secondary">Stáhnout dokumentaci</a>
            <a href="#kontakt" className="button button-secondary">Poptat produkt</a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
          {heroHighlights.map((highlight) => (
            <div key={highlight} className="min-h-32 bg-[#1a1b1f] p-5 flex flex-col justify-end">
              <span className="mb-3 h-1 w-8 rounded-full bg-[#ff1493]" />
              <strong className="text-lg leading-tight text-white">{highlight}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
