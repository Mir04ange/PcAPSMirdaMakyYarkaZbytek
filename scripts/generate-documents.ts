import { mkdirSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { jsPDF } from 'jspdf'
import { heroHighlights, product, specifications } from '../src/data/product'

const outputDirectory = resolve('public/documents')
const disclaimer =
  'Neoficialni informacni prehled vytvoreny pro tuto webovou prezentaci z uvedenych parametru. Nejde o dokument vydany ani schvaleny spolecnosti MSI.'

function pdfText(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/×/g, 'x')
    .replace(/[–—]/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ')
}

function createPdf(filename: string, title: string, intro: string, rows: Array<[string, string]>) {
  const document = new jsPDF({ format: 'a4', unit: 'mm' })
  const pageWidth = document.internal.pageSize.getWidth()
  const pageHeight = document.internal.pageSize.getHeight()
  const left = 18
  const right = pageWidth - 18
  const contentWidth = right - left
  let y = 22

  document.setFillColor(255, 20, 147)
  document.rect(0, 0, pageWidth, 4, 'F')
  document.setTextColor(255, 20, 147)
  document.setFont('helvetica', 'bold')
  document.setFontSize(10)
  document.text('PRODUCT INFORMATION', left, y)

  y += 12
  document.setTextColor(25, 25, 30)
  document.setFontSize(22)
  document.text(pdfText(title), left, y, { maxWidth: contentWidth })

  y += 10
  document.setFont('helvetica', 'bold')
  document.setFontSize(12)
  document.text(pdfText(product.name), left, y)

  y += 8
  document.setFont('helvetica', 'normal')
  document.setFontSize(10)
  document.setTextColor(75, 75, 82)
  const introLines = document.splitTextToSize(pdfText(intro), contentWidth)
  document.text(introLines, left, y)
  y += introLines.length * 5 + 9

  for (const [label, value] of rows) {
    const labelLines = document.splitTextToSize(pdfText(label), 62)
    const valueLines = document.splitTextToSize(pdfText(value), contentWidth - 75)
    const rowHeight = Math.max(labelLines.length, valueLines.length) * 5 + 6

    if (y + rowHeight > pageHeight - 34) {
      document.addPage()
      y = 22
    }

    document.setDrawColor(228, 228, 233)
    document.line(left, y, right, y)
    document.setTextColor(35, 35, 40)
    document.setFont('helvetica', 'bold')
    document.text(labelLines, left, y + 6)
    document.setFont('helvetica', 'normal')
    document.setTextColor(75, 75, 82)
    document.text(valueLines, left + 75, y + 6)
    y += rowHeight
  }

  const disclaimerLines = document.splitTextToSize(pdfText(disclaimer), contentWidth)
  const pageCount = document.getNumberOfPages()
  for (let page = 1; page <= pageCount; page += 1) {
    document.setPage(page)
    document.setDrawColor(228, 228, 233)
    document.line(left, pageHeight - 25, right, pageHeight - 25)
    document.setFont('helvetica', 'normal')
    document.setFontSize(7.5)
    document.setTextColor(110, 110, 118)
    document.text(disclaimerLines, left, pageHeight - 20)
    document.text(`${page} / ${pageCount}`, right, pageHeight - 7, { align: 'right' })
  }

  const bytes = document.output('arraybuffer')
  writeFileSync(resolve(outputDirectory, filename), Buffer.from(bytes))
}

mkdirSync(outputDirectory, { recursive: true })

createPdf(
  'msi-cubi-5-produktovy-list.pdf',
  'Produktovy prehled',
  product.heroSubtitle,
  [
    ['Procesor', heroHighlights[0]],
    ['Operacni pamet', heroHighlights[1]],
    ['Uloziste', heroHighlights[2]],
    ['Operacni system', heroHighlights[3]],
    ...specifications.filter(({ parameter }) =>
      ['Typ zařízení', 'Grafika', 'Wi-Fi', 'Bluetooth', 'Ethernet', 'Rozměry', 'Hmotnost', 'Napájení'].includes(parameter),
    ).map(({ parameter, value }) => [parameter, value] as [string, string]),
  ],
)

createPdf(
  'msi-cubi-5-specifikace.pdf',
  'Technicke specifikace',
  'Prehled parametru produktu uvedenych na teto webove strance.',
  specifications.map(({ parameter, value }) => [parameter, value]),
)

console.log(`Generated product PDFs in ${outputDirectory}`)
