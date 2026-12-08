import { documents } from '../data/documents'

export default function DownloadsSection() {
  return (
    <section id="dokumenty" className="scroll-mt-20 border-y border-white/10 bg-[#16171a] py-20">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Materiály k produktu</p>
          <h2>Dokumenty ke stažení</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {documents.map((document) => (
            <article key={document.title} className="card flex flex-col justify-between">
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-white">{document.title}</h3>
                  <span className="rounded-full border border-white/10 px-2.5 py-1 text-xs font-bold text-slate-400">
                    {document.fileType}
                  </span>
                </div>
                <p className="text-sm leading-6 text-slate-400">{document.description}</p>
                {!document.available && (
                  <p className="mt-3 text-xs text-[#ff69b4]">Oficiální soubor zatím není k dispozici. Odkaz bude doplněn po ověření dokumentu.</p>
                )}
              </div>
              {document.available && document.href ? (
                <a
                  href={document.href}
                  {...(document.external
                    ? { target: '_blank', rel: 'noreferrer' }
                    : { download: true })}
                  className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg border border-[#ff1493]/50 px-4 py-2 text-sm font-bold text-white hover:border-[#ff1493] hover:bg-[#ff1493]"
                >
                  {document.external ? 'Otevřít podporu MSI' : 'Stáhnout PDF'}
                  <span aria-hidden="true">{document.external ? '↗' : '↓'}</span>
                </a>
              ) : (
                <span className="mt-6 inline-flex min-h-11 w-fit items-center rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-slate-500">
                  Nedostupné
                </span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
