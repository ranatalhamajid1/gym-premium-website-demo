import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function GallerySection() {
  const [featuredIndex, setFeaturedIndex] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  const items = SITE_CONFIG.gallery.items;
  const featuredItem = items[featuredIndex] ?? items[0];
  const activeLightbox = lightboxIndex !== null ? items[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [lightboxIndex, items.length]);

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIndex(index);
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className={`section gallery ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="section-header section-header--split">
          <div>
            <p className="section-kicker">Explore Our Gym</p>
            <h2 id="gallery-heading" className="section-title">
              EXPLORE <span className="text-accent">THE IRON FLOOR.</span>
            </h2>
          </div>
          <p className="section-lead">{SITE_CONFIG.gallery.sectionSubtitle}</p>
        </div>

        {/* Cinematic Widescreen Featured Floor Banner (Inspired by Image 1 & 2 showcase) */}
        <div className="gallery-showcase">
          <button
            type="button"
            className="gallery-showcase__hero"
            aria-label={`Open full-screen preview of ${featuredItem.title}`}
            onClick={(e) => openLightbox(featuredIndex, e.currentTarget)}
          >
            <img
              key={featuredItem.id}
              src={MEDIA_ASSETS[featuredItem.imageKey].src}
              width={MEDIA_ASSETS[featuredItem.imageKey].width}
              height={MEDIA_ASSETS[featuredItem.imageKey].height}
              alt={featuredItem.imageAlt}
              loading="lazy"
              decoding="async"
            />
            <div className="gallery-showcase__scrim" aria-hidden="true" />
            <div className="gallery-showcase__hud">
              <div className="gallery-showcase__top">
                <span className="mono-code gallery-showcase__zone">{featuredItem.zone}</span>
                <span className="gallery-showcase__expand">
                  <Expand size={16} aria-hidden="true" />
                  <span className="mono-code">FULLSCREEN VIEW</span>
                </span>
              </div>
              <div className="gallery-showcase__bottom">
                <h3>{featuredItem.title}</h3>
                <p>{featuredItem.caption}</p>
              </div>
            </div>
          </button>

          {/* Flush 6-Zone Architectural Strip */}
          <div className="gallery-strip" role="list" aria-label="Facility zones">
            {items.map((item, idx) => {
              const media = MEDIA_ASSETS[item.imageKey];
              const isCurrent = idx === featuredIndex;
              return (
                <div key={item.id} role="listitem" className={`gallery-thumb ${isCurrent ? 'is-current' : ''}`}>
                  <button
                    type="button"
                    className="gallery-thumb__btn"
                    aria-pressed={isCurrent}
                    aria-label={`Show ${item.title} — ${item.zone}`}
                    onClick={() => setFeaturedIndex(idx)}
                  >
                    <div className="gallery-thumb__img-wrap">
                      <img
                        src={media.src}
                        width={media.width}
                        height={media.height}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="gallery-thumb__meta">
                      <span className="mono-code">{item.zone}</span>
                      <strong>{item.title}</strong>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox Dialog */}
      {activeLightbox && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightbox.title} — Gallery preview`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="lightbox__panel">
            <div className="lightbox__bar">
              <div>
                <span className="mono-code lightbox__counter">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {activeLightbox.zone}
                </span>
                <h3 className="lightbox__title">{activeLightbox.title}</h3>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="lightbox__close"
                aria-label="Close gallery preview"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__stage">
              <img
                src={MEDIA_ASSETS[activeLightbox.imageKey].src}
                width={MEDIA_ASSETS[activeLightbox.imageKey].width}
                height={MEDIA_ASSETS[activeLightbox.imageKey].height}
                alt={activeLightbox.imageAlt}
              />
            </div>

            <div className="lightbox__footer">
              <p className="lightbox__caption">{activeLightbox.caption}</p>
              <div className="lightbox__controls">
                <button
                  type="button"
                  className="lightbox__nav-btn"
                  aria-label="Previous facility photograph"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + items.length) % items.length
                    )
                  }
                >
                  <ChevronLeft size={18} aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="lightbox__nav-btn"
                  aria-label="Next facility photograph"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length))
                  }
                >
                  <span>Next</span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
