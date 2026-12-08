import { usageItems } from '../data/product'

export default function UsageSection() {
  return (
    <section id="pouziti" className="scroll-mt-20 border-y border-white/10 bg-[#16171a] py-20">
      <div className="page-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="eyebrow">Scénáře nasazení</p>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Pro koho je MSI Cubi 5 vhodný</h2>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {usageItems.map((item) => (
            <li key={item} className="bg-[#1a1b1f] px-5 py-5 text-sm font-semibold text-slate-200">
              <span className="mr-3 text-[#ff1493]">—</span>{item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
