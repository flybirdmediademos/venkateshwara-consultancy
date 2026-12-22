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
    <section className="relative bg-navy text-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #FFFFFF 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className={`grid grid-cols-1 ${image ? 'lg:grid-cols-12 gap-8 items-center' : ''}`}>
          <div className={image ? 'lg:col-span-7' : 'max-w-3xl'}>
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-white/70">
              <Link to="/" className="hover:text-gold transition-colors">
                {t.nav.home}
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-white/40" aria-hidden="true" />
              <span className="text-gold font-medium">{breadcrumb}</span>
            </nav>
            <p className="text-xs font-semibold uppercase tracking-widest text-gold mb-2.5">
              {eyebrow}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight text-white">
              {title}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          </div>
          {image && (
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/15 shadow-elevated bg-navy-light">
                <img
                  src={image}
                  alt={imageAlt || title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
