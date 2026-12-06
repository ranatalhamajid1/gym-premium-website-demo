import { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

type BillingCadence = 'Monthly' | 'Quarterly' | 'Annual';

const CADENCES: BillingCadence[] = ['Monthly', 'Quarterly', 'Annual'];

export function MembershipSection() {
  const [cadence, setCadence] = useState<BillingCadence>('Monthly');
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="membership"
      ref={ref}
      className={`section membership-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="membership-heading"
    >
      <div className="container">
        <div className="membership-top">
          <div>
            <p className="editorial-label">Membership Plans</p>
            <h2 id="membership-heading" className="section-heading">
              FLEXIBLE <span className="text-accent">PLANS</span> FOR EVERY GOAL.
            </h2>
          </div>

          <div className="cadence-pill-group" role="group" aria-label="Select billing cycle">
            {CADENCES.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={cadence === item}
                className={`cadence-pill-btn ${cadence === item ? 'is-active' : ''}`}
                onClick={() => setCadence(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <p className="demo-config-note membership-notice">
          <Info size={15} aria-hidden="true" />
          <span>{SITE_CONFIG.membership.samplePricingNotice}</span>
        </p>

        {/* Reference 4 Signature 3-Panel Rounded Pricing Architecture (Warm Burnt-Orange Featured Center Card) */}
        <div className="plans-grid">
          {SITE_CONFIG.membership.plans.map((plan) => {
            const dynamicMsg = `Hi ${SITE_CONFIG.brand.name}, I would like to enquire about the ${plan.tier} membership (${cadence} billing). Please share current rates and enrollment details.`;

            return (
              <article
                key={plan.id}
                className={`plan-card ${plan.featured ? 'plan-card--featured' : ''}`}
              >
                <div className="plan-card__top">
                  <span className="plan-card__tier">{plan.tier}</span>
                  {plan.featured && <span className="plan-card__badge">Most Popular</span>}
                </div>

                <div className="plan-card__price-wrap">
                  <p className="plan-card__price">{plan.samplePriceDisplay}</p>
                  <p className="plan-card__cycle mono-code">
                    / {cadence.toLowerCase()} · editable placeholder
                  </p>
                </div>

                <p className="plan-card__tagline">{plan.tagline}</p>

                <div className="plan-card__divider" aria-hidden="true" />

                <p className="plan-card__label mono-code">INCLUDED ACCESS:</p>
                <ul className="plan-card__features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="plan-card__check" aria-hidden="true">
                        <Check size={14} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="plan-card__footer">
                  <WhatsAppButton
                    message={dynamicMsg}
                    variant={plan.featured ? 'primary' : 'charcoal'}
                    size="md"
                    className="plan-card__cta"
                  >
                    {plan.ctaLabel}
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
