# MSI Cubi 5 1M-496EU

Responzivní prezentační web v Reactu, TypeScriptu, Vite, Tailwind CSS a SCSS.

## Spuštění na Windows

1. Nainstalujte Node.js LTS.
2. Otevřete terminál v této složce a spusťte `npm install`.
3. Spusťte `start-localhost.bat` pro přístup pouze z tohoto počítače, nebo `start-network.bat` pro přístup v místní síti.

Oba spouštěcí soubory vyberou volný port. Po spuštění použijte adresu vypsanou v terminálu. Pro síťový přístup musí být ostatní zařízení ve stejné síti; případně povolte příchozí spojení ve firewallu.

Příkazy z terminálu:

```bash
npm run dev
npm run build
npm run lint
```

## Produktové dokumenty

Neoficiální produktový přehled a výpis specifikací se generují z dat `src/data/product.ts`:

```bash
npm run documents
```

PDF se ukládají do `public/documents/`. Jsou označené jako neoficiální informační materiály, nikoli dokumentace vydaná MSI. Odkaz na ovladače vede na podporu MSI. Uživatelská příručka, prohlášení o shodě a záruční podmínky se aktivují až po vložení ověřených souborů a aktualizaci `src/data/documents.ts`.

## Kontakt

Kontaktní formulář neprovádí validaci polí a odesílá jejich hodnoty na `blemir02@gasos-ro.cz` přes službu FormSubmit. Při prvním použití může FormSubmit vyžadovat potvrzení adresy příjemce aktivačním e-mailem. FormSubmit je externí služba, proto je její použití uvedeno také v souhlasu formuláře.
