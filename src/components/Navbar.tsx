import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandLogo } from './BrandLogo';
import { WhatsAppButton } from './WhatsAppButton';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Coaches', href: '#coaches' },
  { label: 'Membership', href: '#membership' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Schedule', href: '#schedule' }
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const ids = NAV_LINKS.map((item) => item.href.replace('#', ''));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`pill-header-wrap ${scrolled ? 'is-scrolled' : ''}`}>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>

        <div className="container">
          <div className={`pill-nav ${scrolled ? 'pill-nav--scrolled' : ''} ${menuOpen ? 'pill-nav--open' : ''}`.trim()}>
            <a
              href="#hero"
              className="pill-nav__brand"
              aria-label="MUSCLE DYNAMIC GYM — Back to top"
              onClick={() => setMenuOpen(false)}
            >
              <BrandLogo size="sm" />
            </a>

            <nav className="pill-nav__links" aria-label="Primary navigation">
              <ul>
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className={`pill-nav__link ${activeId === item.href ? 'is-active' : ''}`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="pill-nav__actions">
              <WhatsAppButton
                message={SITE_CONFIG.whatsappPresets.joinClub}
                variant="primary"
                size="sm"
                className="pill-nav__cta"
              >
                Join the Gym
              </WhatsAppButton>

              <button
                type="button"
                className="mobile-menu-toggle"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Solid Full-Viewport Mobile Navigation Sheet */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <nav className="mobile-drawer__nav" aria-label="Mobile navigation">
          <ul className="mobile-drawer__list">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  tabIndex={menuOpen ? 0 : -1}
                  className={`mobile-drawer__link ${activeId === item.href ? 'is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                tabIndex={menuOpen ? 0 : -1}
                className="mobile-drawer__link"
                onClick={() => setMenuOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>

          <div className="mobile-drawer__footer">
            <p className="mobile-drawer__tagline">
              Train stronger, move better, and build your legacy at MUSCLE DYNAMIC GYM.
            </p>
            <WhatsAppButton
              message={SITE_CONFIG.whatsappPresets.joinClub}
              variant="primary"
              size="lg"
              className="mobile-drawer__cta"
            >
              Join via WhatsApp
            </WhatsAppButton>
          </div>
        </nav>
      </div>
    </>
  );
}
