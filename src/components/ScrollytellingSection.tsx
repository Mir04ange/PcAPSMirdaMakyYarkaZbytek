import { useEffect, useState } from 'react'
import heroImage from '../assets/hero.png'
import { benefits, heroHighlights, ports, specifications, usageItems, product } from '../data/product'
import { documents } from '../data/documents'
import ContactForm from './ContactForm'

const storyLabels = ['Úvod', 'Výhody', 'Použití', 'Specifikace', 'Konektory', 'Výkon', 'Dokumenty', 'Poptávka']

export default function ScrollytellingSection() {
  const [activeChapter, setActiveChapter] = useState(0)
  const pdfDocuments = documents.filter((document) => document.fileType === 'PDF' && document.available && document.href)
  const [activePdf, setActivePdf] = useState(0)
  const currentPdf = pdfDocuments[activePdf]

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    storyLabels.forEach((_, index) => {
      const element = document.querySelector(`[data-story-step="${index}"]`)
      if (!element) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveChapter(index)
        },
        { rootMargin: '-35% 0px -35% 0px', threshold: 0 },
      )
      observer.observe(element)
      observers.push(observer)
    })

    return () => observers.forEach((observer) => observer.disconnect())
  }, [])

  return (
    <section id="pribeh" className="story-section" aria-label="Kompletní příběh produktu">
      <div className="story-layout page-shell">
        <div className="story-visual" aria-live="polite">
          <div className="story-visual-top">
            <span>MSI CUBI 5</span>
            <span>{String(activeChapter + 1).padStart(2, '0')} / {String(storyLabels.length).padStart(2, '0')}</span>
          </div>
          <div className={`story-device story-device-${activeChapter + 1}`}>
            <img src={heroImage} alt="MSI Cubi 5 Mini PC" />
          </div>
          <div className="story-metric">
            <span>{storyLabels[activeChapter]}</span>
            <strong>{heroHighlights[activeChapter % heroHighlights.length]}</strong>
          </div>
        </div>

        <div className="story-steps">
          <article className={`story-step story-step-content ${activeChapter === 0 ? 'is-active' : ''}`} data-story-step="0">
            <span className="story-step-index">01 / Úvod</span>
            <h2>{product.heroTitle}</h2>
            <p>{product.heroSubtitle}</p>
            <div className="story-highlight-grid">
              {heroHighlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
            </div>
          </article>

          <article className={`story-step story-step-content ${activeChapter === 1 ? 'is-active' : ''}`} data-story-step="1">
            <span className="story-step-index">02 / Výhody</span>
            <h2>Co přináší denní práce</h2>
            <div className="story-card-grid">
              {benefits.map((benefit) => (
                <div key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
              ))}
            </div>
          </article>

          <article className={`story-step story-step-content ${activeChapter === 2 ? 'is-active' : ''}`} data-story-step="2">
            <span className="story-step-index">03 / Použití</span>
            <h2>Malý počítač. Jasná role.</h2>
            <ul className="story-usage-list">
              {usageItems.map((item) => <li key={item}><span>—</span>{item}</li>)}
            </ul>
          </article>

          <article id="specifikace" className={`story-step story-step-content ${activeChapter === 3 ? 'is-active' : ''}`} data-story-step="3">
            <span className="story-step-index">04 / Specifikace</span>
            <h2>Technické specifikace</h2>
            <dl className="story-spec-list">
              {specifications.map((specification) => (
                <div key={specification.parameter}><dt>{specification.parameter}</dt><dd>{specification.value}</dd></div>
              ))}
            </dl>
            <button
              type="button"
              className="story-fullscreen-button"
              onClick={() => document.getElementById('specifikace')?.requestFullscreen?.()}
            >
              Zobrazit tabulku na celé obrazovce
            </button>
          </article>

          <article className={`story-step story-step-content ${activeChapter === 4 ? 'is-active' : ''}`} data-story-step="4">
            <span className="story-step-index">05 / Konektory</span>
            <h2>Přehled konektorů</h2>
            <div className="story-card-grid story-port-grid">
              {ports.map((port) => (
                <div key={port.name}><h3>{port.name}</h3><p>{port.description}</p></div>
              ))}
            </div>
          </article>

          <article className={`story-step story-step-content ${activeChapter === 5 ? 'is-active' : ''}`} data-story-step="5">
            <span className="story-step-index">06 / Výkon</span>
            <h2>Výkon pro každodenní práci</h2>
            <div className="story-performance-copy">
              <p>Procesor Intel Core 5 120U je určený pro běžné i náročnější kancelářské operace. Deset jader a 12 vláken rozděluje zátěž mezi paralelní úkoly.</p>
              <p>Disk 512 GB NVMe SSD zrychluje spouštění systému i aplikací. Počítač zvládá kancelářské aplikace, dokumenty, internet, videokonference i více otevřených programů současně.</p>
              <p>Výstupy HDMI 2.1 a DisplayPort 1.4 umožňují připojit dva monitory a rozšířit pracovní plochu.</p>
            </div>
          </article>

          <article id="dokumenty" className={`story-step story-step-content ${activeChapter === 6 ? 'is-active' : ''}`} data-story-step="6">
            <span className="story-step-index">07 / Dokumenty</span>
            <h2>Dokumenty ke stažení</h2>
            {currentPdf && (
              <div className="story-pdf-viewer">
                <div className="story-pdf-heading">
                  <span>{String(activePdf + 1).padStart(2, '0')} / {String(pdfDocuments.length).padStart(2, '0')}</span>
                  <h3>{currentPdf.title}</h3>
                </div>
                <iframe
                  className="story-pdf-frame"
                  src={`${currentPdf.href}#toolbar=0&navpanes=0&view=FitH`}
                  title={currentPdf.title}
                />
                <div className="story-pdf-actions">
                  <a href={currentPdf.href} download>
                    Stáhnout PDF <span aria-hidden="true">↓</span>
                  </a>
                  {activePdf < pdfDocuments.length - 1 ? (
                    <button type="button" onClick={() => setActivePdf((index) => index + 1)}>
                      Další dokument <span aria-hidden="true">→</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => document.querySelector('.story-contact-step')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                    >
                      Přejít na formulář <span aria-hidden="true">→</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => document.querySelector('.story-pdf-viewer')?.requestFullscreen?.()}
                  >
                    Celá obrazovka
                  </button>
                </div>
              </div>
            )}
          </article>

          <article className={`story-step story-step-content story-contact-step ${activeChapter === 7 ? 'is-active' : ''}`} data-story-step="7">
            <ContactForm />
          </article>
        </div>
      </div>
    </section>
  )
}