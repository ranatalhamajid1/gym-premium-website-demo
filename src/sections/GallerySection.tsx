import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { MEDIA_ASSETS } from '../assets/media';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { ref: sectionRef, visible } = useScrollReveal<HTMLElement>(0.08);

  const items = SITE_CONFIG.gallery.items;
  const activeItem = lightboxIndex !== null ? items[lightboxIndex] : null;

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
            <p className="section-kicker">Club Atmosphere</p>
            <h2 id="gallery-heading" className="section-title">
              {SITE_CONFIG.gallery.sectionTitle}
            </h2>
          </div>
          <p className="section-lead">{SITE_CONFIG.gallery.sectionSubtitle}</p>
        </div>

        <div className="gallery-mosaic">
          {items.map((item, idx) => {
            const media = MEDIA_ASSETS[item.imageKey];
            return (
              <figure key={item.id} className={`gallery-frame gallery-frame--${item.span}`}>
                <button
                  type="button"
                  className="gallery-frame__button"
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
                  <div className="gallery-frame__overlay" aria-hidden="true">
                    <span className="gallery-frame__expand">
                      <Expand size={16} />
                    </span>
                    <div className="gallery-frame__meta">
                      <span className="mono-code gallery-frame__zone">{item.zone}</span>
                      <span className="gallery-frame__title">{item.title}</span>
                    </div>
                  </div>
                </button>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Accessible Full-Screen Lightbox Viewer */}
      {activeItem && lightboxIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.title} — Gallery preview`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="lightbox__panel">
            <div className="lightbox__bar">
              <div>
                <span className="mono-code lightbox__counter">
                  {String(lightboxIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')} · {activeItem.zone}
                </span>
                <h3 className="lightbox__title">{activeItem.title}</h3>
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
                src={MEDIA_ASSETS[activeItem.imageKey].src}
                width={MEDIA_ASSETS[activeItem.imageKey].width}
                height={MEDIA_ASSETS[activeItem.imageKey].height}
                alt={activeItem.imageAlt}
              />
            </div>

            <div className="lightbox__footer">
              <p className="lightbox__caption">{activeItem.caption}</p>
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
