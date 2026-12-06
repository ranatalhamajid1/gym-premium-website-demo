import { Dumbbell, Flame, ShieldCheck, Target } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

const CLUB_STANDARDS = [
  {
    icon: Dumbbell,
    code: '01',
    title: 'Calibrated Iron Floor',
    detail: 'Heavy power racks, knurled Olympic barbells, and dedicated free-weight lanes with clean spacing.'
  },
  {
    icon: Target,
    code: '02',
    title: 'Hypertrophy Mechanics',
    detail: 'Plate-loaded strength stations and full-range dumbbell runs engineered for focused progression.'
  },
  {
    icon: Flame,
    code: '03',
    title: 'Athletic Conditioning',
    detail: 'Dedicated turf track, prowler sleds, kettlebells, and air ergometers built for high-output blocks.'
  },
  {
    icon: ShieldCheck,
    code: '04',
    title: 'Accountable Coaching',
    detail: 'Structured 1-on-1 personal training and hands-on floor guidance tailored around your real goals.'
  }
] as const;

export function AboutSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="about"
      ref={ref}
      className={`section about-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-top-grid">
          {/* Editorial story left */}
          <div className="about-story">
            <p className="editorial-label">About Muscle Dynamic Gym</p>
            <h2 id="about-heading" className="section-heading">
              YOUR <span className="text-accent">STRENGTH</span> JOURNEY STARTS HERE.
            </h2>
            <p className="section-sub">
              At <span translate="no">{SITE_CONFIG.brand.name}</span>, fitness is built on disciplined habits, serious equipment, and purposeful training—never overcrowded gimmicks. Every zone is structured to help beginners build confidence and experienced lifters push past plateaus.
            </p>
            <div className="about-story__actions">
              <WhatsAppButton
                message={SITE_CONFIG.whatsappPresets.facilityTour}
                variant="primary"
                size="md"
              >
                Book a Facility Walkthrough
              </WhatsAppButton>
              <a href="#experience" className="btn btn--outline btn--md">
                Explore the Space
              </a>
            </div>
          </div>

          {/* FitGuide-inspired Bold Rounded Burnt-Orange Brand Panel */}
          <div className="about-orange-panel">
            <div className="about-orange-panel__top">
              <span className="about-orange-panel__pill mono-code">THE CLUB STANDARD</span>
              <span className="about-orange-panel__beacon" aria-hidden="true" />
            </div>
            <h3 className="about-orange-panel__title">
              BUILT FOR DISCIPLINE. DESIGNED FOR REAL RESULTS.
            </h3>
            <p className="about-orange-panel__copy">
              Warm focused lighting, commercial-grade iron, clear floor zoning, and direct WhatsApp coaching support—crafted for athletes and everyday lifters alike.
            </p>
            <div className="about-orange-panel__tags">
              <span>Strength</span>
              <span>Bodybuilding</span>
              <span>Transformation</span>
              <span>Performance</span>
            </div>
          </div>
        </div>

        {/* Four Honest Architectural Club Pillars (No Fabricated Stats) */}
        <div className="about-pillars">
          {CLUB_STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.code} className="pillar-pill-card">
                <div className="pillar-pill-card__head">
                  <span className="pillar-pill-card__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <span className="mono-code pillar-pill-card__code">{item.code}</span>
                </div>
                <h3 className="pillar-pill-card__title">{item.title}</h3>
                <p className="pillar-pill-card__detail">{item.detail}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
