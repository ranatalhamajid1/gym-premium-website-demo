import { useState } from 'react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { useTilt3D } from '../hooks/useTilt3D';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function PhilosophySection() {
  const [activePillarId, setActivePillarId] = useState<string>(SITE_CONFIG.philosophy.pillars[0].id);
  const visualTiltRef = useTilt3D<HTMLDivElement>({ maxTiltDeg: 5, perspectivePx: 1200, scale: 1.01 });
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className={`section philosophy ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="philosophy-heading"
    >
      <div className="container">
        <div className="philosophy__intro">
          <p className="section-kicker">{SITE_CONFIG.philosophy.eyebrow}</p>
          <h2 id="philosophy-heading" className="philosophy__headline">
            {SITE_CONFIG.philosophy.headline}
          </h2>
          <p className="philosophy__lead">{SITE_CONFIG.philosophy.lead}</p>
        </div>

        <div className="philosophy__spread">
          {/* Interactive brutalist typographic manifesto */}
          <div className="philosophy__manifesto" role="list" aria-label="Core club philosophy">
            {SITE_CONFIG.philosophy.pillars.map((pillar, idx) => {
              const isActive = activePillarId === pillar.id;
              return (
                <div
                  key={pillar.id}
                  role="listitem"
                  className={`manifesto-row ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActivePillarId(pillar.id)}
                >
                  <button
                    type="button"
                    className="manifesto-row__trigger"
                    aria-expanded={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                  >
                    <span className="mono-code manifesto-row__index">0{idx + 1}</span>
                    <span className="manifesto-row__statement">{pillar.statement}</span>
                  </button>
                  <div className="manifesto-row__detail">
                    <p>{pillar.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3D offset architectural visual stack */}
          <div className="philosophy__visual-col">
            <div ref={visualTiltRef} className="philosophy__composition">
              <div className="philosophy__frame-primary">
                <img
                  src={MEDIA_ASSETS.galleryInterior.src}
                  width={MEDIA_ASSETS.galleryInterior.width}
                  height={MEDIA_ASSETS.galleryInterior.height}
                  alt="Architectural concrete and matte black equipment hall inside MUSCLE DYNAMIC GYM"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="philosophy__frame-inset">
                <img
                  src={MEDIA_ASSETS.transformation.src}
                  width={MEDIA_ASSETS.transformation.width}
                  height={MEDIA_ASSETS.transformation.height}
                  alt="Focused athlete preparing for heavy kettlebell conditioning at MUSCLE DYNAMIC GYM"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="philosophy__spec-plaque">
                <span className="mono-code">CLUB ARCHITECTURE</span>
                <p>
                  Dedicated free-weight lanes, controlled lighting, and serious coaching culture—engineered for distraction-free progression.
                </p>
                <WhatsAppButton
                  message={SITE_CONFIG.whatsappPresets.facilityTour}
                  variant="steel"
                  size="sm"
                >
                  Book a Facility Walkthrough
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
