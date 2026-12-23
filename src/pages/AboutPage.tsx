import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Building2, CheckCircle2, ArrowRight, ShieldCheck, Globe2, FileCheck2 } from 'lucide-react';
import { SITE_CONFIG } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { SeoHead, getLocalBusinessSchema } from '../components/SeoHead';

export const AboutPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const principleIcons = [ShieldCheck, Globe2, FileCheck2];

  return (
    <>
      <SeoHead
        title="About Us | Venkateswara Consultancy, Nandyal"
        description="Learn about Venkateswara Consultancy in Nandyal, Andhra Pradesh, led by Managing Director B. Ramudu, MBA with 5 years of managerial banking experience."
        path="/about"
        structuredData={getLocalBusinessSchema()}
      />

      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.p1}
        breadcrumb={t.nav.about}
        image="/images/office-interior.webp"
        imageAlt="Representative modern financial consultancy office interior with wooden desk and natural daylight"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                {lang === 'te' ? 'మా ప్రస్థానం & సేవా విధానం' : 'Our Purpose & Approach'}
              </h2>
              <p className="text-base text-muted leading-relaxed">{t.about.p1}</p>
              <p className="text-base text-muted leading-relaxed">{t.about.p2}</p>
              <p className="text-base text-muted leading-relaxed">{t.about.p3}</p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {t.about.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 p-3.5 rounded-xl bg-surface border border-line"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
                    <span className="text-sm font-medium text-navy">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative bg-navy-dark text-white rounded-2xl p-8 border border-gold/30 shadow-elevated space-y-6 overflow-hidden">
                <div className="absolute inset-0 vc-hero-pattern opacity-60 pointer-events-none" aria-hidden="true" />
                <div className="relative space-y-6">
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-gold">
                    {t.about.mdCardLabel}
                  </p>
                  <div className="flex items-center gap-4">
                    <div
                      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold/25 to-white/5 border-2 border-gold/60 flex items-center justify-center font-heading text-2xl font-extrabold text-gold shrink-0"
                      aria-hidden="true"
                    >
                      BR
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {SITE_CONFIG.managingDirector}
                      </h3>
                      <p className="text-sm text-white/80 mt-1">{t.about.mdRole}</p>
                    </div>
                  </div>
                  <div className="space-y-3 pt-4 border-t border-white/15 text-sm text-white/85">
                    <p className="flex items-center gap-3">
                      <Award className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                      <span>{t.about.mdExp}</span>
                    </p>
                    <p className="flex items-center gap-3">
                      <Building2 className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                      <span>{lang === 'te' ? SITE_CONFIG.address.teluguFull : SITE_CONFIG.address.full}</span>
                    </p>
                  </div>
                  <p className="text-[11px] text-white/55 italic">{t.about.mdDisclaimer}</p>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gold hover:bg-gold-dark text-navy font-bold py-3 text-sm transition-colors"
                  >
                    <span>{t.nav.contact}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-surface border-t border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy text-center mb-10">
            {t.about.missionTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.about.principles.map((p, idx) => {
              const Icon = principleIcons[idx];
              return (
                <div key={p.title} className="bg-white rounded-2xl border border-line p-6 shadow-subtle">
                  <span className="w-11 h-11 rounded-xl bg-emerald-light text-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
