import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WhatsAppButton } from '../components/WhatsAppButton';

export function PhilosophySection() {
  const [openPillarId, setOpenPillarId] = useState<string>(SITE_CONFIG.philosophy.pillars[0].id);
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className={`section philosophy ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="philosophy-heading"
    >
      <div className="container">
        {/* Top Asymmetric Architectural Bento Grid (Inspired by brutalist studio blueprint) */}
        <div className="about-bento">
          {/* Top-left structural pillar cell */}
          <div className="bento-cell bento-cell--pillar-dark">
            <span className="mono-code bento-cell__label">CLUB ARCHITECTURE</span>
            <p className="bento-cell__big">01</p>
            <p className="bento-cell__sub">
              Dedicated free-weight lanes, calibrated iron plates, and distraction-free floor geometry.
            </p>
          </div>

          {/* Top-right headline & mission intro cell */}
          <div className="bento-cell bento-cell--intro">
            <p className="section-kicker">{SITE_CONFIG.philosophy.eyebrow}</p>
            <h2 id="philosophy-heading" className="about-bento__headline">
              <span className="text-accent">TRAIN HARDER,</span> BECOME STRONGER TOGETHER.
            </h2>
            <p className="about-bento__lead">{SITE_CONFIG.philosophy.lead}</p>
          </div>

          {/* Bottom-left SIGNATURE ELECTRIC ORANGE ACCENT BLOCK */}
          <div className="bento-cell bento-cell--forge">
            <div className="bento-cell__top-bar">
              <span className="mono-code">CORE STANDARD</span>
              <Sparkles size={16} aria-hidden="true" />
            </div>
            <div className="bento-cell__forge-body">
              <p className="bento-cell__forge-title">DISCIPLINE OVER MOTIVATION.</p>
              <p className="bento-cell__forge-copy">
                Zero gimmicks. Structured blocks, real heavy iron, and attentive floor coaching every single session.
              </p>
            </div>
          </div>

          {/* Bottom-middle architectural metric/zone cell (honest non-fabricated club pillars) */}
          <div className="bento-cell bento-cell--zones">
            <span className="mono-code bento-cell__label">DEDICATED ZONES</span>
            <p className="bento-cell__big text-accent">04</p>
            <ul className="bento-zone-list">
              <li>Olympic Rack Arena</li>
              <li>Hypertrophy Machine Hall</li>
              <li>Athletic Conditioning Turf</li>
              <li>Private 1-on-1 Coaching Bay</li>
            </ul>
          </div>

          {/* Bottom-right Mission & Vision cell with left-accent CTA */}
          <div className="bento-cell bento-cell--mission">
            <span className="mono-code bento-cell__label">MISSION &amp; VISION</span>
            <h3 className="bento-cell__mission-title">BUILT THROUGH CONSISTENCY</h3>
            <p className="bento-cell__sub">
              Our mission at <span translate="no">{SITE_CONFIG.brand.name}</span> is to deliver serious training space, honest programming, and accountable personal guidance for every committed member.
            </p>
            <div className="bento-cell__cta">
              <WhatsAppButton
                message={SITE_CONFIG.whatsappPresets.facilityTour}
                variant="edge"
                size="sm"
              >
                Book Facility Tour
              </WhatsAppButton>
            </div>
          </div>
        </div>

        {/* Lower Split Spread: Why Choose MUSCLE DYNAMIC GYM (Dramatic Photo + Interactive Accordion) */}
        <div className="why-split">
          <div className="why-split__header">
            <p className="section-kicker">Why Choose Us</p>
            <h3 className="why-split__title">
              WHY CHOOSE <span className="text-accent" translate="no">MUSCLE DYNAMIC GYM</span> FOR YOUR JOURNEY?
            </h3>
          </div>

          <div className="why-split__grid">
            <div className="why-split__media">
              <img
                src={MEDIA_ASSETS.hero.src}
                width={MEDIA_ASSETS.hero.width}
                height={MEDIA_ASSETS.hero.height}
                alt="Dramatic dark architectural iron floor inside MUSCLE DYNAMIC GYM with warm overhead spotlights"
                loading="lazy"
                decoding="async"
              />
              <div className="why-split__media-overlay" aria-hidden="true" />
              <div className="why-split__media-caption">
                <span className="mono-code">FLAGSHIP ENVIRONMENT</span>
                <p>Engineered acoustics, controlled spotlights, and commercial-grade heavy steel.</p>
              </div>
            </div>

            <div className="why-accordion" role="list" aria-label="Reasons to train at MUSCLE DYNAMIC GYM">
              {SITE_CONFIG.philosophy.pillars.map((pillar, idx) => {
                const isOpen = openPillarId === pillar.id;
                return (
                  <div
                    key={pillar.id}
                    role="listitem"
                    className={`why-accordion__item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="why-accordion__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenPillarId(pillar.id)}
                    >
                      <span className="why-accordion__left">
                        <span className="mono-code why-accordion__num">0{idx + 1}</span>
                        <span className="why-accordion__statement">{pillar.statement}</span>
                      </span>
                      <ChevronDown
                        size={18}
                        aria-hidden="true"
                        className="why-accordion__chevron"
                      />
                    </button>
                    {isOpen && (
                      <div className="why-accordion__panel">
                        <p>{pillar.detail}</p>
                        <a href="#programs" className="why-accordion__link mono-code">
                          <span>EXPLORE RELATED PROGRAMS</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
