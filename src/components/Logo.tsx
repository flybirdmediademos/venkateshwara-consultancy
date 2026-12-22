import React from 'react';
import { SITE_CONFIG } from '../config/business';
import { useLanguage } from '../context/LanguageContext';

interface LogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  compact?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ variant = 'dark', showTagline = true, compact = false }) => {
  const { lang } = useLanguage();
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Minimal architectural / financial growth mark */}
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="44"
          height="44"
          rx="9"
          fill={isLight ? '#FFFFFF' : '#0B2341'}
        />
        <rect
          x="1.5"
          y="1.5"
          width="41"
          height="41"
          rx="7.5"
          stroke={isLight ? '#D4A853' : 'rgba(212,168,83,0.4)'}
          strokeWidth="1"
        />
        {/* Rising architectural pillars */}
        <rect x="10" y="23" width="4.2" height="11" rx="1" fill="#D4A853" />
        <rect x="17.2" y="18.5" width="4.2" height="15.5" rx="1" fill={isLight ? '#0B2341' : '#FFFFFF'} fillOpacity="0.92" />
        <rect x="24.4" y="21" width="4.2" height="13" rx="1" fill="#D4A853" />
        <rect x="31.6" y="13.5" width="4.2" height="20.5" rx="1" fill={isLight ? '#0B2341' : '#FFFFFF'} />
        {/* Growth line */}
        <path
          d="M9.5 19.5L18.5 12.5L26.5 16L35 9.5"
          stroke="#087F5B"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading font-bold tracking-tight ${compact ? 'text-[15px]' : 'text-[17px]'} ${
            isLight ? 'text-white' : 'text-navy'
          }`}
        >
          {lang === 'te' ? SITE_CONFIG.teluguName : SITE_CONFIG.companyName}
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium tracking-wide uppercase ${
              isLight ? 'text-gold' : 'text-emerald'
            }`}
          >
            {lang === 'te' ? SITE_CONFIG.teluguTagline : SITE_CONFIG.tagline}
          </span>
        )}
      </span>
    </span>
  );
};
