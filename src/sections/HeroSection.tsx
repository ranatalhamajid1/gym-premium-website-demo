import { ArrowUpRight, ChevronsRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { Hero3DCanvas } from '../components/Hero3DCanvas';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useTilt3D } from '../hooks/useTilt3D';

const HERO_CATEGORY_PILLS = [
  { label: 'Personal Training', href: '#programs' },
  { label: 'Strength & Conditioning', href: '#programs' },
  { label: 'Bodybuilding', href: '#programs' },
  { label: 'Functional Workouts', href: '#programs' },
  { label: 'HIIT & Performance', href: '#programs' },
  { label: 'Weight Loss', href: '#programs' }
] as const;

const RIBBON_PILLS = [
  'Strength Floor',
  'Bodybuilding Iron',
  '1-on-1 Coaching',
  'Conditioning Turf'
] as const;

export function HeroSection() {
  const athleteTiltRef = useTilt3D<HTMLDivElement>({
    maxTiltDeg: 5,
    perspectivePx: 1400,
    scale: 1.015
  });

  return (
    <section id="hero" className="hero-outer" aria-label="MUSCLE DYNAMIC GYM campaign hero">
      {/* Main Rounded Campaign Canvas (Warm Espresso-Brown to Charcoal + Animated Orange Glow) */}
      <div className="container">
        <div className="hero-canvas">
          <div className="hero-canvas__bg" aria-hidden="true">
            <div className="hero-canvas__gradient" />
            <div className="hero-canvas__grain" />
          </div>

          {/* Animated warm burnt-orange studio lighting & subtle 3D embers */}
          <Hero3DCanvas />

          <div className="hero-grid">
            {/* LEFT COLUMN: Campaign Headline, Supporting Copy, Pill CTAs & Category Pills */}
            <div className="hero-copy">
              <div className="hero-kicker-pill">
                <span className="hero-kicker-pill__dot" aria-hidden="true" />
                <span translate="no">{SITE_CONFIG.brand.name}</span>
              </div>

              <h1 className="hero-headline">
                <span className="hero-headline__line">PUSH YOUR LIMITS.</span>
                <span className="hero-headline__line hero-headline__line--warm">
                  BUILD YOUR LEGACY.
                </span>
              </h1>

              <p className="hero-description">
                Train stronger, move better, and become the best version of yourself at{' '}
                <span translate="no">Muscle Dynamic Gym</span>.
              </p>

              <div className="hero-cta-row">
                <WhatsAppButton
                  message={SITE_CONFIG.whatsappPresets.joinClub}
                  variant="primary"
                  size="lg"
                  className="hero-cta-primary"
                >
                  <span>JOIN THE GYM</span>
                  <ChevronsRight size={18} aria-hidden="true" />
                </WhatsAppButton>

                <a href="#programs" className="hero-secondary-cta">
                  <span className="hero-secondary-cta__orb" aria-hidden="true">
                    <ArrowUpRight size={17} />
                  </span>
                  <span>EXPLORE PROGRAMS</span>
                </a>
              </div>

              {/* Translucent Rounded Category Pills (Inspired directly by Primary Reference) */}
              <div className="hero-category-pills" aria-label="Core training categories">
                {HERO_CATEGORY_PILLS.map((pill) => (
                  <a key={pill.label} href={pill.href} className="hero-pill-chip">
                    {pill.label}
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Seamless Large Athletic Subject with Warm Orange Aura & 3D Tilt */}
            <div className="hero-subject-col">
              <div ref={athleteTiltRef} className="hero-subject-stage">
                <div className="hero-subject-halo" aria-hidden="true" />
                <img
                  src={MEDIA_ASSETS.heroAthlete.src}
                  width={MEDIA_ASSETS.heroAthlete.width}
                  height={MEDIA_ASSETS.heroAthlete.height}
                  alt="Athletic lifter training with heavy iron dumbbells in warm burnt-orange studio lighting at MUSCLE DYNAMIC GYM"
                  loading="eager"
                  fetchPriority="high"
                  className="hero-subject-img"
                />
                <div className="hero-subject-vignette" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* FitGuide-Inspired Rounded Pill Editorial Strip directly beneath Hero */}
        <div className="hero-editorial-strip" aria-label="Club pillars">
          <span className="strip-pill">{RIBBON_PILLS[0]}</span>
          <span className="strip-pill">{RIBBON_PILLS[1]}</span>
          <span className="strip-pill strip-pill--badge" aria-hidden="true">
            <Sparkles size={18} />
          </span>
          <span className="strip-pill">{RIBBON_PILLS[2]}</span>
          <span className="strip-pill">{RIBBON_PILLS[3]}</span>
        </div>
      </div>
    </section>
  );
}
