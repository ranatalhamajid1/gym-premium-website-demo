import { Check, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function MembershipSection() {
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  return (
    <section
      id="membership"
      ref={sectionRef}
      className={`section membership ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="membership-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">Club Access</p>
            <h2 id="membership-heading" className="section-title">
              {SITE_CONFIG.membership.sectionTitle}
            </h2>
          </div>
          <div>
            <p className="section-lead">{SITE_CONFIG.membership.sectionSubtitle}</p>
            <p className="demo-config-note">
              <Info size={15} aria-hidden="true" />
              <span>{SITE_CONFIG.membership.samplePricingNotice}</span>
            </p>
          </div>
        </div>

        <div className="pricing-ledger">
          {SITE_CONFIG.membership.plans.map((plan) => (
            <article
              key={plan.id}
              className={`tier-panel ${plan.featured ? 'tier-panel--featured' : ''} tier-panel--${plan.id}`}
            >
              {plan.featured && (
                <div className="tier-panel__ribbon mono-code">MOST POPULAR STRUCTURE</div>
              )}

              <header className="tier-panel__head">
                <span className="mono-code tier-panel__access">{plan.accessWindow}</span>
                <h3 className="tier-panel__name">{plan.tier}</h3>
                <p className="tier-panel__tagline">{plan.tagline}</p>
              </header>

              <div className="tier-panel__price-block">
                <p className="tier-panel__price">{plan.samplePriceDisplay}</p>
                <p className="tier-panel__cycle mono-code">{plan.billingCycle}</p>
              </div>

              <ul className="tier-panel__features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} aria-hidden="true" className="tier-panel__check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="tier-panel__footer">
                <WhatsAppButton
                  message={plan.whatsappMessage}
                  variant={plan.featured ? 'primary' : 'steel'}
                  size="md"
                  className="tier-panel__cta"
                >
                  {plan.ctaLabel}
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>

        <div className="membership-strip">
          <div>
            <h3 className="membership-strip__title">Need a custom corporate, student, or transformation package?</h3>
            <p className="membership-strip__text">
              Message the <span translate="no">{SITE_CONFIG.brand.name}</span> desk directly on WhatsApp to confirm live rates and schedule a floor walkthrough.
            </p>
          </div>
          <WhatsAppButton
            message={SITE_CONFIG.whatsappPresets.membershipEnquiry}
            variant="steel"
            size="md"
          >
            Request Current Rates
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
