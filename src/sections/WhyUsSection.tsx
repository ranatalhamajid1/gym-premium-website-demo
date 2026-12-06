import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { useTilt3D } from '../hooks/useTilt3D';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function WhyUsSection() {
  const [openId, setOpenId] = useState<string>(SITE_CONFIG.philosophy.pillars[1].id);
  const photoTiltRef = useTilt3D<HTMLDivElement>({ maxTiltDeg: 4, perspectivePx: 1200, scale: 1.01 });
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="why-us"
      ref={ref}
      className={`section whyus-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="whyus-heading"
    >
      <div className="container">
        <div className="whyus-header">
          <p className="editorial-label">Why Train With Us</p>
          <h2 id="whyus-heading" className="section-heading">
            WHY CHOOSE <span className="text-accent" translate="no">MUSCLE DYNAMIC GYM</span> FOR YOUR FITNESS JOURNEY?
          </h2>
        </div>

        {/* Rounded Dramatic Left Photo + Right Charcoal Expandable Accordion (Reference 4 Signature) */}
        <div className="whyus-grid">
          <div ref={photoTiltRef} className="whyus-photo-card">
            <img
              src={MEDIA_ASSETS.strength.src}
              width={MEDIA_ASSETS.strength.width}
              height={MEDIA_ASSETS.strength.height}
              alt="Chalk-dusted hands gripping a heavy Olympic barbell in dramatic lighting at MUSCLE DYNAMIC GYM"
              loading="lazy"
              decoding="async"
            />
            <div className="whyus-photo-card__scrim" aria-hidden="true" />
            <div className="whyus-photo-card__caption">
              <span className="mono-code">MUSCLE DYNAMIC STANDARD</span>
              <p>Focused lighting, calibrated heavy steel, and structured coaching without distractions.</p>
            </div>
          </div>

          <div className="whyus-accordion" role="list" aria-label="Core reasons to train at MUSCLE DYNAMIC GYM">
            {SITE_CONFIG.philosophy.pillars.map((pillar) => {
              const isOpen = openId === pillar.id;
              return (
                <div
                  key={pillar.id}
                  role="listitem"
                  className={`whyus-item ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="whyus-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(pillar.id)}
                  >
                    <span className="whyus-item__title">{pillar.statement}</span>
                    <ChevronDown size={19} aria-hidden="true" className="whyus-item__icon" />
                  </button>

                  {isOpen && (
                    <div className="whyus-item__body">
                      <p>{pillar.detail}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
