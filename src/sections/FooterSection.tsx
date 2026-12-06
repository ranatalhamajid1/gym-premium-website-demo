import { ArrowUp, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from '../components/BrandLogo';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function FooterSection() {
  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="#hero" aria-label="MUSCLE DYNAMIC GYM — Return to top">
              <BrandLogo size="md" />
            </a>
            <p className="footer-brand-copy">{SITE_CONFIG.brand.description}</p>
            <WhatsAppButton
              message={SITE_CONFIG.whatsappPresets.joinClub}
              variant="primary"
              size="md"
            >
              Join via WhatsApp
            </WhatsAppButton>
          </div>

          <div className="footer-links-col">
            <h2 className="footer-col-title">Navigation</h2>
            <ul className="footer-list">
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h2 className="footer-col-title">Programs</h2>
            <ul className="footer-list">
              {SITE_CONFIG.programs.map((program) => (
                <li key={program.id}>
                  <a href="#programs" className="footer-link">
                    {program.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h2 className="footer-col-title">Connect</h2>
            <ul className="footer-list">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link footer-link--external"
                  >
                    <span>
                      {social.label} · {social.handle}
                    </span>
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="footer-hours-mini">
              <span className="mono-code">MON – FRI</span>
              <span>{SITE_CONFIG.contact.hours[0].time}</span>
            </div>
          </div>
        </div>

        {/* Monumental architectural wordmark band */}
        <div className="footer-wordmark-band" aria-hidden="true">
          <span className="footer-monument" translate="no">
            {SITE_CONFIG.brand.name}
          </span>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {SITE_CONFIG.brand.copyrightYear}{' '}
            <span translate="no">{SITE_CONFIG.brand.name}</span>. All rights reserved. Concept demo prepared with editable client configuration.
          </p>

          <a href="#hero" className="footer-top-link">
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
