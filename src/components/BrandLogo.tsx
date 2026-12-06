interface BrandLogoProps {
  compact?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Original typography-based wordmark for MUSCLE DYNAMIC GYM paired with
 * a clean geometric kinetic emblem. Wrapped with translate="no".
 */
export function BrandLogo({ compact = false, size = 'sm' }: BrandLogoProps) {
  return (
    <span className={`brand-wordmark-lockup brand-wordmark-lockup--${size}`} translate="no">
      <svg
        className="brand-emblem"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="36" height="36" rx="10" fill="#F04B20" />
        <path
          d="M8.5 24.5V11.5H12.2L15.6 18.6L19 11.5H22.7V24.5H19.4V16.8L16.4 22.8H14.8L11.8 16.8V24.5H8.5Z"
          fill="#101114"
        />
        <path d="M25.6 11.5L23.2 18.5H26.4L24.2 24.5L30 16.5H26.8L28.8 11.5H25.6Z" fill="#F5F3EF" />
      </svg>

      <span className="brand-type">
        <span className="brand-type__name">
          MUSCLE <span className="brand-type__accent">DYNAMIC</span>
          {!compact && <span className="brand-type__gym"> GYM</span>}
        </span>
      </span>
    </span>
  );
}
