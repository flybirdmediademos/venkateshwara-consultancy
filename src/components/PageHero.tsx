import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
  image?: string;
  imageAlt?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  image,
  imageAlt,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative bg-navy-dark text-white overflow-hidden border-b border-gold/25">
      {/* Subtle architectural background photo bleed when an image is provided */}
      {image && (
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src={image}
            alt=""
            className="w-full h-full object-cover opacity-[0.14] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy/95 to-navy/85" />
        </div>
      )}

      {/* Architectural grid + refined corner accent */}
      <div className="absolute inset-0 vc-hero-pattern pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-gold/10 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-28 left-1/4 w-72 h-72 rounded-full bg-emerald/15 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className={`grid grid-cols-1 ${image ? 'lg:grid-cols-12 gap-10 items-center' : ''}`}>
          <div className={image ? 'lg:col-span-7 min-w-0' : 'max-w-3xl'}>
            <nav
              aria-label="Breadcrumb"
              className="mb-5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-white/80"
            >
              <Link to="/" className="hover:text-gold transition-colors">
                {t.nav.home}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
              <span className="text-gold font-medium truncate max-w-[240px] sm:max-w-none">{breadcrumb}</span>
            </nav>

            <div className="flex items-center gap-3 mb-3">
              <span className="w-8 h-[2px] bg-gold rounded-full shrink-0" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </p>
            </div>

            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.15] tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-white/80 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>

          {image && (
            <div className="lg:col-span-5 min-w-0">
              <div className="relative">
                <div
                  className="hidden sm:block absolute -inset-2 rounded-2xl border border-gold/30 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/20 shadow-elevated bg-navy-light">
                  <img
                    src={image}
                    alt={imageAlt || title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom accent bar */}
      <div className="h-[3px] w-full bg-gradient-to-r from-gold via-emerald to-gold/40" aria-hidden="true" />
    </section>
  );
};
