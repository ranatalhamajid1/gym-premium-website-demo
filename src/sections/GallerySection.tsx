import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { ref, visible } = useScrollReveal<HTMLElement>(0.08);

  const items = SITE_CONFIG.gallery.items;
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
      ref={ref}
      className={`section gallery-section ${visible ? 'is-revealed' : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="gallery-head">
          <div>
            <p className="editorial-label">Training Environment</p>
            <h2 id="gallery-heading" className="section-heading">
              INSIDE <span className="text-accent" translate="no">MUSCLE DYNAMIC GYM.</span>
            </h2>
          </div>
          <p className="section-sub">{SITE_CONFIG.gallery.sectionSubtitle}</p>
        </div>

        {/* Flush Asymmetric Rounded Editorial Mosaic (Zero Empty Voids) */}
        <div className="env-mosaic">
          {items.map((item, idx) => {
            const media = MEDIA_ASSETS[item.imageKey];
            const slotClass =
              idx === 0
                ? 'env-tile--lead'
                : idx === 1
                  ? 'env-tile--upper-right'
                  : idx === 2
                    ? 'env-tile--mid-right'
                    : 'env-tile--bottom';

            return (
              <figure key={item.id} className={`env-tile ${slotClass}`}>
                <button
                  type="button"
                  className="env-tile__btn"
                  aria-label={`Inspect ${item.title} — ${item.zone}`}
                  onClick={(e) => openLightbox(idx, e.currentTarget)}
                >
                  <img
                    src={media.src}
                    width={media.width}
                    height={media.height}
                    alt={item.imageAlt}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="env-tile__overlay" aria-hidden="true">
                    <span className="env-tile__expand">
                      <Expand size={15} />
                    </span>
                    <div className="env-tile__meta">
                      <span className="mono-code">{item.zone}</span>
                      <strong>{item.title}</strong>
                    </div>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Keyboard-Accessible Rounded Lightbox Dialog */}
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
                <X size={19} aria-hidden="true" />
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
                  <ChevronLeft size={17} aria-hidden="true" />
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
                  <ChevronRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
