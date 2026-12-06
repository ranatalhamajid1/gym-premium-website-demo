import { SITE_CONFIG } from '../config/site';

/**
 * Builds an official WhatsApp click-to-chat URL using the central gym number
 * stored in src/config/site.ts: https://wa.me/92XXXXXXXXXX?text=...
 *
 * When the gym's number is still set to the editable placeholder '92XXXXXXXXXX',
 * the link preserves the official wa.me format so the demo remains clearly
 * inspectable and immediately works once the real digits are entered.
 */
export function buildWhatsAppUrl(message: string): string {
  const rawNumber = SITE_CONFIG.contact.whatsappNumber.trim();
  const sanitized = rawNumber.replace(/[^0-9X]/gi, '') || '92XXXXXXXXXX';
  const encodedText = encodeURIComponent(message.trim());
  return `https://wa.me/${sanitized}?text=${encodedText}`;
}
