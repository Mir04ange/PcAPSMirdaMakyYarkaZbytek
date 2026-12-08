export type Specification = {
  parameter: string
  value: string
}

export type CardItem = {
  title: string
  description: string
}

export type PortItem = {
  name: string
  description: string
}

export const product = {
  name: 'MSI Cubi 5 1M-496EU',
  heroTitle: 'Výkon v kompaktním provedení',
  heroSubtitle:
    'MSI Cubi 5 1M-496EU je kompaktní Mini PC pro kancelář, domácí pracovní prostředí a profesionální použití.',
}

export const heroHighlights = [
  'Intel Core 5 120U',
  '16 GB DDR5',
  '512 GB NVMe SSD',
  'Windows 11 Pro',
]

export const specifications: Specification[] = [
  { parameter: 'Výrobce', value: 'MSI' },
  { parameter: 'Model', value: 'Cubi 5 1M-496EU' },
  { parameter: 'Typ zařízení', value: 'Mini PC' },
  { parameter: 'Procesor', value: 'Intel Core 5 120U' },
  { parameter: 'Počet jader', value: '10' },
  { parameter: 'Počet vláken', value: '12' },
  { parameter: 'Maximální frekvence', value: 'až 5 GHz' },
  { parameter: 'Operační paměť', value: '16 GB DDR5-SDRAM' },
  { parameter: 'Frekvence paměti', value: 'až 5 600 MHz' },
  { parameter: 'Úložiště', value: '512 GB NVMe SSD' },
  { parameter: 'Rozhraní disku', value: 'PCI Express 4.0' },
  { parameter: 'Grafika', value: 'Intel Graphics' },
  { parameter: 'Operační systém', value: 'Windows 11 Pro' },
  { parameter: 'Wi-Fi', value: 'Wi-Fi 6E' },
  { parameter: 'Bluetooth', value: '5.3' },
  { parameter: 'Ethernet', value: '1 Gb/s a 2,5 Gb/s' },
  { parameter: 'Rozměry', value: '53,7 × 124 × 124 mm' },
  { parameter: 'Hmotnost', value: 'přibližně 0,59 kg' },
  { parameter: 'Napájení', value: 'externí 65W adaptér' },
  { parameter: 'Bezpečnost', value: 'fTPM 2.0, Kensington Lock' },
  { parameter: 'Záruka', value: '36 měsíců' },
]

export const benefits: CardItem[] = [
  {
    title: 'Kompaktní rozměry',
    description: 'Malý formát umožňuje umístit počítač i na pracovní stůl, za monitor nebo do omezeného prostoru.',
  },
  {
    title: 'Nízká hmotnost',
    description: 'Hmotnost přibližně 0,59 kg usnadňuje přemístění zařízení mezi pracovišti.',
  },
  {
    title: 'Rychlé NVMe SSD',
    description: 'Disk 512 GB umožňuje rychlé načítání systému, aplikací i běžných pracovních souborů.',
  },
  {
    title: '16 GB DDR5 paměti',
    description: 'Moderní operační paměť pomáhá při práci s více aplikacemi současně.',
  },
  {
    title: 'Moderní konektivita',
    description: 'Wi-Fi 6E a Bluetooth 5.3 poskytují aktuální možnosti bezdrátového připojení.',
  },
  {
    title: 'Dva síťové porty',
    description: 'K dispozici jsou porty 1 Gb/s a 2,5 Gb/s pro kabelové síťové připojení.',
  },
  {
    title: 'Windows 11 Pro',
    description: 'Operační systém připravený pro kancelářské a firemní pracovní prostředí.',
  },
  {
    title: 'Bezpečnostní čip fTPM 2.0',
    description: 'Firmware TPM podporuje šifrování a správu bezpečnostních funkcí Windows.',
  },
  {
    title: 'Kensington Lock',
    description: 'Mechanické zabezpečení pomáhá chránit zařízení před neplánovaným odstraněním.',
  },
  {
    title: 'Podpora více monitorů',
    description: 'Kombinace HDMI a DisplayPort umožňuje připojení a správu dvou obrazovek.',
  },
]

export const usageItems = [
  'Kancelářské aplikace',
  'Práci z domova',
  'Videokonference',
  'Firemní pracovní stanice',
  'Recepce a informační místa',
  'Pokladní nebo obslužné systémy',
  'Digitální signage',
  'Pracovní stoly s omezeným prostorem',
]

export const ports: PortItem[] = [
  { name: '1× USB-C / Thunderbolt 4', description: 'Pro rychlé periférie, dokovací stanice a kompatibilní externí zařízení.' },
  { name: '4× USB 3.2 Gen 2 Type-A', description: 'Čtyři porty pro disky, klávesnici, myš a další běžné periférie.' },
  { name: '1× HDMI 2.1', description: 'Digitální výstup pro připojení monitoru nebo displeje.' },
  { name: '1× DisplayPort 1.4', description: 'Druhý obrazový výstup pro rozšíření pracovního prostoru.' },
  { name: '2× RJ-45 LAN', description: 'Ethernetové připojení o rychlosti 1 Gb/s a 2,5 Gb/s.' },
  { name: '1× kombinovaný 3,5mm audio konektor', description: 'Připojení sluchátek nebo headsetu s mikrofonem.' },
  { name: '1× napájecí konektor', description: 'Napojení na externí 65W adaptér dodávaný k Mini PC.' },
]
