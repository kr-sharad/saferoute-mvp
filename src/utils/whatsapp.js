/** Build Google Maps link for coordinates */
export function mapsLink(lat, lng) {
  if (lat != null && lng != null) {
    return `https://www.google.com/maps?q=${lat},${lng}`;
  }
  return null;
}

/** Format phone for wa.me (digits only, with country code) */
export function formatPhoneForWhatsApp(phone) {
  const digits = String(phone).replace(/\D/g, '');
  if (!digits) return null;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

/**
 * Open WhatsApp with SOS message to primary contact or first contact.
 * Falls back to generic share without location if needed.
 */
export function triggerWhatsAppSOS({
  userName,
  lat,
  lng,
  contacts = [],
  customMessage,
}) {
  const time = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const locationLine =
    lat != null && lng != null
      ? `Location: ${mapsLink(lat, lng)}`
      : 'Location: unavailable — please call me immediately.';

  const body =
    customMessage ||
    `🚨 SOS ALERT from SafeRoute\n\n` +
      `Name: ${userName || 'SafeRoute user'}\n` +
      `Time: ${time}\n` +
      `${locationLine}\n\n` +
      `I need help. This is an automated emergency alert.`;

  const encoded = encodeURIComponent(body);
  const primary = contacts.find((c) => c.isPrimary) || contacts[0];
  const phone = primary ? formatPhoneForWhatsApp(primary.phone) : null;

  const url = phone
    ? `https://wa.me/${phone}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;

  window.open(url, '_blank', 'noopener,noreferrer');
}

/** Vibrate pattern if supported */
export function vibrateSOS() {
  if (navigator.vibrate) {
    navigator.vibrate([200, 100, 200, 100, 400]);
  }
}
