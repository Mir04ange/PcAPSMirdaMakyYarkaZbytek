import { specifications } from '../data/product'

export default function SpecificationsTable() {
  return (
    <section id="specifikace" className="scroll-mt-20 py-20 spec-section">
      <div className="page-shell">
        <div className="section-heading spec-heading" data-reveal>
          <span className="section-kicker">Parametry zařízení</span>
          <h2>Technické specifikace</h2>
          <p>{specifications.length} přehledných parametrů na jednom místě</p>
        </div>
        <div className="spec-table-shell mt-10" data-reveal>
          <div className="spec-table-toolbar">
            <span><i aria-hidden="true" /> MSI CUBI 5</span>
            <strong>{String(specifications.length).padStart(2, '0')} údajů</strong>
          </div>
          <table className="spec-table w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col"><span>01</span> Parametr</th>
                <th scope="col"><span>02</span> Hodnota</th>
              </tr>
            </thead>
            <tbody>
              {specifications.map((specification, index) => (
                <tr key={specification.parameter} data-card-glow>
                  <th scope="row">
                    <span className="spec-row-index">{String(index + 1).padStart(2, '0')}</span>
                    {specification.parameter}
                  </th>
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