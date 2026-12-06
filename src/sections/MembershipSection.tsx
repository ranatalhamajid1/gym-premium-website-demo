import { useState } from 'react';
import { Check, Info } from 'lucide-react';
import { SITE_CONFIG, type MembershipPlan } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

type BillingCadence = 'Monthly' | 'Quarterly' | 'Annual';

const CADENCES: { id: BillingCadence; note: string }[] = [
  { id: 'Monthly', note: 'per month · editable demo rate' },
  { id: 'Quarterly', note: 'per 3 months · editable demo rate' },
  { id: 'Annual', note: 'per 12 months · editable demo rate' }
];

export function MembershipSection() {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('performance');
  const [cadence, setCadence] = useState<BillingCadence>('Monthly');
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  const selectedPlan: MembershipPlan =
    SITE_CONFIG.membership.plans.find((p) => p.id === selectedPlanId) ??
    SITE_CONFIG.membership.plans[1];

  const activeCadenceMeta = CADENCES.find((c) => c.id === cadence) ?? CADENCES[0];

  const dynamicWhatsappMsg = `Hi ${SITE_CONFIG.brand.name}, I would like to enquire about the ${selectedPlan.tier} membership (${cadence} billing). Please share current rates and joining details.`;

  return (
    <section
      id="membership"
      ref={sectionRef}
      className={`section membership ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="membership-heading"
    >
      <div className="container">
        <div className="membership-head">
          <div>
            <p className="section-kicker">Flexible Plans</p>
            <h2 id="membership-heading" className="section-title">
              <span className="text-accent">FLEXIBLE PLANS</span> FOR EVERY GOAL.
            </h2>
          </div>

          <div className="cadence-toggle" role="group" aria-label="Select membership billing cycle">
            {CADENCES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={cadence === item.id}
                className={`cadence-toggle__btn ${cadence === item.id ? 'is-active' : ''}`}
                onClick={() => setCadence(item.id)}
              >
                {item.id}
              </button>
            ))}
          </div>
        </div>

        <p className="demo-config-note membership__notice">
          <Info size={15} aria-hidden="true" />
          <span>{SITE_CONFIG.membership.samplePricingNotice}</span>
        </p>

        {/* Interactive Split Pricing Ledger (Inspired by MP4 00:18–00:21) */}
        <div className="pricing-split">
          {/* Left Column: Selectable Tier Rows */}
          <div className="pricing-split__list" role="tablist" aria-label="Select membership tier">
            {SITE_CONFIG.membership.plans.map((plan) => {
              const isSelected = plan.id === selectedPlan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`plan-selector ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedPlanId(plan.id)}
                >
                  <div className="plan-selector__top">
                    <span className="plan-selector__name">
                      {plan.tier.toUpperCase()} PLAN
                    </span>
                    <div className="plan-selector__right-tags">
                      {plan.featured && (
                        <span className="plan-selector__popular mono-code">MOST POPULAR</span>
                      )}
                      <span
                        className={`plan-selector__dot ${isSelected ? 'is-active' : ''}`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div className="plan-selector__price-row">
                    <span className="plan-selector__price">{plan.samplePriceDisplay}</span>
                    <span className="plan-selector__cycle mono-code">
                      / {cadence.toUpperCase()}
                    </span>
                  </div>

                  <p className="plan-selector__tagline">{plan.tagline}</p>
                </button>
              );
            })}
          </div>

          {/* Right Column: Live Dynamic Details + Blended Sculptural Athlete Backdrop */}
          <div className="pricing-stage" role="tabpanel" aria-live="polite">
            <div className="pricing-stage__athlete" aria-hidden="true">
              <img
                src={MEDIA_ASSETS.bodybuilding.src}
                width={MEDIA_ASSETS.bodybuilding.width}
                height={MEDIA_ASSETS.bodybuilding.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div className="pricing-stage__athlete-fade" />
            </div>

            <div className="pricing-stage__content">
              <span className="mono-code pricing-stage__access">
                {selectedPlan.accessWindow} · {activeCadenceMeta.note}
              </span>

              <h3 className="pricing-stage__title">
                {selectedPlan.tier.toUpperCase()} — FOR CONSISTENT PROGRESS:
              </h3>

              <ul className="pricing-stage__list">
                {selectedPlan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} aria-hidden="true" className="pricing-stage__check" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="pricing-stage__actions">
                <WhatsAppButton
                  message={dynamicWhatsappMsg}
                  variant="edge"
                  size="lg"
                >
                  Choose {selectedPlan.tier} Plan
                </WhatsAppButton>

                <WhatsAppButton
                  message={SITE_CONFIG.whatsappPresets.membershipEnquiry}
                  variant="ghost"
                  size="md"
                >
                  Request Official Rates
                </WhatsAppButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
