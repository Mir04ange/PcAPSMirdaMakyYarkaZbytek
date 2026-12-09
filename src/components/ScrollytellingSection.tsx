import { useEffect, useRef, useState, type CSSProperties } from 'react'
import heroImage from '../assets/hero.png'
import { benefits, heroHighlights, ports, specifications, usageItems, product } from '../data/product'
import { documents } from '../data/documents'
import ContactForm from './ContactForm'

const storyLabels = ['Úvod', 'Výhody', 'Použití', 'Specifikace', 'Konektory', 'Výkon', 'Dokumenty', 'Poptávka']

export default function ScrollytellingSection() {
  const [activeChapter, setActiveChapter] = useState(0)
  const [storyProgress, setStoryProgress] = useState(0)
  const sectionRef = useRef<HTMLElement>(null)
  const pdfDocuments = documents.filter((document) => document.fileType === 'PDF' && document.available && document.href)
  const [activePdf, setActivePdf] = useState(0)
  const currentPdf = pdfDocuments[activePdf]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    let frame = 0
    let progressFrame = 0
    let targetProgress = 0

    const easeProgress = () => {
      progressFrame = 0
      setStoryProgress((current) => {
        const difference = targetProgress - current
        if (Math.abs(difference) < 0.001) return targetProgress

        progressFrame = window.requestAnimationFrame(easeProgress)
        return current + difference * 0.16
      })
    }

    const updateFromScroll = () => {
      frame = 0
      const rect = section.getBoundingClientRect()
      const scrollableDistance = Math.max(1, rect.height - window.innerHeight)
      targetProgress = Math.min(1, Math.max(0, -rect.top / scrollableDistance))
      if (!progressFrame) progressFrame = window.requestAnimationFrame(easeProgress)

      const steps = Array.from(section.querySelectorAll<HTMLElement>('[data-story-step]'))
      let closestIndex = 0
      let closestDistance = Number.POSITIVE_INFINITY
      const targetY = window.innerHeight * 0.5

      steps.forEach((step, index) => {
        const stepRect = step.getBoundingClientRect()
        const distance = Math.abs(stepRect.top + stepRect.height * 0.5 - targetY)
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })

      setActiveChapter((current) => current === closestIndex ? current : closestIndex)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateFromScroll)
    }

    updateFromScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
      if (progressFrame) window.cancelAnimationFrame(progressFrame)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="pribeh"
      className={`story-section ${activeChapter === 7 ? 'story-contact-active' : ''}`}
      aria-label="Kompletní příběh produktu"
      style={{ '--story-progress': `${storyProgress * 100}%` } as CSSProperties}
    >
      <div className="story-layout page-shell">
        <div className={`story-visual ${activeChapter === 2 ? 'story-visual-usage' : ''}`} aria-live="polite">
          <div className="story-visual-top">
            <span>MSI CUBI 5</span>
            <span>{String(activeChapter + 1).padStart(2, '0')} / {String(storyLabels.length).padStart(2, '0')}</span>
          </div>
          <div className="story-progress" aria-hidden="true"><span /></div>
          <div className={`story-device story-device-${activeChapter + 1}`}>
            <img src={heroImage} alt="MSI Cubi 5 Mini PC" />
          </div>
          <figure className="story-context-photo" aria-hidden={activeChapter !== 2}>
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85"
              alt="Světlý moderní kancelářský prostor s pracovním stolem"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Ilustrační foto · <a href="https://unsplash.com/" target="_blank" rel="noreferrer" tabIndex={activeChapter === 2 ? 0 : -1}>Unsplash</a>
            </figcaption>
          </figure>
          <div className="story-metric">
            <span>{storyLabels[activeChapter]}</span>
            <strong>{heroHighlights[activeChapter % heroHighlights.length]}</strong>
          </div>
        </div>

        <div className="story-steps">
          <article id="uvod" className={`story-step story-step-content ${activeChapter === 0 ? 'is-active' : ''}`} data-story-step="0">
            <span className="story-step-index">01 / Úvod</span>
            <h2>{product.heroTitle}</h2>
            <p>{product.heroSubtitle}</p>
            <div className="story-highlight-grid">
              {heroHighlights.map((highlight) => <span key={highlight}>{highlight}</span>)}
            </div>
          </article>

          <article id="vyhody" className={`story-step story-step-content ${activeChapter === 1 ? 'is-active' : ''}`} data-story-step="1">
            <span className="story-step-index">02 / Výhody</span>
            <h2>Co přináší denní práce</h2>
            <div className="story-card-grid">
              {benefits.map((benefit) => (
                <div key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.description}</p></div>
              ))}
            </div>
          </article>

          <article id="pouziti" className={`story-step story-step-content ${activeChapter === 2 ? 'is-active' : ''}`} data-story-step="2">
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
                <div key={specification.parameter} data-card-glow><dt>{specification.parameter}</dt><dd>{specification.value}</dd></div>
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

          <article id="konektory" className={`story-step story-step-content ${activeChapter === 4 ? 'is-active' : ''}`} data-story-step="4">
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
                  <span>PDF / {String(activePdf + 1).padStart(2, '0')} z {pdfDocuments.length}</span>
                  <h3>{currentPdf.title}</h3>
                </div>
                <p className="story-pdf-description">{currentPdf.description}</p>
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
                </div>
              </div>
            )}
          </article>

          <article id="kontakt" className={`story-step story-step-content story-contact-step ${activeChapter === 7 ? 'is-active' : ''}`} data-story-step="7">
            <ContactForm />
          </article>
        </div>
      </div>
    </section>
  )
}