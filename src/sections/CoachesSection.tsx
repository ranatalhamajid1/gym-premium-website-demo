import { Calendar, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { WhatsAppButton } from '../components/WhatsAppButton';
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
            <p className="section-kicker">Floor Leadership</p>
            <h2 id="coaches-heading" className="section-title">
              {SITE_CONFIG.coaches.sectionTitle}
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

        <div className="coaches-lookbook">
          {SITE_CONFIG.coaches.profiles.map((coach, index) => {
            const portrait = MEDIA_ASSETS[coach.imageKey];
            return (
              <article
                key={coach.id}
                className={`coach-card coach-card--slot-${index + 1}`}
              >
                <div className="coach-card__portrait">
                  <img
                    src={portrait.src}
                    width={portrait.width}
                    height={portrait.height}
                    alt={coach.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="coach-card__scrim" aria-hidden="true" />
                  <div className="coach-card__portrait-tag mono-code">
                    {coach.isSampleProfile ? 'SAMPLE PROFILE · EDITABLE' : coach.role}
                  </div>
                </div>

                <div className="coach-card__body">
                  <p className="coach-card__role">{coach.role}</p>
                  <h3 className="coach-card__name">{coach.name}</h3>
                  <p className="coach-card__specialty">{coach.specialty}</p>
                  <p className="coach-card__bio">{coach.bio}</p>

                  <ul className="coach-card__tags" aria-label={`${coach.name} specialties`}>
                    {coach.focusTags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="coach-card__meta">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{coach.availability}</span>
                  </div>

                  <WhatsAppButton
                    message={`Hi ${SITE_CONFIG.brand.name}, I would like to book a Personal Training consultation for ${coach.role}.`}
                    variant="steel"
                    size="sm"
                    className="coach-card__cta"
                  >
                    Book Personal Training
                  </WhatsAppButton>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
