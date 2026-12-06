import { Calendar, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function CoachesSection() {
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="coaches"
      ref={ref}
      className={`section coaches-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="coaches-heading"
    >
      <div className="container">
        <div className="coaches-head">
          <div>
            <p className="editorial-label">Personal Training &amp; Coaches</p>
            <h2 id="coaches-heading" className="section-heading">
              GUIDANCE THAT TURNS <span className="text-accent">EFFORT</span> INTO RESULTS.
            </h2>
          </div>
          <div>
            <p className="section-sub">{SITE_CONFIG.coaches.sectionSubtitle}</p>
            <p className="demo-config-note">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>{SITE_CONFIG.coaches.sampleNotice}</span>
            </p>
          </div>
        </div>

        <div className="coaches-grid">
          {SITE_CONFIG.coaches.profiles.map((coach) => {
            const portrait = MEDIA_ASSETS[coach.imageKey];
            return (
              <article key={coach.id} className="coach-editorial-card">
                <div className="coach-editorial-card__media">
                  <img
                    src={portrait.src}
                    width={portrait.width}
                    height={portrait.height}
                    alt={coach.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="coach-editorial-card__scrim" aria-hidden="true" />
                  <span className="coach-editorial-card__badge mono-code">
                    SAMPLE · EDITABLE
                  </span>
                </div>

                <div className="coach-editorial-card__body">
                  <span className="coach-editorial-card__role">{coach.role}</span>
                  <h3 className="coach-editorial-card__name">{coach.name}</h3>
                  <p className="coach-editorial-card__bio">{coach.bio}</p>

                  <ul className="coach-editorial-card__pills" aria-label={`${coach.name} specialties`}>
                    {coach.focusTags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <div className="coach-editorial-card__meta">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{coach.availability}</span>
                  </div>

                  <WhatsAppButton
                    message={`Hi ${SITE_CONFIG.brand.name}, I would like to enquire about 1-on-1 Personal Training for ${coach.role}.`}
                    variant="charcoal"
                    size="sm"
                    className="coach-editorial-card__cta"
                  >
                    Book 1-on-1 Coaching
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
