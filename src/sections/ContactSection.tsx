import { useMemo, useState, type FormEvent } from 'react';
import { ChevronsRight, Clock, ExternalLink, Mail, MapPin, Phone, Wrench } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppButton, WhatsAppIcon } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

const GOALS = [
  'Club Membership Enquiry',
  '1-on-1 Personal Training',
  'Bodybuilding & Hypertrophy',
  'Weight Loss & Transformation',
  'Free Facility Walkthrough'
] as const;

const TIME_SLOTS = [
  'Morning (06:00 AM – 11:00 AM)',
  'Midday (11:00 AM – 04:00 PM)',
  'Evening (04:00 PM – 11:00 PM)',
  'Flexible'
] as const;

export function ContactSection() {
  const [name, setName] = useState('');
  const [goal, setGoal] = useState<string>(GOALS[0]);
  const [preferredTime, setPreferredTime] = useState<string>(TIME_SLOTS[2]);
  const [notes, setNotes] = useState('');
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  const composedMessage = useMemo(() => {
    const parts = [
      `Hi ${SITE_CONFIG.brand.name},`,
      name.trim() ? `My name is ${name.trim()}.` : '',
      `I am reaching out regarding: ${goal}.`,
      `Preferred training/visit window: ${preferredTime}.`,
      notes.trim() ? `Additional note: ${notes.trim()}` : ''
    ].filter(Boolean);
    return parts.join(' ');
  }, [name, goal, preferredTime, notes]);

  const composedUrl = useMemo(() => buildWhatsAppUrl(composedMessage), [composedMessage]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.open(composedUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section contact-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-head">
          <div>
            <p className="editorial-label">Contact &amp; Location</p>
            <h2 id="contact-heading" className="section-heading">
              CONNECT WITH <span className="text-accent" translate="no">MUSCLE DYNAMIC GYM.</span>
            </h2>
          </div>
          <p className="section-sub">
            Reach our club desk directly on WhatsApp for live membership packages, personal training availability, or a guided floor visit.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Rounded Club Info Dossier + Editable Location Card */}
          <div className="contact-dossier">
            <div className="contact-card">
              <div className="contact-row">
                <span className="contact-row__icon" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <h3 className="contact-row__label mono-code">Club Address</h3>
                  <p className="contact-row__value">{SITE_CONFIG.contact.addressLine1}</p>
                  <p className="contact-row__sub">{SITE_CONFIG.contact.addressLine2}</p>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon" aria-hidden="true">
                  <Clock size={18} />
                </span>
                <div className="contact-hours">
                  <h3 className="contact-row__label mono-code">Opening Hours</h3>
                  <dl className="hours-dl">
                    {SITE_CONFIG.contact.hours.map((entry) => (
                      <div key={entry.label} className="hours-dl__item">
                        <dt>{entry.label}</dt>
                        <dd className="mono-code">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="contact-row__note">{SITE_CONFIG.contact.hoursNote}</p>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <h3 className="contact-row__label mono-code">WhatsApp Desk</h3>
                  <p className="contact-row__value mono-code">{SITE_CONFIG.contact.whatsappDisplay}</p>
                  <p className="contact-row__note">
                    Single-file editable in <code>src/config/site.ts</code>.
                  </p>
                </div>
              </div>

              <div className="contact-row">
                <span className="contact-row__icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <h3 className="contact-row__label mono-code">Email</h3>
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="contact-email">
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="location-card">
              <span className="location-card__tag mono-code">
                <Wrench size={13} aria-hidden="true" />
                READY FOR VERIFIED GOOGLE MAPS PIN
              </span>
              <h3>Directions to MUSCLE DYNAMIC GYM</h3>
              <p>
                Add the verified street address and Google Maps URL inside <code>src/config/site.ts</code> to enable direct turn-by-turn club directions.
              </p>
              <div className="location-card__actions">
                <a
                  href={SITE_CONFIG.contact.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--charcoal btn--sm"
                >
                  <span>Google Maps</span>
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
                <WhatsAppButton
                  message={SITE_CONFIG.whatsappPresets.facilityTour}
                  variant="outline"
                  size="sm"
                >
                  Request Location Pin
                </WhatsAppButton>
              </div>
            </div>
          </div>

          {/* Right: Rounded Interactive WhatsApp Enquiry Composer */}
          <div className="composer-card">
            <span className="editorial-label">Instant WhatsApp Desk</span>
            <h3 className="composer-card__title">Build Your Direct Enquiry</h3>
            <p className="composer-card__sub">
              Pick your goal and preferred training window to launch a pre-filled WhatsApp chat with our front desk.
            </p>

            <form className="composer-form" onSubmit={handleSubmit}>
              <fieldset className="form-fieldset">
                <legend className="form-label">Primary Goal</legend>
                <div className="goal-pills">
                  {GOALS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={goal === item}
                      className={`goal-pill ${goal === item ? 'is-selected' : ''}`}
                      onClick={() => setGoal(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="form-two-col">
                <div className="form-field">
                  <label htmlFor="enquiry-name" className="form-label">
                    Your Name <span className="form-opt">(optional)</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Bilal Ahmed…"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-control"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-time" className="form-label">
                    Preferred Window
                  </label>
                  <select
                    id="enquiry-time"
                    name="preferredTime"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="form-control form-select"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="enquiry-notes" className="form-label">
                  Notes or Questions <span className="form-opt">(optional)</span>
                </label>
                <textarea
                  id="enquiry-notes"
                  name="notes"
                  rows={3}
                  autoComplete="off"
                  placeholder="Share your fitness goals or questions…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-control form-textarea"
                />
              </div>

              <div className="message-preview" aria-live="polite">
                <span className="mono-code message-preview__tag">WHATSAPP PREVIEW</span>
                <p>{composedMessage}</p>
              </div>

              <div className="composer-actions">
                <button type="submit" className="btn btn--primary btn--lg composer-submit">
                  <WhatsAppIcon size={18} />
                  <span>Send on WhatsApp</span>
                </button>
                <a
                  href={composedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="composer-direct"
                >
                  Open direct wa.me link
                </a>
              </div>
            </form>
          </div>
        </div>

        {/* Section 09 — Monumental Rounded Final Join CTA Banner (Reference 4 "READY TO GROW?") */}
        <div className="final-cta-banner">
          <div className="final-cta-banner__glow" aria-hidden="true" />
          <div className="final-cta-banner__inner">
            <span className="editorial-label">Start Today</span>
            <h2 className="final-cta-banner__heading">
              READY TO BUILD <span className="text-accent">YOUR LEGACY?</span>
            </h2>
            <p className="final-cta-banner__copy">
              Take the first step toward disciplined strength, focused coaching, and lasting physical transformation at{' '}
              <span translate="no">{SITE_CONFIG.brand.name}</span>.
            </p>
            <div className="final-cta-banner__actions">
              <WhatsAppButton
                message={SITE_CONFIG.whatsappPresets.joinClub}
                variant="primary"
                size="lg"
              >
                <span>JOIN THE GYM</span>
                <ChevronsRight size={18} aria-hidden="true" />
              </WhatsAppButton>
              <a href="#membership" className="btn btn--outline btn--lg">
                Review Membership Plans
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
