import { useState } from 'react';
import { Clock, Flame } from 'lucide-react';
import { SITE_CONFIG, type TrainingProgram } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

function getIntensityDots(intensity: TrainingProgram['intensity']): number {
  switch (intensity) {
    case 'Peak Intensity':
      return 3;
    case 'High Output':
    case 'Tailored 1-on-1':
      return 2;
    default:
      return 1;
  }
}

export function ProgramsSection() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'STRENGTH' | 'COACHING' | 'CONDITIONING'>('ALL');
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.06);

  const visiblePrograms = SITE_CONFIG.programs.filter((program) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'STRENGTH') {
      return program.id === 'strength-conditioning' || program.id === 'bodybuilding';
    }
    if (activeFilter === 'COACHING') {
      return program.id === 'personal-training' || program.id === 'weight-loss-transformation';
    }
    return program.id === 'functional-fitness' || program.id === 'hiit-performance';
  });

  return (
    <section
      id="programs"
      ref={sectionRef}
      className={`section programs ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="programs-heading"
    >
      <div className="container">
        {/* Header Bar with Filter Controls (inspired by crisp editorial service grid) */}
        <div className="programs-head">
          <div>
            <p className="section-kicker">Core Services</p>
            <h2 id="programs-heading" className="section-title">
              <span className="text-accent">EVERYTHING YOU NEED</span> TO GET STRONGER.
            </h2>
          </div>

          <div className="programs-head__right">
            <div className="programs-filter-group" role="group" aria-label="Filter training programs">
              {(['ALL', 'STRENGTH', 'COACHING', 'CONDITIONING'] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={activeFilter === filter}
                  className={`filter-chip ${activeFilter === filter ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <WhatsAppButton
              message={SITE_CONFIG.whatsappPresets.generalEnquiry}
              variant="edge"
              size="sm"
            >
              Ask About Programs
            </WhatsAppButton>
          </div>
        </div>

        {/* High-Contrast Architectural Discipline Cards (Monochrome-to-Color reveal + 3-square intensity header) */}
        <div className="services-grid">
          {visiblePrograms.map((program, idx) => {
            const media = MEDIA_ASSETS[program.imageKey];
            const litDots = getIntensityDots(program.intensity);
            const isHeroSpan = activeFilter === 'ALL' && (idx === 0 || idx === 3);

            return (
              <article
                key={program.id}
                className={`service-frame ${isHeroSpan ? 'service-frame--wide' : ''}`}
              >
                <header className="service-frame__bar">
                  <div className="service-frame__bar-title">
                    <span className="mono-code service-frame__code">{program.code}</span>
                    <h3>{program.title}</h3>
                  </div>

                  <div
                    className="intensity-squares"
                    aria-label={`Intensity level: ${program.intensity}`}
                    title={program.intensity}
                  >
                    {[1, 2, 3].map((dot) => (
                      <span
                        key={dot}
                        className={`intensity-squares__sq ${dot <= litDots ? 'is-lit' : ''}`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </header>

                <div className="service-frame__media">
                  <img
                    src={media.src}
                    width={media.width}
                    height={media.height}
                    alt={program.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="service-frame__scrim" aria-hidden="true" />
                  <div className="service-frame__meta-float mono-code">
                    <span>
                      <Clock size={12} aria-hidden="true" /> {program.sessionLength}
                    </span>
                    <span>
                      <Flame size={12} aria-hidden="true" /> {program.intensity}
                    </span>
                  </div>
                </div>

                <div className="service-frame__body">
                  <p className="service-frame__subtitle">{program.subtitle}</p>
                  <p className="service-frame__summary">{program.summary}</p>

                  <ul className="service-frame__tags" aria-label={`${program.title} focus areas`}>
                    {program.focusAreas.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="service-frame__footer">
                    <WhatsAppButton
                      message={program.whatsappPrompt}
                      variant="edge"
                      size="sm"
                      className="service-frame__cta"
                    >
                      Enquire on WhatsApp
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Editorial Asymmetric Feature Band ("BUILT FOR RESULTS" inspired by MP4 00:12–00:14) */}
        <div className="editorial-spotlight">
          <div className="editorial-spotlight__thumb">
            <img
              src={MEDIA_ASSETS.transformation.src}
              width={MEDIA_ASSETS.transformation.width}
              height={MEDIA_ASSETS.transformation.height}
              alt="Focused transformation kettlebell session at MUSCLE DYNAMIC GYM"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="editorial-spotlight__copy">
            <p className="section-kicker">Built For Results</p>
            <h3 className="editorial-spotlight__title">
              <span className="text-accent">PROFESSIONAL GUIDANCE</span> AND SUPPORT FOR EVERY FITNESS JOURNEY.
            </h3>
            <p className="editorial-spotlight__text">
              Whether you are touching a barbell for the first time or sharpening competitive hypertrophy splits, <span translate="no">{SITE_CONFIG.brand.name}</span> pairs structured programming with real floor coaching.
            </p>
            <WhatsAppButton
              message={SITE_CONFIG.whatsappPresets.personalTraining}
              variant="edge"
              size="md"
            >
              Book Personal Coaching
            </WhatsAppButton>
          </div>

          <div className="editorial-spotlight__hero-photo">
            <img
              src={MEDIA_ASSETS.personal.src}
              width={MEDIA_ASSETS.personal.width}
              height={MEDIA_ASSETS.personal.height}
              alt="Strength coach guiding heavy barbell squat setup at MUSCLE DYNAMIC GYM"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
