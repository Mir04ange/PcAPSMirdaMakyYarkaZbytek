import { specifications } from '../data/product'

export default function SpecificationsTable() {
  return (
    <section id="specifikace" className="scroll-mt-20 py-20">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Přehled parametrů</p>
          <h2>Technické specifikace</h2>
        </div>
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#17181b]">
          <table className="spec-table w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col">Parametr</th>
                <th scope="col">Hodnota</th>
              </tr>
            </thead>
            <tbody>
              {specifications.map((specification) => (
                <tr key={specification.parameter}>
                  <th scope="row">{specification.parameter}</th>
                  <td>{specification.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
