import { SITE_CONFIG } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppButton';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(SITE_CONFIG.whatsappPresets.generalEnquiry);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-wa"
      aria-label="Chat with MUSCLE DYNAMIC GYM on WhatsApp"
    >
      <span className="floating-wa__pulse" aria-hidden="true" />
      <WhatsAppIcon size={21} />
      <span className="floating-wa__label">WhatsApp</span>
    </a>
  );
}
