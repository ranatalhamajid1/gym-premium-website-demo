import { ArrowDownRight, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { Hero3DCanvas } from '../components/Hero3DCanvas';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useTilt3D } from '../hooks/useTilt3D';

export function HeroSection() {
  const frameTiltRef = useTilt3D<HTMLDivElement>({ maxTiltDeg: 5, perspectivePx: 1200, scale: 1.01 });

  return (
    <section id="hero" className="hero" aria-label="MUSCLE DYNAMIC GYM introduction">
      {/* Architectural photographic backdrop */}
      <div className="hero__backdrop" aria-hidden="true">
        <img
          src={MEDIA_ASSETS.hero.src}
          width={MEDIA_ASSETS.hero.width}
          height={MEDIA_ASSETS.hero.height}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="hero__bg-img"
        />
        <div className="hero__vignette" />
        <div className="hero__grain" />
      </div>

      {/* Real-time 3D forged-steel kinetic plate sculpture & lighting field */}
      <Hero3DCanvas />

      <div className="container hero__content">
        <div className="hero__grid">
          {/* Editorial typography & conversion column */}
          <div className="hero__primary">
            <div className="hero__masthead">
              <span className="hero__masthead-bar" aria-hidden="true" />
              <span className="hero__masthead-brand" translate="no">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="hero__masthead-divider" aria-hidden="true">/</span>
              <span className="hero__masthead-role">{SITE_CONFIG.brand.eyebrow}</span>
            </div>

            <h1 className="hero__headline">
              <span className="hero__headline-line hero__headline-line--solid">
                {SITE_CONFIG.hero.headlineLines[0]}
              </span>
              <span className="hero__headline-line hero__headline-line--metallic">
                {SITE_CONFIG.hero.headlineLines[1]}
              </span>
            </h1>

            <p className="hero__subheadline">{SITE_CONFIG.hero.subheadline}</p>

            <div className="hero__actions">
              <WhatsAppButton
                message={SITE_CONFIG.whatsappPresets.joinClub}
                variant="primary"
                size="lg"
              >
                {SITE_CONFIG.hero.primaryCta}
              </WhatsAppButton>

              <a href="#programs" className="btn btn--steel btn--lg">
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 3D foreground architectural visual composition */}
          <div className="hero__stage-wrap">
            <div ref={frameTiltRef} className="hero__3d-card">
              <div className="hero__3d-card-bezel" aria-hidden="true" />
              <div className="hero__3d-card-media">
                <img
                  src={MEDIA_ASSETS.strength.src}
                  width={MEDIA_ASSETS.strength.width}
                  height={MEDIA_ASSETS.strength.height}
                  alt="Heavy knurled Olympic barbell prepared with calibrated iron plates at MUSCLE DYNAMIC GYM"
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="hero__3d-card-glint" aria-hidden="true" />
              </div>

              <div className="hero__3d-card-plate">
                <div className="hero__3d-card-meta">
                  <span className="mono-code">IRON FLOOR · 01</span>
                  <span className="hero__3d-status">
                    <span className="status-dot" aria-hidden="true" />
                    ACCEPTING NEW MEMBERS
                  </span>
                </div>
                <p className="hero__3d-card-caption">
                  Strength, discipline, transformation, and performance engineered for serious training.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Architectural discipline index rail */}
        <div className="hero__footer-rail">
          <ul className="hero__pillars" aria-label="Core training disciplines">
            {SITE_CONFIG.hero.pillars.map((pillar) => (
              <li key={pillar} className="hero__pillar">
                <span className="hero__pillar-tick" aria-hidden="true" />
                <span>{pillar}</span>
              </li>
            ))}
          </ul>

          <a href="#programs" className="hero__scroll-cue" aria-label="Scroll to Training Programs">
            <span className="mono-code">SCROLL</span>
            <ChevronDown size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
