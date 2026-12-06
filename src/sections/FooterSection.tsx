import { ArrowUp, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from '../components/BrandLogo';
import { WhatsAppButton } from '../components/WhatsAppButton';

const FOOTER_NAV = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Programs', href: '#programs' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Membership', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Schedule', href: '#schedule' },
  { label: 'Contact', href: '#contact' }
] as const;

export function FooterSection() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-shell">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#hero" aria-label="MUSCLE DYNAMIC GYM — Return to top">
                <BrandLogo size="md" />
              </a>
              <p className="footer-brand__copy">
                Train stronger, move better, and build lasting physical discipline at{' '}
                <span translate="no">{SITE_CONFIG.brand.name}</span>.
              </p>
              <WhatsAppButton
                message={SITE_CONFIG.whatsappPresets.joinClub}
                variant="primary"
                size="sm"
              >
                Join via WhatsApp
              </WhatsAppButton>
            </div>

            <div className="footer-col">
              <h2 className="footer-col__title mono-code">Explore</h2>
              <ul className="footer-links">
                {FOOTER_NAV.slice(0, 5).map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h2 className="footer-col__title mono-code">Club</h2>
              <ul className="footer-links">
                {FOOTER_NAV.slice(5).map((item) => (
                  <li key={item.href}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h2 className="footer-col__title mono-code">Connect</h2>
              <ul className="footer-links">
                {SITE_CONFIG.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer-social-link"
                    >
                      <span>{social.label}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="footer-hours mono-code">
                MON–FRI · {SITE_CONFIG.contact.hours[0].time}
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-copy">
              © {SITE_CONFIG.brand.copyrightYear}{' '}
              <span translate="no">{SITE_CONFIG.brand.name}</span>. All rights reserved. Editable client demo build.
            </p>
            <a href="#hero" className="footer-top-btn">
              <span>Back to top</span>
              <ArrowUp size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
