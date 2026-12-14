import { siteConfig } from '../config/siteConfig';

/**
 * Formats a numeric IDR amount as "Rp 25.000".
 */
export function formatIDR(amount) {
  const safe = Number.isFinite(Number(amount)) ? Math.round(Number(amount)) : 0;
  return `Rp ${safe.toLocaleString('id-ID')}`;
}

/**
 * Builds a pre-filled WhatsApp checkout URL in polite, structured Bahasa Indonesia.
 */
export function buildOrderWhatsAppUrl({
  items,
  customerName,
  orderType,
  notes,
  subtotal,
  discount,
  promoCode,
  total,
}) {
  const itemLines = items
    .map(
      (item, index) =>
        `${index + 1}. ${item.name} x${item.qty} — ${formatIDR(item.price * item.qty)}`
    )
    .join('\n');

  const lines = [
    'Halo *Rumah Santai Mama*, saya ingin memesan:',
    '',
    `*Nama Pemesan:* ${customerName.trim()}`,
    `*Tipe Pesanan:* ${orderType}`,
    '',
    '*Daftar Pesanan:*',
    itemLines,
    '',
    `Subtotal: ${formatIDR(subtotal)}`,
  ];

  if (promoCode && discount > 0) {
    lines.push(`Promo (${promoCode}): -${formatIDR(discount)}`);
  }

  lines.push(`*Total Pembayaran: ${formatIDR(total)}*`);

  if (notes && notes.trim()) {
    lines.push('', `*Catatan:* ${notes.trim()}`);
  }

  lines.push('', 'Terima kasih! Mohon konfirmasi pesanannya.');

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

/**
 * Builds a pre-filled WhatsApp table reservation URL in polite Bahasa Indonesia.
 */
export function buildReservationWhatsAppUrl({
  fullName,
  phone,
  date,
  timeSlot,
  guests,
  specialRequests,
}) {
  const lines = [
    'Halo *Rumah Santai Mama*, saya ingin melakukan reservasi meja:',
    '',
    `*Nama Lengkap:* ${fullName.trim()}`,
    `*No. HP / WhatsApp:* ${phone.trim()}`,
    `*Tanggal:* ${date}`,
    `*Waktu:* ${timeSlot} WIB`,
    `*Jumlah Tamu:* ${guests} orang`,
  ];

  if (specialRequests && specialRequests.trim()) {
    lines.push(`*Permintaan Khusus:* ${specialRequests.trim()}`);
  }

  lines.push('', 'Mohon konfirmasi ketersediaan mejanya. Terima kasih!');

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

/**
 * Returns today's date string in YYYY-MM-DD (local timezone).
 */
export function getLocalTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Checks whether a YYYY-MM-DD string falls on Saturday or Sunday.
 */
export function isWeekendDate(dateStr) {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return false;
  const day = new Date(y, m - 1, d).getDay();
  return day === 0 || day === 6;
}
