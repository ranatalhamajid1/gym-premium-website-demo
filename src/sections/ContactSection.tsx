import { useMemo, useState, type FormEvent } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone, Wrench } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppButton, WhatsAppIcon } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

const GOALS = [
  'Club Membership Enquiry',
  '1-on-1 Personal Training',
  'Bodybuilding & Hypertrophy',
  'Weight Loss & Transformation',
  'Book a Free Facility Walkthrough'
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
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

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
      ref={sectionRef}
      className={`section contact ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">Direct Club Desk</p>
            <h2 id="contact-heading" className="section-title">
              STEP ONTO THE FLOOR.
            </h2>
          </div>
          <p className="section-lead">
            Connect directly with <span translate="no">{SITE_CONFIG.brand.name}</span> on WhatsApp to confirm current membership rates, schedule a facility walkthrough, or start personal coaching.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Location, Hours, Direct Details */}
          <div className="contact-dossier">
            <div className="contact-card">
              <div className="contact-card__row">
                <span className="contact-card__icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <h3 className="contact-card__label">Club Location</h3>
                  <p className="contact-card__value">{SITE_CONFIG.contact.addressLine1}</p>
                  <p className="contact-card__sub">{SITE_CONFIG.contact.addressLine2}</p>
                </div>
              </div>

              <div className="contact-card__row">
                <span className="contact-card__icon" aria-hidden="true">
                  <Clock size={19} />
                </span>
                <div className="contact-hours">
                  <h3 className="contact-card__label">Opening Hours</h3>
                  <dl className="hours-list">
                    {SITE_CONFIG.contact.hours.map((entry) => (
                      <div key={entry.label} className="hours-list__item">
                        <dt>{entry.label}</dt>
                        <dd className="mono-code">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="contact-card__note">{SITE_CONFIG.contact.hoursNote}</p>
                </div>
              </div>

              <div className="contact-card__row">
                <span className="contact-card__icon" aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <h3 className="contact-card__label">WhatsApp Direct Line</h3>
                  <p className="contact-card__value mono-code">{SITE_CONFIG.contact.whatsappDisplay}</p>
                  <p className="contact-card__note">
                    Centralized in <code>src/config/site.ts</code> for instant client number activation.
                  </p>
                </div>
              </div>

              <div className="contact-card__row">
                <span className="contact-card__icon" aria-hidden="true">
                  <Mail size={19} />
                </span>
                <div>
                  <h3 className="contact-card__label">Email Desk</h3>
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="contact-email-link">
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Map / Directions Architectural Block (Honest placeholder until verified pin supplied) */}
            <div className="location-blueprint">
              <div className="location-blueprint__grid" aria-hidden="true" />
              <div className="location-blueprint__body">
                <span className="mono-code location-blueprint__tag">
                  <Wrench size={13} aria-hidden="true" />
                  MAP EMBED READY FOR VERIFIED CLIENT ADDRESS
                </span>
                <h3 className="location-blueprint__title">Directions to MUSCLE DYNAMIC GYM</h3>
                <p className="location-blueprint__text">
                  Once the official street address and Google Maps pin are entered into <code>src/config/site.ts</code>, this block displays the live interactive map alongside direct navigation.
                </p>
                <div className="location-blueprint__actions">
                  <a
                    href={SITE_CONFIG.contact.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--steel btn--sm"
                  >
                    <span>Open Google Maps</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                  <WhatsAppButton
                    message={SITE_CONFIG.whatsappPresets.facilityTour}
                    variant="primary"
                    size="sm"
                  >
                    Ask for Pin on WhatsApp
                  </WhatsAppButton>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Enquiry Composer */}
          <div className="enquiry-panel">
            <div className="enquiry-panel__head">
              <span className="mono-code enquiry-panel__tag">DIRECT WHATSAPP ENQUIRY</span>
              <h3 className="enquiry-panel__title">Start Your Membership or Coaching Conversation</h3>
              <p className="enquiry-panel__sub">
                Select your goal below to launch a pre-filled WhatsApp message directly to the <span translate="no">{SITE_CONFIG.brand.name}</span> desk.
              </p>
            </div>

            <form className="enquiry-form" onSubmit={handleSubmit}>
              <fieldset className="form-fieldset">
                <legend className="form-label">Primary Training Goal</legend>
                <div className="goal-chips">
                  {GOALS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={goal === item}
                      className={`goal-chip ${goal === item ? 'is-selected' : ''}`}
                      onClick={() => setGoal(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="enquiry-name" className="form-label">
                    Your Name <span className="form-optional">(optional)</span>
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Bilal Ahmed…"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="form-input"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="enquiry-time" className="form-label">
                    Preferred Training Window
                  </label>
                  <select
                    id="enquiry-time"
                    name="preferredTime"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="form-input form-select"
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
                  Training Background or Questions <span className="form-optional">(optional)</span>
                </label>
                <textarea
                  id="enquiry-notes"
                  name="notes"
                  rows={3}
                  autoComplete="off"
                  placeholder="Share your target goal, experience level, or questions…"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="form-input form-textarea"
                />
              </div>

              <div className="enquiry-preview" aria-live="polite">
                <span className="mono-code enquiry-preview__label">MESSAGE PREVIEW</span>
                <p className="enquiry-preview__text">{composedMessage}</p>
              </div>

              <div className="enquiry-form__actions">
                <button type="submit" className="btn btn--primary btn--lg enquiry-submit">
                  <WhatsAppIcon size={19} />
                  <span>Send Enquiry on WhatsApp</span>
                </button>
                <a
                  href={composedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="enquiry-direct-link"
                >
                  Or open direct WhatsApp link
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
