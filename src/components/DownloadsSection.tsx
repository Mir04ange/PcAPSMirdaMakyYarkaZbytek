import { documents } from '../data/documents'

export default function DownloadsSection() {
  return (
    <section id="dokumenty" className="scroll-mt-20 py-20 downloads-section">
      <div className="page-shell">
        <div className="section-heading downloads-heading" data-reveal>
          <span className="section-kicker">Podklady k produktu</span>
          <h2>Dokumenty ke stažení</h2>
          <p>Vše důležité a ověřené na jednom místě</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 downloads-grid">
          {documents.map((document, index) => (
            <article
              key={document.title}
              className={`download-card card flex flex-col justify-between ${document.available ? 'is-available' : 'is-unavailable'}`}
              data-reveal
              data-card-glow
            >
              <div>
                <div className="download-card-top">
                  <span className="download-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="download-file-type">{document.fileType}</span>
                </div>
                <h3>{document.title}</h3>
                <p>{document.description}</p>
                {!document.available && (
                  <p className="download-notice">Soubor zatím není k dispozici. Budeme ho doplnit po ověření.</p>
                )}
              </div>
              {document.available && document.href ? (
                <a
                  href={document.href}
                  {...(document.external
                    ? { target: '_blank', rel: 'noreferrer' }
                    : { download: true })}
                  className="download-link"
                >
                  <span>{document.external ? 'Otevřít podporu MSI' : 'Stáhnout dokument'}</span>
                  <b aria-hidden="true">{document.external ? '↗' : '↓'}</b>
                </a>
              ) : (
                <span className="download-unavailable">Nedostupné</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}