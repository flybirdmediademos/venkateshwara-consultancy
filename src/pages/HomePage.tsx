import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FileText,
  Landmark,
  MessageSquare,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/business';
import { LOAN_SERVICES } from '../data/loans';
import { useLanguage } from '../context/LanguageContext';
import { LoanIcon } from '../components/LoanIcon';
import { QuickLoanForm } from '../components/QuickLoanForm';
import { EmiCalculatorWidget } from '../components/EmiCalculatorWidget';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead, getLocalBusinessSchema } from '../components/SeoHead';

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();

  const photoLoans = LOAN_SERVICES.filter((l) => l.featured && l.image);
  const additionalLoans = LOAN_SERVICES.filter((l) => !l.featured || !l.image);

  const trustIcons = [Award, Building2, UserCheck, FileText];
  const stepIcons = [MessageSquare, FileSearch, ClipboardCheck, ShieldCheck];

  return (
    <>
      <SeoHead
        title="Venkateswara Consultancy | Loans & Jobs Services in Nandyal, Andhra Pradesh"
        description="Loan consultancy in Nandyal for home loans, personal loans, business loans, vehicle loans, agriculture loans, doctor & school funding loans, balance transfer, job consultancy, real estate enquiries and 1% referral programme. Led by B. Ramudu, MBA."
        path="/"
        structuredData={getLocalBusinessSchema()}
      />

      {/* 1. HOMEPAGE HERO */}
      <section className="relative bg-white border-b border-line overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light border border-gold/40 text-navy text-[11px] font-bold tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald" aria-hidden="true" />
                <span>{t.hero.label}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-navy leading-[1.14] tracking-tight">
                {t.hero.title}
              </h1>

              <p className="text-base sm:text-[17px] text-muted leading-relaxed max-w-xl">
                {t.hero.description}
              </p>

              <p className="font-telugu text-[17px] sm:text-lg font-semibold text-emerald-dark border-l-3 border-gold pl-3.5 py-0.5">
                {t.hero.teluguLine}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href="#quick-enquiry"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald hover:bg-emerald-dark text-white text-sm font-semibold shadow-subtle transition-colors"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-navy/20 bg-white hover:bg-slate-50 text-navy text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald" aria-hidden="true" />
                  <span>{t.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Right Visual */}
            <div className="lg:col-span-6 min-w-0 relative">
              <div className="relative rounded-2xl overflow-hidden border border-line shadow-elevated bg-slate-100 aspect-[4/3]">
                <img
                  src="/images/hero-consultation.webp"
                  alt={t.hero.heroImgAlt}
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy/60 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <span className="absolute bottom-3 right-3 text-[10px] text-white/85 bg-navy/55 backdrop-blur-[2px] px-2 py-0.5 rounded">
                  {t.hero.photoNote}
                </span>
              </div>

              {/* Subtle Info Cards (stacked <640px, 3-col 640-1023px, flexible wrap 1024-1279px, floating 1280px+) */}
              <div className="mt-4 flex flex-col sm:grid sm:grid-cols-3 lg:flex lg:flex-row lg:flex-wrap gap-2.5 xl:mt-0 xl:block">
                <div className="min-w-0 xl:absolute xl:top-6 xl:-left-6 bg-white rounded-xl border border-line shadow-card px-3.5 py-2.5 flex items-center gap-2.5">
                  <Landmark className="w-4 h-4 text-emerald shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-navy leading-tight">{t.hero.chip2}</span>
                </div>
                <div className="min-w-0 xl:absolute xl:-bottom-5 xl:left-5 bg-white rounded-xl border border-line shadow-card px-3.5 py-2.5 flex items-center gap-2.5">
                  <Award className="w-4 h-4 text-gold-dark shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold text-navy leading-tight">{t.hero.chip1}</span>
                </div>
                <div className="min-w-0 xl:absolute xl:-bottom-5 xl:right-5 bg-navy text-white rounded-xl border border-navy-light shadow-card px-3.5 py-2.5 flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold leading-tight">{t.hero.chip3}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST HIGHLIGHTS */}
      <section className="bg-surface border-b border-line py-10 lg:pt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.trust.map((item, idx) => {
              const Icon = trustIcons[idx];
              return (
                <div
                  key={item.title}
                  className="bg-white rounded-xl border border-line p-5 shadow-subtle flex items-start gap-3.5 hover:border-navy/20 transition-colors"
                >
                  <span className="w-10 h-10 rounded-lg bg-emerald-light text-emerald flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-heading text-sm font-bold text-navy leading-snug">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs text-muted leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. LOAN SERVICES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald mb-2">
                {t.loansSection.eyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight">
                {t.loansSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {t.loansSection.subtitle}
              </p>
            </div>
            <Link
              to="/loans"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald transition-colors shrink-0"
            >
              <span>{t.loansSection.viewAll}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Photographic Featured Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photoLoans.map((loan) => (
              <article
                key={loan.slug}
                className="group bg-white rounded-xl border border-line shadow-subtle hover:shadow-card hover:border-navy/20 overflow-hidden flex flex-col transition-all duration-200"
              >
                <Link to={`/loans/${loan.slug}`} className="block aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={loan.image}
                    alt={lang === 'te' ? loan.imageAltTe : loan.imageAltEn}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className="w-7 h-7 rounded-md bg-slate-100 text-navy flex items-center justify-center shrink-0">
                      <LoanIcon name={loan.iconName} className="w-3.5 h-3.5" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-navy leading-snug">
                      {lang === 'te' ? loan.titleTe : loan.titleEn}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-[13px] text-muted leading-relaxed flex-1">
                    {lang === 'te' ? loan.shortDescTe : loan.shortDescEn}
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-line flex items-center gap-2">
                    <Link
                      to={`/loans/${loan.slug}`}
                      className="flex-1 inline-flex items-center justify-center py-2 px-3 rounded-lg border border-line hover:border-navy/30 text-xs font-semibold text-navy transition-colors"
                    >
                      {t.loansSection.learnMore}
                    </Link>
                    <Link
                      to={`/loans/${loan.slug}#enquire`}
                      className="flex-1 inline-flex items-center justify-center py-2 px-3 rounded-lg bg-emerald hover:bg-emerald-dark text-xs font-semibold text-white transition-colors"
                    >
                      {t.loansSection.applyNow}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Additional Loan Categories Grid */}
          <div className="mt-12 pt-10 border-t border-line">
            <div className="mb-6">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-navy">
                {t.loansSection.otherTitle}
              </h3>
              <p className="mt-1.5 text-sm text-muted">{t.loansSection.otherSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {additionalLoans.map((loan) => (
                <div
                  key={loan.slug}
                  className="bg-surface rounded-xl border border-line hover:border-navy/25 hover:bg-white p-5 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <span className="w-9 h-9 rounded-lg bg-white border border-line text-navy flex items-center justify-center shrink-0">
                        <LoanIcon name={loan.iconName} className="w-4 h-4" />
                      </span>
                      <div>
                        <h4 className="font-heading text-sm sm:text-[15px] font-bold text-navy leading-snug">
                          {lang === 'te' ? loan.titleTe : loan.titleEn}
                        </h4>
                        <p className="mt-1.5 text-xs text-muted leading-relaxed">
                          {lang === 'te' ? loan.shortDescTe : loan.shortDescEn}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-4 text-xs font-semibold pl-12">
                    <Link to={`/loans/${loan.slug}`} className="text-navy hover:text-emerald transition-colors">
                      {t.loansSection.learnMore} →
                    </Link>
                    <Link to={`/loans/${loan.slug}#enquire`} className="text-emerald hover:underline">
                      {t.loansSection.applyNow}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. QUICK LOAN ENQUIRY */}
      <section id="quick-enquiry" className="py-16 sm:py-20 bg-surface border-y border-line scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald">
                {t.quickEnquiry.eyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy leading-tight">
                {t.quickEnquiry.title}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {t.quickEnquiry.subtitle}
              </p>
              <div className="rounded-xl overflow-hidden border border-line shadow-subtle aspect-[16/10] bg-slate-100">
                <img
                  src="/images/office-interior.webp"
                  alt={
                    lang === 'te'
                      ? 'చెక్క ఫర్నిచర్ మరియు సహజ వెలుతురుతో ఉన్న ఆధునిక ఆర్థిక కన్సల్టెన్సీ కార్యాలయ నమూనా చిత్రం'
                      : 'Representative photograph of a modern financial consultancy office interior with wooden desk and natural daylight'
                  }
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xs text-muted">
                {lang === 'te' ? SITE_CONFIG.address.teluguFull : SITE_CONFIG.address.full}
              </p>
            </div>
            <div className="lg:col-span-7">
              <QuickLoanForm />
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT SNAPSHOT & MD CARD */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald">
                {t.about.eyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight">
                {t.about.title}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{t.about.p1}</p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{t.about.p2}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {t.about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm font-medium text-navy">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-emerald transition-colors"
                >
                  <span>{lang === 'te' ? 'మా గురించి మరింత తెలుసుకోండి' : 'More About Our Consultancy'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-navy text-white rounded-2xl p-7 sm:p-8 border border-navy-light shadow-elevated relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full pointer-events-none" aria-hidden="true" />
                <p className="text-[11px] font-bold tracking-widest uppercase text-gold">
                  {t.about.mdCardLabel}
                </p>
                <div className="mt-5 flex items-center gap-4">
                  <div
                    className="w-16 h-16 rounded-xl bg-white/10 border border-gold/50 flex items-center justify-center font-heading text-xl font-bold text-gold shrink-0"
                    aria-hidden="true"
                  >
                    BR
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-bold text-white">
                      {SITE_CONFIG.managingDirector}
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5">{t.about.mdRole}</p>
                  </div>
                </div>
                <div className="mt-6 pt-5 border-t border-white/15 space-y-2.5 text-sm text-white/85">
                  <p className="flex items-center gap-2.5">
                    <Award className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{t.about.mdExp}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                    <span>{t.about.mdLocation}</span>
                  </p>
                </div>
                <p className="mt-5 text-[11px] text-white/55 italic">{t.about.mdDisclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-surface border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald mb-2">
              {t.howItWorks.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              {t.howItWorks.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted">{t.howItWorks.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {t.howItWorks.steps.map((step, idx) => {
              const Icon = stepIcons[idx];
              return (
                <div
                  key={step.num}
                  className="bg-white rounded-xl border border-line p-6 shadow-subtle relative flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-10 h-10 rounded-lg bg-navy text-gold flex items-center justify-center">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-2xl font-extrabold text-slate-200">
                      {step.num}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-bold text-navy leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. EMI CALCULATOR SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald mb-2">
                {t.emi.eyebrow}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
                {t.emi.title}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-muted">{t.emi.subtitle}</p>
            </div>
            <Link
              to="/emi-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-emerald shrink-0"
            >
              <span>{lang === 'te' ? 'పూర్తి కాలిక్యులేటర్ తెరవండి' : 'Open Full Calculator'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <EmiCalculatorWidget compact />
        </div>
      </section>

      {/* 8. BANKING INSTITUTIONS */}
      <section className="py-14 bg-surface border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-9">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald mb-2">
              {t.banks.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              {t.banks.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{t.banks.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SITE_CONFIG.bankingInstitutions.map((bank) => (
              <div
                key={bank.name}
                className="bg-white rounded-xl border border-line px-4 py-5 text-center shadow-subtle"
              >
                <p className="font-heading text-sm font-bold text-navy">{bank.name}</p>
                <p className="mt-1 text-[11px] text-muted">
                  {lang === 'te' ? bank.noteTe : bank.noteEn}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-[11.5px] text-muted max-w-3xl mx-auto">
            {t.banks.disclaimer}
          </p>
        </div>
      </section>

      {/* 9. REFER & EARN BANNER */}
      <section className="py-16 sm:py-20 bg-navy text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold tracking-wide uppercase">
                {t.refer.badge}
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
                {t.refer.title}
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
                {t.refer.subtitle}
              </p>
              <p className="text-xs text-white/65 leading-relaxed max-w-xl">
                {t.refer.termsNote}
              </p>
              <div className="pt-2">
                <Link
                  to="/refer-and-earn"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-bold text-sm transition-colors"
                >
                  <span>{t.refer.cta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-elevated aspect-[16/10] bg-navy-light">
                <img
                  src="/images/referral-smartphone.webp"
                  alt={
                    lang === 'te'
                      ? 'స్మార్ట్‌ఫోన్ ద్వారా రెఫరల్ విచారణలు పంపుతున్న భారతీయ నిపుణుడి నమూనా చిత్రం'
                      : 'Representative photograph of an Indian professional using a smartphone for referral enquiries'
                  }
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald mb-2">
              {t.faqSection.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy">
              {t.faqSection.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted">{t.faqSection.subtitle}</p>
          </div>
          <FaqAccordion items={t.faqSection.items} />
        </div>
      </section>
    </>
  );
};
