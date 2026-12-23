import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOAN_CATEGORIES, LOAN_SERVICES, type LoanCategory } from '../data/loans';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { LoanIcon } from '../components/LoanIcon';
import { SeoHead } from '../components/SeoHead';

export const LoansPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<LoanCategory | 'all'>('all');

  const filtered =
    selectedCategory === 'all'
      ? LOAN_SERVICES
      : LOAN_SERVICES.filter((loan) => loan.category === selectedCategory);

  return (
    <>
      <SeoHead
        title="All Loan Services in Nandyal | Home, Personal, Business, Vehicle & More"
        description="Explore 16 loan consultancy and documentation assistance categories in Nandyal including Home Loans, Personal Loans, Business Loans, Vehicle Loans, Agriculture Loans, Doctor Loans, School Funding, Open Plot Loans and Balance Transfer."
        path="/loans"
      />

      <PageHero
        eyebrow={t.loansSection.eyebrow}
        title={t.loansSection.title}
        subtitle={t.loansSection.subtitle}
        breadcrumb={t.nav.loans}
        image="/images/hero-family-villa.jpg"
        imageAlt="Representative photo of a joyful South Indian family outside a modern villa"
      />

      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter loan categories">
            {LOAN_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors ${
                    active
                      ? 'bg-navy text-white border-navy'
                      : 'bg-white text-ink border-line hover:border-navy/30'
                  }`}
                >
                  {lang === 'te' ? cat.labelTe : cat.labelEn}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((loan) => (
              <article
                key={loan.slug}
                className="group bg-white rounded-xl border border-line shadow-subtle hover:shadow-card overflow-hidden flex flex-col transition-all"
              >
                {loan.image ? (
                  <Link to={`/loans/${loan.slug}`} className="block aspect-[16/10] bg-slate-100 overflow-hidden">
                    <img
                      src={loan.image}
                      alt={lang === 'te' ? loan.imageAltTe : loan.imageAltEn}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </Link>
                ) : (
                  <div className="px-6 pt-6 flex items-center gap-3">
                    <span className="w-11 h-11 rounded-xl bg-emerald-light text-emerald flex items-center justify-center">
                      <LoanIcon name={loan.iconName} className="w-5 h-5" />
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {lang === 'te' ? 'సహాయ విభాగం' : 'Consultancy Service'}
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-heading text-lg font-bold text-navy leading-snug">
                    {lang === 'te' ? loan.titleTe : loan.titleEn}
                  </h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed flex-1">
                    {lang === 'te' ? loan.shortDescTe : loan.shortDescEn}
                  </p>
                  <div className="mt-5 pt-4 border-t border-line flex items-center gap-2.5">
                    <Link
                      to={`/loans/${loan.slug}`}
                      className="flex-1 inline-flex items-center justify-center py-2.5 px-3 rounded-lg border border-line hover:border-navy/30 text-xs font-semibold text-navy transition-colors"
                    >
                      {t.loansSection.learnMore}
                    </Link>
                    <Link
                      to={`/loans/${loan.slug}#enquire`}
                      className="flex-1 inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-emerald hover:bg-emerald-dark text-xs font-semibold text-white transition-colors"
                    >
                      {t.loansSection.applyNow}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-xs text-muted text-center max-w-3xl mx-auto">
            {t.footer.disclaimerText}
          </p>
        </div>
      </section>
    </>
  );
};
