import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock, Flame } from 'lucide-react';
import { SITE_CONFIG, type TrainingProgram } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ProgramsSection() {
  const [selectedId, setSelectedId] = useState<string>(SITE_CONFIG.programs[0].id);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  const selectedProgram: TrainingProgram =
    SITE_CONFIG.programs.find((p) => p.id === selectedId) ?? SITE_CONFIG.programs[0];

  const scrollTrack = (direction: 'prev' | 'next') => {
    const node = trackRef.current;
    if (!node) return;
    const step = Math.min(440, node.clientWidth * 0.8);
    node.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth'
    });
  };

  return (
    <section
      id="programs"
      ref={ref}
      className={`section programs-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="programs-heading"
    >
      <div className="container">
        <div className="programs-header-row">
          <div>
            <p className="editorial-label">Training Programs</p>
            <h2 id="programs-heading" className="section-heading">
              UNLEASH YOUR POTENTIAL: <span className="text-accent">PREMIUM TRAINING</span> TAILORED FOR YOU.
            </h2>
            <p className="section-sub">
              Six structured training tracks designed to match every discipline—from compound barbell power to targeted bodybuilding and sustainable fat-loss transformation.
            </p>
          </div>

          <div className="carousel-arrows" aria-label="Scroll training programs">
            <button
              type="button"
              className="arrow-circle arrow-circle--dark"
              aria-label="Scroll programs left"
              onClick={() => scrollTrack('prev')}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="arrow-circle arrow-circle--orange"
              aria-label="Scroll programs right"
              onClick={() => scrollTrack('next')}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Rounded Photographic Showcase Track (Primary Reference 4 Signature) */}
        <div ref={trackRef} className="programs-track" role="list" aria-label="Training programs">
          {SITE_CONFIG.programs.map((program) => {
            const media = MEDIA_ASSETS[program.imageKey];
            const isSelected = program.id === selectedProgram.id;
            return (
              <article
                key={program.id}
                role="listitem"
                className={`program-photo-card ${isSelected ? 'is-selected' : ''}`}
              >
                <button
                  type="button"
                  className="program-photo-card__hit"
                  aria-pressed={isSelected}
                  aria-label={`Select ${program.title} details`}
                  onClick={() => setSelectedId(program.id)}
                >
                  <img
                    src={media.src}
                    width={media.width}
                    height={media.height}
                    alt={program.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="program-photo-card__img"
                  />
                  <div className="program-photo-card__scrim" aria-hidden="true" />

                  <div className="program-photo-card__top">
                    <span className="program-photo-card__pill mono-code">
                      {program.sessionLength}
                    </span>
                    <span className="program-photo-card__intensity">{program.intensity}</span>
                  </div>

                  <div className="program-photo-card__bottom">
                    <div>
                      <h3 className="program-photo-card__title">{program.title}</h3>
                      <p className="program-photo-card__sub">{program.subtitle}</p>
                    </div>
                    <span
                      className={`program-photo-card__orb ${isSelected ? 'is-active' : ''}`}
                      aria-hidden="true"
                    >
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </button>
              </article>
            );
          })}
        </div>

        {/* Live Selected Program Dossier & Instant WhatsApp Enquiry Bar */}
        <div className="program-dossier" aria-live="polite">
          <div className="program-dossier__main">
            <div className="program-dossier__meta">
              <span className="mono-code program-dossier__code">{selectedProgram.code}</span>
              <span className="program-dossier__spec">
                <Clock size={14} aria-hidden="true" />
                {selectedProgram.sessionLength}
              </span>
              <span className="program-dossier__spec">
                <Flame size={14} aria-hidden="true" />
                {selectedProgram.intensity}
              </span>
            </div>

            <h3 className="program-dossier__title">{selectedProgram.title}</h3>
            <p className="program-dossier__summary">{selectedProgram.summary}</p>

            <ul className="program-dossier__tags" aria-label={`${selectedProgram.title} focus areas`}>
              {selectedProgram.focusAreas.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>

          <div className="program-dossier__cta">
            <WhatsAppButton
              message={selectedProgram.whatsappPrompt}
              variant="primary"
              size="lg"
            >
              Enquire: {selectedProgram.title}
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
