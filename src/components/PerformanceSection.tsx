export default function PerformanceSection() {
  return (
    <section id="vykon" className="scroll-mt-20 py-20">
      <div className="page-shell">
        <div className="grid gap-8 rounded-3xl border border-white/10 bg-gradient-to-br from-[#1b1c20] to-[#141519] p-6 sm:p-10 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Denní pracovní režim</p>
            <h2 className="text-3xl font-black tracking-tight text-white sm:text-4xl">Výkon pro každodenní práci</h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-slate-300">
            <p>
              Procesor Intel Core 5 120U je určený pro běžné i náročnější kancelářské operace. Deset jader a 12 vláken rozděluje
              zátěž mezi paralelní úkoly, takže běžná práce může probíhat plynuleji.
            </p>
            <p>
              Disk 512 GB NVMe SSD zrychluje spouštění systému i aplikací. Počítač poskytuje dostatek výkonu pro kancelářské
              aplikace, dokumenty, internet, videokonference a současné používání více otevřených programů.
            </p>
            <p>
              Výstupy HDMI 2.1 a DisplayPort 1.4 umožňují připojit více monitorů a rozšířit pracovní plochu. Výkon je tedy
              zaměřený na praktičnost, efektivní práci a přehlednost nad spotřebou nebo herními funkcemi.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
