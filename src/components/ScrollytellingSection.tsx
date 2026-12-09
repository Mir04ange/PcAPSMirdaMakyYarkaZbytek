import { useEffect, useState } from 'react'
import heroImage from '../assets/hero.png'
import { benefits, heroHighlights, ports, specifications, usageItems, product } from '../data/product'
import { documents } from '../data/documents'
import ContactForm from './ContactForm'

const storyLabels = ['Úvod', 'Výhody', 'Použití', 'Specifikace', 'Konektory', 'Výkon', 'Dokumenty', 'Poptávka']

export default function ScrollytellingSection() {
  const [activeChapter, setActiveChapter] = useState(0)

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
            <span className="story-orbit orbit-one" />
            <span className="story-orbit orbit-two" />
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
            <div className="story-document-grid">
              {documents.map((document) => (
                <div key={document.title}>
                  <span className="story-document-type">{document.fileType}</span>
                  <h3>{document.title}</h3>
                  <p>{document.description}</p>
                  {document.available && document.href ? (
                    <div className="story-document-actions">
                      {document.fileType === 'PDF' && <a href={document.href} target="_blank" rel="noreferrer">Otevřít PDF</a>}
                      <a href={document.href} {...(document.external ? { target: '_blank', rel: 'noreferrer' } : { download: true })}>{document.external ? 'Podpora MSI' : 'Stáhnout'}</a>
                    </div>
                  ) : <span className="story-document-unavailable">Nedostupný oficiální soubor</span>}
                </div>
              ))}
            </div>
          </article>

          <article className={`story-step story-step-content story-contact-step ${activeChapter === 7 ? 'is-active' : ''}`} data-story-step="7">
            <ContactForm />
          </article>
        </div>
      </div>
    </section>
  )
}