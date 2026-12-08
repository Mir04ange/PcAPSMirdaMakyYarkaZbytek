export type DocumentItem = {
  title: string
  description: string
  fileType: string
  href?: string
  available: boolean
  external?: boolean
}

export const documents: DocumentItem[] = [
  {
    title: 'Produktový přehled PDF',
    description: 'Stručný přehled sestavený pro tento web z uvedených parametrů produktu.',
    fileType: 'PDF',
    href: '/documents/msi-cubi-5-produktovy-list.pdf',
    available: true,
  },
  {
    title: 'Uživatelská příručka PDF',
    description: 'Informace o instalaci, připojení a základní obsluze.',
    fileType: 'PDF',
    // TODO: Nahraď skutečným souborem ve složce public/documents.
    href: '/documents/msi-cubi-5-prirucka.pdf',
    available: false,
  },
  {
    title: 'Technické specifikace PDF',
    description: 'Neoficiální přehled technických údajů uvedených na této stránce.',
    fileType: 'PDF',
    href: '/documents/msi-cubi-5-specifikace.pdf',
    available: true,
  },
  {
    title: 'Ovladače a software',
    description: 'Otevře oficiální stránku podpory MSI, kde lze vyhledat ovladače a software pro produkt.',
    fileType: 'Software',
    href: 'https://www.msi.com/Business-Productivity-PC/Cubi-5-1M/support',
    available: true,
    external: true,
  },
  {
    title: 'Prohlášení o shodě',
    description: 'Regulační dokument dodávaný výrobcem k danému modelu.',
    fileType: 'PDF',
    // TODO: Nahraď skutečným souborem ve složce public/documents.
    href: '/documents/msi-cubi-5-prohlaseni-o-shode.pdf',
    available: false,
  },
  {
    title: 'Záruční podmínky',
    description: 'Informace o rozsahu záruky a způsobu uplatnění reklamace.',
    fileType: 'PDF',
    // TODO: Nahraď skutečným souborem ve složce public/documents.
    href: '/documents/msi-cubi-5-zarucni-podminky.pdf',
    available: false,
  },
]
