import { useState } from 'react'
import heroImage from '../assets/hero.png'
import { benefits, heroHighlights, ports, product, specifications, usageItems } from '../data/product'
import { documents } from '../data/documents'
import ContactForm from './ContactForm'

export default function ScrollytellingSection() {
  const pdfDocuments = documents.filter((document) => document.fileType === 'PDF' && document.available && document.href)
  const [activePdf, setActivePdf] = useState(0)
  const currentPdf = pdfDocuments[activePdf]

  return (
    <section id="pribeh" className="product-story" aria-label="Informace o produktu">
      <div className="product-story-layout">
        <article id="uvod" className="product-story-intro">
          <div className="product-story-intro-copy">
            <span className="product-story-eyebrow">MSI · MINI PC · WINDOWS 11 PRO</span>
            <h1>{product.heroTitle}</h1>
            <p>{product.heroSubtitle}</p>
            <div className="product-story-actions">
              <a className="product-story-primary" href="#specifikace">Prohlédnout specifikace <span aria-hidden="true">↓</span></a>
              <a className="product-story-secondary" href="#kontakt">Nezávazně poptat <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="product-story-product">
            <span className="product-story-product-label">MSI CUBI 5 <small>1M-496EU</small></span>
            <img src={heroImage} alt="Kompaktní počítač MSI Cubi 5" />
            <span className="product-story-product-note">Malé rozměry. Velké možnosti.</span>
          </div>
          <div className="product-story-highlights" aria-label="Hlavní parametry">
            {heroHighlights.map((highlight, index) => (
              <div key={highlight}>
                <span>0{index + 1}</span>
                <strong>{highlight}</strong>
              </div>
            ))}
          </div>
        </article>

        <article id="vyhody" className="product-story-chapter">
          <header className="product-story-heading">
            <span className="product-story-index">01 / Proč Cubi 5</span>
            <h2>Malý počítač, na který je spoleh.</h2>
            <p>Promyšlená výbava pro pracovní den bez zbytečně zabraného místa.</p>
          </header>
          <div className="product-story-card-grid">
            {benefits.map((benefit, index) => (
              <div className="product-story-info-card" key={benefit.title}>
                <span>0{index + 1}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </article>

        <article id="pouziti" className="product-story-chapter product-story-use">
          <div className="product-story-heading">
            <span className="product-story-index">02 / Využití</span>
            <h2>Pracovní místo přesně podle vás.</h2>
            <p>Doma, v kanceláři i v provozu. Cubi 5 se přizpůsobí tomu, co potřebujete.</p>
          </div>
          <ul className="product-story-use-list">
            {usageItems.map((item, index) => (
              <li key={item}><span>0{index + 1}</span>{item}<b aria-hidden="true">↗</b></li>
            ))}
          </ul>
        </article>

        <article id="specifikace" className="product-story-chapter">
          <header className="product-story-heading">
            <span className="product-story-index">03 / Technické údaje</span>
            <h2>Vše důležité na jednom místě.</h2>
            <p>Konkrétní parametry modelu MSI Cubi 5 1M-496EU.</p>
          </header>
          <dl className="product-story-spec-list">
            {specifications.map((specification, index) => (
              <div key={specification.parameter}>
                <dt><span>{String(index + 1).padStart(2, '0')}</span>{specification.parameter}</dt>
                <dd>{specification.value}</dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            className="product-story-fullscreen"
            onClick={() => document.getElementById('specifikace')?.requestFullscreen?.()}
          >
            Zobrazit specifikace na celé obrazovce
          </button>
        </article>

        <article id="konektory" className="product-story-chapter">
          <header className="product-story-heading">
            <span className="product-story-index">04 / Připojení</span>
            <h2>Pro všechno, co používáte.</h2>
            <p>Široká nabídka portů pro periferie, monitory i rychlé síťové připojení.</p>
          </header>
          <div className="product-story-card-grid product-story-port-grid">
            {ports.map((port, index) => (
              <div className="product-story-info-card" key={port.name}>
                <span>0{index + 1}</span>
                <h3>{port.name}</h3>
                <p>{port.description}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="product-story-chapter product-story-performance">
          <header className="product-story-heading">
            <span className="product-story-index">05 / Každodenní výkon</span>
            <h2>Rychlost, která drží krok.</h2>
          </header>
          <div className="product-story-performance-grid">
            <p>Procesor Intel Core 5 120U je připravený na běžné i náročnější kancelářské úkoly. Deset jader a 12 vláken pomáhá zvládat více věcí najednou.</p>
            <p>512GB NVMe SSD urychluje spouštění systému, aplikací i pracovních souborů. Plynule přepínejte mezi dokumenty, hovory a dalšími programy.</p>
            <p>Díky výstupům HDMI 2.1 a DisplayPort 1.4 připojíte dva monitory a získáte více prostoru pro práci.</p>
          </div>
        </article>

        <article id="dokumenty" className="product-story-chapter">
          <header className="product-story-heading">
            <span className="product-story-index">06 / Ke stažení</span>
            <h2>Dokumenty k produktu.</h2>
          </header>
          {currentPdf && (
            <div className="product-story-pdf">
              <div>
                <span>PDF · {String(activePdf + 1).padStart(2, '0')} / {String(pdfDocuments.length).padStart(2, '0')}</span>
                <h3>{currentPdf.title}</h3>
                <p>{currentPdf.description}</p>
              </div>
              <div className="product-story-pdf-actions">
                <a href={currentPdf.href} download>Stáhnout PDF <span aria-hidden="true">↓</span></a>
                {activePdf < pdfDocuments.length - 1 ? (
                  <button type="button" onClick={() => setActivePdf((index) => index + 1)}>
                    Další dokument <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => document.querySelector('.product-story-contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                  >
                    Přejít na formulář <span aria-hidden="true">→</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </article>

        <article className="product-story-contact">
          <ContactForm />
        </article>
      </div>
    </section>
  )
}
