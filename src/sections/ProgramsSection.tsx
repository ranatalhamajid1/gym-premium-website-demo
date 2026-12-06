import { useState } from 'react';
import { Clock, Flame, Layers } from 'lucide-react';
import { SITE_CONFIG, type TrainingProgram } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useTilt3D } from '../hooks/useTilt3D';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ProgramsSection() {
  const [activeId, setActiveId] = useState<string>(SITE_CONFIG.programs[0].id);
  const activeProgram: TrainingProgram =
    SITE_CONFIG.programs.find((p) => p.id === activeId) ?? SITE_CONFIG.programs[0];
  const stageTiltRef = useTilt3D<HTMLDivElement>({ maxTiltDeg: 4, perspectivePx: 1300, scale: 1.006 });
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  const activeImage = MEDIA_ASSETS[activeProgram.imageKey];

  return (
    <section
      id="programs"
      ref={sectionRef}
      className={`section programs ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="programs-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">Training Disciplines</p>
            <h2 id="programs-heading" className="section-title">
              SIX DISCIPLINES. ZERO FILLER.
            </h2>
          </div>
          <p className="section-lead">
            Every program at <span translate="no">{SITE_CONFIG.brand.name}</span> follows structured progression—built around calibrated iron, technical coaching, and measurable conditioning.
          </p>
        </div>

        {/* Interactive 3D Discipline Spotlight Dossier */}
        <div className="program-spotlight" aria-live="polite">
          <div className="program-spotlight__selector" role="tablist" aria-label="Inspect training discipline">
            {SITE_CONFIG.programs.map((program) => {
              const isSelected = program.id === activeProgram.id;
              return (
                <button
                  key={program.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`program-selector-row ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setActiveId(program.id)}
                >
                  <span className="mono-code program-selector-row__code">{program.code}</span>
                  <span className="program-selector-row__title">{program.title}</span>
                  <span className="program-selector-row__intensity">{program.intensity}</span>
                </button>
              );
            })}
          </div>

          <div ref={stageTiltRef} className="program-spotlight__stage">
            <div className="program-spotlight__media">
              <img
                key={activeProgram.id}
                src={activeImage.src}
                width={activeImage.width}
                height={activeImage.height}
                alt={activeProgram.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <div className="program-spotlight__scrim" aria-hidden="true" />
              <div className="program-spotlight__overlay-code mono-code">
                {activeProgram.code} // {activeProgram.intensity.toUpperCase()}
              </div>
            </div>

            <div className="program-spotlight__body">
              <h3 className="program-spotlight__title">{activeProgram.title}</h3>
              <p className="program-spotlight__subtitle">{activeProgram.subtitle}</p>
              <p className="program-spotlight__summary">{activeProgram.summary}</p>

              <div className="program-spotlight__specs">
                <div className="spec-item">
                  <Clock size={15} aria-hidden="true" />
                  <span>{activeProgram.sessionLength}</span>
                </div>
                <div className="spec-item">
                  <Flame size={15} aria-hidden="true" />
                  <span>{activeProgram.intensity}</span>
                </div>
                <div className="spec-item">
                  <Layers size={15} aria-hidden="true" />
                  <span>{activeProgram.focusAreas.length} Core Pillars</span>
                </div>
              </div>

              <ul className="program-spotlight__pillars">
                {activeProgram.focusAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>

              <div className="program-spotlight__cta">
                <WhatsAppButton
                  message={activeProgram.whatsappPrompt}
                  variant="primary"
                  size="md"
                >
                  Enquire About {activeProgram.title}
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetrical Editorial Discipline Grid — Distinct Visual Treatments per Program */}
        <div className="programs-mosaic" aria-label="All training programs overview">
          {SITE_CONFIG.programs.map((program) => {
            const media = MEDIA_ASSETS[program.imageKey];
            return (
              <article
                key={program.id}
                className={`program-tile program-tile--${program.layoutVariant}`}
              >
                <div className="program-tile__media">
                  <img
                    src={media.src}
                    width={media.width}
                    height={media.height}
                    alt={program.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="program-tile__scrim" aria-hidden="true" />
                </div>

                <div className="program-tile__content">
                  <div className="program-tile__top">
                    <span className="mono-code program-tile__code">{program.code}</span>
                    <span className="program-tile__badge">{program.sessionLength}</span>
                  </div>

                  <div className="program-tile__bottom">
                    <h3 className="program-tile__title">{program.title}</h3>
                    <p className="program-tile__subtitle">{program.subtitle}</p>
                    <ul className="program-tile__tags" aria-label={`${program.title} focus areas`}>
                      {program.focusAreas.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <div className="program-tile__actions">
                      <WhatsAppButton
                        message={program.whatsappPrompt}
                        variant={program.layoutVariant === 'kinetic-banner' ? 'primary' : 'steel'}
                        size="sm"
                      >
                        WhatsApp Enquiry
                      </WhatsAppButton>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
