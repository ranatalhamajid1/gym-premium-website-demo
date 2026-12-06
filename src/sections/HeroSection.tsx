import { useEffect, useState } from 'react';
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

/**
 * Equal-width power words (6–7 chars) so the 60 FPS vertical slot animation
 * never causes horizontal layout shift or wraps the 2-line hero headline.
 */
const LEGACY_WORDS = ['LEGACY.', 'POWER.', 'PRIME.', 'FUTURE.'] as const;

export function HeroSection() {
  const [wordIndex, setWordIndex] = useState(0);
  const athleteTiltRef = useTilt3D<HTMLDivElement>({
    maxTiltDeg: 5,
    perspectivePx: 1400,
    scale: 1.015
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % LEGACY_WORDS.length);
    }, 2800);

    return () => window.clearInterval(timer);
  }, []);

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
            {/* LEFT COLUMN: Choreographed 60fps Headline, Supporting Copy, Pill CTAs & Category Pills */}
            <div className="hero-copy">
              <div className="hero-kicker-pill hero-enter hero-enter--1">
                <span className="hero-kicker-pill__dot" aria-hidden="true" />
                <span translate="no">{SITE_CONFIG.brand.name}</span>
              </div>

              <h1
                className="hero-headline"
                aria-label="PUSH YOUR LIMITS. BUILD YOUR LEGACY."
              >
                <span className="headline-mask">
                  <span className="hero-headline__line hero-headline__line--1">
                    PUSH YOUR LIMITS.
                  </span>
                </span>

                <span className="headline-mask">
                  <span className="hero-headline__line hero-headline__line--2">
                    <span className="hero-headline__prefix">BUILD YOUR&nbsp;</span>
                    <span className="kinetic-word-slot" aria-hidden="true">
                      {LEGACY_WORDS.map((word, idx) => {
                        const stateClass =
                          idx === wordIndex
                            ? 'is-active'
                            : idx === (wordIndex - 1 + LEGACY_WORDS.length) % LEGACY_WORDS.length
                              ? 'is-exiting'
                              : 'is-waiting';
                        return (
                          <span
                            key={word}
                            className={`kinetic-word ${stateClass}`}
                          >
                            {word}
                          </span>
                        );
                      })}
                      <span className="kinetic-word__beam" />
                    </span>
                    <span className="sr-only">LEGACY.</span>
                  </span>
                </span>
              </h1>

              <p className="hero-description hero-enter hero-enter--2">
                Train stronger, move better, and become the best version of yourself at{' '}
                <span translate="no">Muscle Dynamic Gym</span>.
              </p>

              <div className="hero-cta-row hero-enter hero-enter--3">
                <WhatsAppButton
                  message={SITE_CONFIG.whatsappPresets.joinClub}
                  variant="primary"
                  size="lg"
                  className="hero-cta-primary"
                >
                  <span>JOIN THE GYM</span>
                  <ChevronsRight size={18} className="cta-chevrons" aria-hidden="true" />
                </WhatsAppButton>

                <a href="#programs" className="hero-secondary-cta">
                  <span className="hero-secondary-cta__orb" aria-hidden="true">
                    <ArrowUpRight size={17} className="cta-orb-arrow" />
                  </span>
                  <span>EXPLORE PROGRAMS</span>
                </a>
              </div>

              {/* Translucent Rounded Category Pills */}
              <div className="hero-category-pills hero-enter hero-enter--4" aria-label="Core training categories">
                {HERO_CATEGORY_PILLS.map((pill) => (
                  <a key={pill.label} href={pill.href} className="hero-pill-chip">
                    {pill.label}
                  </a>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Seamless Large Athletic Subject with Warm Orange Breathing Aura & 3D Tilt */}
            <div className="hero-subject-col">
              <div ref={athleteTiltRef} className="hero-subject-stage hero-enter hero-enter--subject">
                <div className="hero-subject-halo" aria-hidden="true" />
                <div className="hero-subject-float">
                  <img
                    src={MEDIA_ASSETS.heroAthlete.src}
                    width={MEDIA_ASSETS.heroAthlete.width}
                    height={MEDIA_ASSETS.heroAthlete.height}
                    alt="Athletic lifter training with heavy iron dumbbells in warm burnt-orange studio lighting at MUSCLE DYNAMIC GYM"
                    loading="eager"
                    fetchPriority="high"
                    className="hero-subject-img"
                  />
                </div>
                <div className="hero-subject-vignette" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        {/* FitGuide-Inspired Rounded Pill Editorial Strip directly beneath Hero */}
        <div className="hero-editorial-strip hero-enter hero-enter--5" aria-label="Club pillars">
          <span className="strip-pill">{RIBBON_PILLS[0]}</span>
          <span className="strip-pill">{RIBBON_PILLS[1]}</span>
          <span className="strip-pill strip-pill--badge" aria-hidden="true">
            <Sparkles size={18} className="strip-sparkle" />
          </span>
          <span className="strip-pill">{RIBBON_PILLS[2]}</span>
          <span className="strip-pill">{RIBBON_PILLS[3]}</span>
        </div>
      </div>
    </section>
  );
}
