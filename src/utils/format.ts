export const STORE = {
  name: 'opssyimages',
  location: 'Ikeja, Lagos, Nigeria',
  addressLine: '14 Otigba Street, Computer Village Axis, Ikeja, Lagos',
  pickupHours: 'Mon – Sat: 9:00 AM – 6:30 PM',
  phoneDisplay: '08139496263',
  phoneIntl: '2348139496263',
  telHref: 'tel:+2348139496263',
  email: 'opssyimages@gmail.com',
  mailtoHref: 'mailto:opssyimages@gmail.com',
} as const;

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export function scrollToSection(id: string): void {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
