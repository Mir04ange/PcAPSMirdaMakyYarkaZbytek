import { ports } from '../data/product'

export default function PortsSection() {
  return (
    <section id="konektory" className="scroll-mt-20 py-20">
      <div className="page-shell">
        <div className="section-heading">
          <h2>Přehled konektorů</h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {ports.map((port) => (
            <article key={port.name} className="card">
              <h3 className="text-base font-bold">{port.name}</h3>
              <p className="mt-3 text-sm leading-6">{port.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
