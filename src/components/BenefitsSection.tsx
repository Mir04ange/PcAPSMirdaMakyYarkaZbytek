import { benefits } from '../data/product'

export default function BenefitsSection() {
  return (
    <section id="vyhody" className="scroll-mt-20 py-20">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">01 / Vlastnosti</p>
          <h2>Co přináší denní služba</h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, index) => (
            <article key={benefit.title} className="card min-h-44">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-full border border-[#ff1493]/40 text-xs font-bold text-[#ff69b4]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">{benefit.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{benefit.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
