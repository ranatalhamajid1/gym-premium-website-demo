import { SITE_CONFIG } from '../config/site';

interface BrandLogoProps {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Custom architectural forged-steel MD monogram + wordmark for MUSCLE DYNAMIC GYM.
 * Wrapped with translate="no" per Web Interface Guidelines so auto-translation
 * never corrupts the client brand name.
 */
export function BrandLogo({ compact = false, size = 'md' }: BrandLogoProps) {
  return (
    <span className={`brand-lockup brand-lockup--${size}`} translate="no">
      <svg
        className="brand-mark"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="4"
          fill="#101216"
          stroke="rgba(244,241,234,0.24)"
          strokeWidth="2"
        />
        <path
          d="M9 45V17H15.5L21 29.5L26.5 17H33V45H27.5V28L22.2 39.2H19.8L14.5 28V45H9Z"
          fill="#F4F1EA"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M37.5 17H47.5C52.5 17 55.5 20.2 55.5 25.5V36.5C55.5 41.8 52.5 45 47.5 45H37.5V17ZM43.5 22.5V39.5H47C48.9 39.5 49.8 38.4 49.8 36V26C49.8 23.6 48.9 22.5 47 22.5H43.5Z"
          fill="#FF5500"
        />
        <rect x="9" y="49.5" width="46.5" height="3.5" fill="#FF5500" />
      </svg>

      <span className="brand-wordmark">
        <span className="brand-wordmark__primary">
          {compact ? SITE_CONFIG.brand.shortName : SITE_CONFIG.brand.name}
        </span>
        {!compact && (
          <span className="brand-wordmark__sub">STRENGTH · PERFORMANCE</span>
        )}
      </span>
    </span>
  );
}
