import { useEffect, useState } from 'react'
import heroImage from '../assets/hero.png'

const chapters = [
  {
    kicker: '01 / Kompaktní',
    title: 'Malý rozměr. Velká pracovní síla.',
    text: 'MSI Cubi 5 se hodí na stůl i za monitor. Jeho 0,59 kg konstrukce usnadňuje přemístění mezi pracovišti.',
    metric: '124 × 124 mm',
  },
  {
    kicker: '02 / Výkon',
    title: 'Kancelář jede svižně.',
    text: 'Deset jader, 16 GB DDR5 a NVMe SSD 512 GB zvládnou vícero aplikací, soubory i videokonference bez zdržování.',
    metric: '5 GHz',
  },
  {
    kicker: '03 / Konektivita',
    title: 'Připojení bez kompromisů.',
    text: 'Wi-Fi 6E, Bluetooth 5.3 a rychlé Ethernetové porty drží počítač připojený při práci i na cestách po kanceláři.',
    metric: '2× RJ-45',
  },
  {
    kicker: '04 / Více obrazovek',
    title: 'Rozšiřte svou pracovní plochu.',
    text: 'HDMI 2.1 a DisplayPort 1.4 umožní sestavu se dvěma monitory pro přehlednější práci a více místa.',
    metric: '2 monitory',
  },
]

export default function ScrollytellingSection() {
  const [activeChapter, setActiveChapter] = useState(0)

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    chapters.forEach((_, index) => {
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

  const chapter = chapters[activeChapter]

  return (
    <section id="pribeh" className="story-section" aria-label="Příběh produktu">
      <div className="story-layout page-shell">
        <div className="story-visual" aria-live="polite">
          <div className="story-visual-top">
            <span>MSI CUBI 5</span>
            <span>{chapter.kicker}</span>
          </div>
          <div className={`story-device story-device-${activeChapter + 1}`}>
            <span className="story-orbit orbit-one" />
            <span className="story-orbit orbit-two" />
            <img src={heroImage} alt="MSI Cubi 5 Mini PC" />
          </div>
          <div className="story-metric">
            <span>Aktuální kapacita</span>
            <strong>{chapter.metric}</strong>
          </div>
        </div>

        <div className="story-steps">
          {chapters.map((item, index) => (
            <article
              key={item.title}
              className={`story-step ${activeChapter === index ? 'is-active' : ''}`}
              data-story-step={index}
              aria-current={activeChapter === index ? 'step' : undefined}
            >
              <span className="story-step-index">{item.kicker}</span>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <a href="#specifikace" className="story-step-link">
                Zobrazit všechny parametry <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

