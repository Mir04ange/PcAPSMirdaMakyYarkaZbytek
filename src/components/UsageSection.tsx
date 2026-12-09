import { usageItems } from '../data/product'

export default function UsageSection() {
  return (
    <section id="pouziti" className="scroll-mt-20 py-20">
      <div className="page-shell grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Malý počítač. Jasná role.</h2>
        </div>
        <ul className="usage-grid grid gap-px overflow-hidden sm:grid-cols-2">
          {usageItems.map((item) => (
            <li key={item} className="px-5 py-5 text-sm font-semibold">
              <span className="usage-dash mr-3">—</span>{item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
