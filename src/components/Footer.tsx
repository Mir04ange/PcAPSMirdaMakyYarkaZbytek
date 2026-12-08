export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0e10]">
      <div className="page-shell py-10">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <div>
            <p className="font-bold text-white">MSI Cubi 5 1M-496EU</p>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
              Tato stránka slouží jako prezentační web produktu MSI Cubi 5 1M-496EU. Nejedná se o oficiální web společnosti MSI,
              pokud není výslovně uvedeno jinak.
            </p>
          </div>
          <div className="flex flex-col gap-2 text-sm md:text-right">
            <a className="footer-link" href="#uvod">Úvod</a>
            <a className="footer-link" href="#specifikace">Specifikace</a>
            <a className="footer-link" href="#dokumenty">Dokumenty</a>
            <a className="footer-link" href="#kontakt">Kontakt</a>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:justify-between">
          <a className="footer-link" href="https://www.msi.com/" target="_blank" rel="noreferrer">Oficiální web MSI</a>
          <a
            className="footer-link"
            href="https://www.alza.cz/msi-cubi-5-1m-496eu-d13396397.htm"
            target="_blank"
            rel="noreferrer"
          >
            Zdrojová produktová stránka
          </a>
        </div>
      </div>
    </footer>
  )
}
