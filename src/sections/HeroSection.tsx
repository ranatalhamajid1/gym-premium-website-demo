import { ArrowDownRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { Hero3DCanvas } from '../components/Hero3DCanvas';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useTilt3D } from '../hooks/useTilt3D';

const MARQUEE_ITEMS = [
  'STRENGTH & CONDITIONING',
  'BODYBUILDING IRON',
  'PERSONAL COACHING',
  'FUNCTIONAL TURF',
  'HIIT PERFORMANCE',
  'REAL TRANSFORMATION',
  'MUSCLE DYNAMIC GYM'
];

export function HeroSection() {
  const athleteTiltRef = useTilt3D<HTMLDivElement>({ maxTiltDeg: 4, perspectivePx: 1400, scale: 1.01 });

  return (
    <section id="hero" className="hero" aria-label="MUSCLE DYNAMIC GYM introduction">
      {/* Subtle architectural blueprint grid & volumetric backdrop */}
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
        <div className="hero__grid-lines" />
        <div className="hero__vignette" />
        <div className="hero__grain" />
      </div>

      {/* Real-time 3D forged-steel kinetic rings & volumetric orange rim lighting */}
      <Hero3DCanvas />

      {/* Left vertical editorial social spine (inspired by flagship athletic studio grids) */}
      <aside className="hero__social-rail" aria-label="Social channels">
        {SITE_CONFIG.socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link mono-code"
            aria-label={`${SITE_CONFIG.brand.name} on ${social.label}`}
          >
            {social.label.slice(0, 2).toUpperCase()}
          </a>
        ))}
      </aside>

      <div className="container hero__content">
        <div className="hero__grid">
          {/* Left Column: Monumental Split-Color Display Typography + Dual CTAs */}
          <div className="hero__primary">
            <div className="hero__masthead">
              <span className="hero__masthead-dot" aria-hidden="true" />
              <span className="hero__masthead-brand" translate="no">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="hero__masthead-sep" aria-hidden="true">·</span>
              <span className="hero__masthead-role">TRAIN WITH PURPOSE</span>
            </div>

            <h1 className="hero__headline">
              <span className="hero__headline-line hero__headline-line--accent">
                STRONGER
              </span>
              <span className="hero__headline-line hero__headline-line--solid">
                EVERYDAY.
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

              <a href="#programs" className="btn btn--edge btn--lg">
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
            </div>

            {/* Compact discipline chips */}
            <ul className="hero__discipline-tags" aria-label="Core club disciplines">
              {SITE_CONFIG.hero.pillars.map((pillar) => (
                <li key={pillar}>{pillar}</li>
              ))}
            </ul>
          </div>

          {/* Right Column: Dramatic Sculptural Athlete Visual emerging from obsidian shadow */}
          <div className="hero__athlete-stage">
            <div ref={athleteTiltRef} className="hero__athlete-frame">
              <div className="hero__athlete-glow" aria-hidden="true" />
              <img
                src={MEDIA_ASSETS.coach2.src}
                width={MEDIA_ASSETS.coach2.width}
                height={MEDIA_ASSETS.coach2.height}
                alt="Sculpted strength athlete lifting heavy iron dumbbells in dramatic chiaroscuro light at MUSCLE DYNAMIC GYM"
                fetchPriority="high"
                decoding="async"
                className="hero__athlete-img"
              />
              <div className="hero__athlete-fade" aria-hidden="true" />

              {/* Floating minimalist architectural telemetry badge */}
              <div className="hero__athlete-tag">
                <span className="status-dot" aria-hidden="true" />
                <span className="mono-code">IRON · HYPERTROPHY · COACHING</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Full-Width Architectural Marquee Strip */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee__track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="hero-marquee__item">
              <span className="hero-marquee__diamond" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
