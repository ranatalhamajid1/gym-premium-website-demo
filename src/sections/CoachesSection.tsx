import { Calendar, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function CoachesSection() {
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="coaches"
      ref={sectionRef}
      className={`section coaches ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="coaches-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">Meet Our Experts</p>
            <h2 id="coaches-heading" className="section-title">
              <span className="text-accent">MEET THE TEAM</span> DRIVING YOUR TRANSFORMATION.
            </h2>
          </div>
          <div>
            <p className="section-lead">{SITE_CONFIG.coaches.sectionSubtitle}</p>
            <p className="demo-config-note">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{SITE_CONFIG.coaches.sampleNotice}</span>
            </p>
          </div>
        </div>

        <div className="experts-grid">
          {SITE_CONFIG.coaches.profiles.map((coach, idx) => {
            const portrait = MEDIA_ASSETS[coach.imageKey];
            const waUrl = buildWhatsAppUrl(
              `Hi ${SITE_CONFIG.brand.name}, I would like to book a 1-on-1 Personal Training consultation for ${coach.role}.`
            );

            return (
              <article key={coach.id} className="expert-frame">
                <header className="expert-frame__head">
                  <div>
                    <h3 className="expert-frame__name">{coach.name}</h3>
                    <p className="expert-frame__role mono-code">{coach.role}</p>
                  </div>
                  <div className="intensity-squares" aria-hidden="true">
                    {[0, 1, 2].map((sq) => (
                      <span
                        key={sq}
                        className={`intensity-squares__sq ${sq <= idx ? 'is-lit' : ''}`}
                      />
                    ))}
                  </div>
                </header>

                <div className="expert-frame__media">
                  <img
                    src={portrait.src}
                    width={portrait.width}
                    height={portrait.height}
                    alt={coach.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="expert-frame__scrim" aria-hidden="true" />

                  <span className="expert-frame__sample mono-code">
                    SAMPLE · EDITABLE
                  </span>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="expert-frame__wa-dock"
                    aria-label={`Book Personal Training with ${coach.name} on WhatsApp`}
                  >
                    <WhatsAppIcon size={16} />
                    <span>Book 1-on-1</span>
                  </a>
                </div>

                <div className="expert-frame__body">
                  <p className="expert-frame__bio">{coach.bio}</p>
                  <div className="expert-frame__meta">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{coach.availability}</span>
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
