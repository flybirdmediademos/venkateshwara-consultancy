import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calculator, CheckCircle2, FileText, ShieldAlert } from 'lucide-react';
import { LOAN_SERVICES } from '../data/loans';
import { SITE_CONFIG } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { QuickLoanForm } from '../components/QuickLoanForm';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead } from '../components/SeoHead';

export const LoanDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { lang, t } = useLanguage();

  const loan = LOAN_SERVICES.find((l) => l.slug === slug);
  if (!loan) {
    return <Navigate to="/loans" replace />;
  }

  const title = lang === 'te' ? loan.titleTe : loan.titleEn;
  const overview = lang === 'te' ? loan.overviewTe : loan.overviewEn;
  const benefits = lang === 'te' ? loan.benefitsTe : loan.benefitsEn;
  const eligibility = lang === 'te' ? loan.eligibilityTe : loan.eligibilityEn;
  const documents = lang === 'te' ? loan.documentsTe : loan.documentsEn;
  const faqs = loan.faqs.map((f) => ({
    q: lang === 'te' ? f.qTe : f.qEn,
    a: lang === 'te' ? f.aTe : f.aEn,
  }));

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${loan.titleEn} Assistance in Nandyal`,
    description: loan.shortDescEn,
    areaServed: 'Nandyal, Andhra Pradesh',
    provider: {
      '@type': 'FinancialService',
      name: SITE_CONFIG.companyName,
      telephone: SITE_CONFIG.primaryPhoneRaw,
    },
  };

  return (
    <>
      <SeoHead
        title={`${loan.titleEn} in Nandyal | Assistance & Guidance`}
        description={`${loan.shortDescEn} Personalised documentation assistance from Venkateswara Consultancy, Nandyal.`}
        path={`/loans/${loan.slug}`}
        structuredData={serviceSchema}
      />

      <PageHero
        eyebrow={t.loansSection.eyebrow}
        title={title}
        subtitle={lang === 'te' ? loan.shortDescTe : loan.shortDescEn}
        breadcrumb={title}
        image={loan.image}
        imageAlt={lang === 'te' ? loan.imageAltTe : loan.imageAltEn}
      />

      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/loans"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-emerald transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.common.backToLoans}</span>
            </Link>
            <Link
              to="/emi-calculator"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-line bg-white hover:border-navy/30 text-xs font-semibold text-navy transition-colors"
            >
              <Calculator className="w-4 h-4 text-emerald" aria-hidden="true" />
              <span>{t.common.calculateEmi}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Details Content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Overview */}
              <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-subtle">
                <h2 className="font-heading text-xl font-bold text-navy mb-3">
                  {t.common.overview}
                </h2>
                <p className="text-sm sm:text-base text-muted leading-relaxed">{overview}</p>
              </div>

              {/* Potential Benefits */}
              <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-subtle">
                <h2 className="font-heading text-xl font-bold text-navy mb-4">
                  {t.common.potentialBenefits}
                </h2>
                <ul className="space-y-3">
                  {benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3 text-sm text-ink">
                      <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-subtle">
                <h2 className="font-heading text-xl font-bold text-navy mb-4">
                  {t.common.eligibility}
                </h2>
                <ul className="space-y-3">
                  {eligibility.map((e) => (
                    <li key={e} className="flex items-start gap-3 text-sm text-ink">
                      <span className="w-2 h-2 rounded-full bg-gold shrink-0 mt-2" aria-hidden="true" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Indicative Documents */}
              <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-subtle">
                <h2 className="font-heading text-xl font-bold text-navy mb-4">
                  {t.common.documents}
                </h2>
                <ul className="space-y-3">
                  {documents.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-ink">
                      <FileText className="w-4 h-4 text-navy shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 rounded-lg bg-gold-light/60 border border-gold/40 p-3.5 flex items-start gap-2.5 text-xs text-navy">
                  <ShieldAlert className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{t.common.documentsNote}</span>
                </div>
              </div>

              {/* Application Process */}
              <div className="bg-white rounded-2xl border border-line p-6 sm:p-8 shadow-subtle">
                <h2 className="font-heading text-xl font-bold text-navy mb-5">
                  {t.common.applicationProcess}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {t.howItWorks.steps.map((step) => (
                    <div key={step.num} className="rounded-xl bg-surface border border-line p-4">
                      <span className="text-xs font-extrabold text-emerald">{step.num}</span>
                      <h3 className="mt-1 font-heading text-sm font-bold text-navy">{step.title}</h3>
                      <p className="mt-1 text-xs text-muted leading-relaxed">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQs */}
              {faqs.length > 0 && (
                <div>
                  <h2 className="font-heading text-xl font-bold text-navy mb-4">
                    {t.common.serviceFaqs}
                  </h2>
                  <FaqAccordion items={faqs} />
                </div>
              )}
            </div>

            {/* Sticky Enquiry Sidebar */}
            <aside id="enquire" className="lg:col-span-5 lg:sticky lg:top-28 scroll-mt-28">
              <QuickLoanForm
                key={loan.slug}
                defaultLoanType={loan.titleEn}
                compact
                headingOverride={t.common.enquireService}
              />
              <p className="mt-4 text-[11.5px] text-muted leading-relaxed">
                {t.footer.disclaimerText}
              </p>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};
