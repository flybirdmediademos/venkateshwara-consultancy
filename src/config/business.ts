export const SITE_CONFIG = {
  productionDomain: 'https://venkateswaraconsultancy.in', // Configure final client domain before launch
  companyName: 'Venkateswara Consultancy',
  teluguName: 'వెంకటేశ్వర కన్సల్టెన్సీ',
  tagline: 'Loans & Jobs Services',
  teluguTagline: 'లోన్స్ & జాబ్స్ సర్వీసెస్',
  managingDirector: 'B. Ramudu, MBA',
  experienceYears: 5,
  branch: 'Nandyal, Andhra Pradesh',
  teluguBranch: 'నంద్యాల, ఆంధ్రప్రదేశ్',
  primaryPhone: '+91 9959545192',
  primaryPhoneRaw: '+919959545192',
  secondaryPhone: '+91 8125242451',
  secondaryPhoneRaw: '+918125242451',
  whatsappNumber: '919959545192',
  email: 'basireniramu@gmail.com',
  address: {
    line1: 'Room No. 26, 3rd Floor, Subramanyeswara Complex',
    line2: 'Opposite Taluka Police Station, Tekke',
    city: 'Nandyal',
    state: 'Andhra Pradesh',
    country: 'India',
    full: 'Room No. 26, 3rd Floor, Subramanyeswara Complex, Opposite Taluka Police Station, Tekke, Nandyal, Andhra Pradesh, India',
    teluguFull:
      'రూమ్ నెం. 26, 3వ అంతస్తు, సుబ్రహ్మణ్యేశ్వర కాంప్లెక్స్, తాలూకా పోలీస్ స్టేషన్ ఎదురుగా, టెక్కే, నంద్యాల, ఆంధ్రప్రదేశ్',
  },
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent(
      'Subramanyeswara Complex, Opposite Taluka Police Station, Tekke, Nandyal, Andhra Pradesh'
    ),
  bankingInstitutions: [
    {
      name: 'State Bank of India',
      short: 'SBI',
      noteEn: 'Public Sector Bank',
      noteTe: 'ప్రభుత్వ రంగ బ్యాంకు',
    },
    {
      name: 'Union Bank of India',
      short: 'UBI',
      noteEn: 'Public Sector Bank',
      noteTe: 'ప్రభుత్వ రంగ బ్యాంకు',
    },
    {
      name: 'Bank of Baroda',
      short: 'BoB',
      noteEn: 'Public Sector Bank',
      noteTe: 'ప్రభుత్వ రంగ బ్యాంకు',
    },
    {
      name: 'Canara Bank',
      short: 'CNB',
      noteEn: 'Public Sector Bank',
      noteTe: 'ప్రభుత్వ రంగ బ్యాంకు',
    },
    {
      name: 'Other Banks & NBFCs',
      short: 'NBFC',
      noteEn: 'Leading Financial Institutions',
      noteTe: 'ప్రముఖ ఆర్థిక సంస్థలు',
    },
  ],
  referralPercentage: '1%',
  workingHoursEn: 'Mon – Sat: 9:30 AM – 7:00 PM (Subject to confirmation)',
  workingHoursTe: 'సోమ – శని: ఉదయం 9:30 – సాయంత్రం 7:00 (ధృవీకరణకు లోబడి)',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function validateIndianMobile(value: string): boolean {
  const digits = value.replace(/[\s\-+]/g, '');
  const normalized = digits.startsWith('91') && digits.length === 12 ? digits.slice(2) : digits;
  return /^[6-9]\d{9}$/.test(normalized);
}

export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatINRCompact(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(amount % 10000000 === 0 ? 0 : 2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(amount % 100000 === 0 ? 0 : 1)} L`;
  }
  return formatINR(amount);
}

export function formatIndianNumberInput(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('en-IN').format(Number(digits));
}
