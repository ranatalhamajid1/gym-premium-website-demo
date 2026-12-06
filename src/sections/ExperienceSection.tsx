import { useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';
import { MEDIA_ASSETS, type MediaAssetKey } from '../assets/media';
import { SITE_CONFIG } from '../config/site';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface ExperienceZone {
  id: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  imageKey: MediaAssetKey;
  imageAlt: string;
}

const EXPERIENCE_ZONES: ExperienceZone[] = [
  {
    id: 'iron-hall',
    label: 'Hypertrophy Hall',
    shortLabel: 'Hypertrophy',
    title: 'Architectural Strength & Machine Floor',
    description:
      'Clean sightlines, matte-black plate-loaded machines, and warm directional spotlights engineered for uninterrupted focus.',
    imageKey: 'galleryInterior',
    imageAlt:
      'Wide cinematic interior of MUSCLE DYNAMIC GYM strength machine hall with warm overhead lighting'
  },
  {
    id: 'rack-arena',
    label: 'Olympic Rack Arena',
    shortLabel: 'Rack Arena',
    title: 'Heavy Free-Weight & Barbell Zone',
    description:
      'Calibrated bumper plates, steel power racks, and raw concrete acoustics built for serious compound lifts.',
    imageKey: 'hero',
    imageAlt:
      'Dark concrete power rack arena with Olympic barbell loaded with iron plates at MUSCLE DYNAMIC GYM'
  },
  {
    id: 'turf-bay',
    label: 'Conditioning Turf',
    shortLabel: 'Turf Bay',
    title: 'Functional Sled & Metabolic Track',
    description:
      'Dedicated sled lane, kettlebell racks, battle ropes, and curved air runners for athletic work capacity.',
    imageKey: 'functional',
    imageAlt:
      'Functional athletic turf lane equipped with heavy prowler sled and kettlebells at MUSCLE DYNAMIC GYM'
  }
];

export function ExperienceSection() {
  const [activeZoneId, setActiveZoneId] = useState<string>(EXPERIENCE_ZONES[0].id);
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  const activeZone = EXPERIENCE_ZONES.find((z) => z.id === activeZoneId) ?? EXPERIENCE_ZONES[0];
  const media = MEDIA_ASSETS[activeZone.imageKey];

  return (
    <section
      id="experience"
      ref={ref}
      className={`section experience-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="experience-head">
          <div>
            <p className="editorial-label">Gym Experience</p>
            <h2 id="experience-heading" className="section-heading">
              STEP INSIDE AN <span className="text-accent">ENGINEERED</span> TRAINING FLOOR.
            </h2>
          </div>

          <div className="experience-tabs" role="tablist" aria-label="Preview gym floor zones">
            {EXPERIENCE_ZONES.map((zone) => {
              const isSelected = zone.id === activeZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`zone-pill-tab ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setActiveZoneId(zone.id)}
                >
                  <span className="zone-pill-tab__full">{zone.label}</span>
                  <span className="zone-pill-tab__short">{zone.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Rounded Cinematic Showcase + Floating Frosted-Glass Info Dock */}
        <div className="experience-cinema" role="tabpanel" aria-live="polite">
          <div className="experience-cinema__media">
            <img
              key={activeZone.id}
              src={media.src}
              width={media.width}
              height={media.height}
              alt={activeZone.imageAlt}
              loading="lazy"
              decoding="async"
              className="experience-cinema__img"
            />
            <div className="experience-cinema__scrim" aria-hidden="true" />

            <div className="experience-cinema__top">
              <span className="experience-cinema__chip">
                <Sparkles size={14} aria-hidden="true" />
                <span>{activeZone.label}</span>
              </span>
              <a href="#gallery" className="experience-cinema__gallery-pill">
                <Expand size={14} aria-hidden="true" />
                <span>Gallery</span>
              </a>
            </div>
          </div>

          <div className="experience-cinema__glass-dock">
            <div className="experience-cinema__copy">
              <h3 className="experience-cinema__title">{activeZone.title}</h3>
              <p className="experience-cinema__desc">{activeZone.description}</p>
            </div>
            <WhatsAppButton
              message={SITE_CONFIG.whatsappPresets.facilityTour}
              variant="primary"
              size="md"
              className="experience-cinema__cta"
            >
              Schedule a Visit
            </WhatsAppButton>
          </div>
        </div>
      </div>
    </section>
  );
}
