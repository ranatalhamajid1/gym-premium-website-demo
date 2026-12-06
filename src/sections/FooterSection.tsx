import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { BrandLogo } from '../components/BrandLogo';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const FOOTER_TICKER = [
  'STRENGTH',
  'DISCIPLINE',
  'RECOVERY',
  'TRANSFORMATION',
  'PERFORMANCE',
  'MUSCLE DYNAMIC GYM'
];

export function FooterSection() {
  const directWa = buildWhatsAppUrl(SITE_CONFIG.whatsappPresets.generalEnquiry);

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        {/* Pre-Footer Monumental CTA Banner (Inspired by MP4 00:22–00:23) */}
        <div className="footer-cta-box">
          <div className="footer-cta-box__text">
            <p className="section-kicker">Start Today</p>
            <h2 className="footer-cta-box__headline">
              <span className="text-accent">LET&apos;S BUILD YOUR</span> STRONGER FUTURE.
            </h2>
          </div>

          <WhatsAppButton
            message={SITE_CONFIG.whatsappPresets.joinClub}
            variant="edge"
            size="lg"
          >
            Book a Session
          </WhatsAppButton>
        </div>

        {/* Top Identity & Direct Desk Strip */}
        <div className="footer-identity-bar">
          <a href="#hero" aria-label="MUSCLE DYNAMIC GYM — Return to top">
            <BrandLogo size="md" />
          </a>

          <div className="footer-identity-bar__contacts mono-code">
            <a href={directWa} target="_blank" rel="noopener noreferrer">
              {SITE_CONFIG.contact.whatsappDisplay}
            </a>
            <a href={`mailto:${SITE_CONFIG.contact.email}`}>
              {SITE_CONFIG.contact.email.toUpperCase()}
            </a>
          </div>
        </div>

        {/* Editorial Split Footer (Giant Stacked Nav on Left + Socials & Monochrome Gym Photo Pair on Right — MP4 00:24–00:28) */}
        <div className="footer-editorial">
          <nav className="footer-big-nav" aria-label="Footer navigation">
            <ul>
              <li>
                <a href="#hero">HOME</a>
              </li>
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label.toUpperCase()}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-visual-col">
            <ul className="footer-social-strip" aria-label="Social media channels">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono-code"
                  >
                    {social.label.toUpperCase()}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={directWa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-code footer-social-strip__wa"
                >
                  WHATSAPP
                </a>
              </li>
            </ul>

            <div className="footer-photo-pair">
              <div className="footer-photo-tile">
                <img
                  src={MEDIA_ASSETS.strength.src}
                  width={MEDIA_ASSETS.strength.width}
                  height={MEDIA_ASSETS.strength.height}
                  alt="Olympic barbell strength training at MUSCLE DYNAMIC GYM"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="footer-photo-tile">
                <img
                  src={MEDIA_ASSETS.functional.src}
                  width={MEDIA_ASSETS.functional.width}
                  height={MEDIA_ASSETS.functional.height}
                  alt="Athletic sled turf zone inside MUSCLE DYNAMIC GYM"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Full-Width Bottom Marquee Strip */}
      <div className="footer-marquee" aria-hidden="true">
        <div className="footer-marquee__track">
          {[...FOOTER_TICKER, ...FOOTER_TICKER].map((word, idx) => (
            <span key={`${word}-${idx}`} className="footer-marquee__item">
              <span className="footer-marquee__bar" />
              <span>{word}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copyright">
          © {SITE_CONFIG.brand.copyrightYear}{' '}
          <span translate="no">{SITE_CONFIG.brand.name}</span>. All rights reserved. Editable client demo build.
        </p>

        <a href="#hero" className="footer-top-link">
          <span>Back to top</span>
          <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
