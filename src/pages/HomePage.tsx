import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FileSearch,
  FileText,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/business';
import { LOAN_SERVICES } from '../data/loans';
import { useLanguage } from '../context/LanguageContext';
import { LoanIcon } from '../components/LoanIcon';
import { QuickLoanForm } from '../components/QuickLoanForm';
import { EmiCalculatorWidget } from '../components/EmiCalculatorWidget';
import { FaqAccordion } from '../components/FaqAccordion';
import { SeoHead, getLocalBusinessSchema } from '../components/SeoHead';

interface HeroSlide {
  id: string;
  image: string;
  imageAltEn: string;
  imageAltTe: string;
  tabNum: string;
  tabLabelEn: string;
  tabLabelTe: string;
  eyebrowEn: string;
  eyebrowTe: string;
  titleEn: string;
  titleTe: string;
  descEn: string;
  descTe: string;
  primaryCtaEn: string;
  primaryCtaTe: string;
  primaryHref: string;
  secondaryCtaEn: string;
  secondaryCtaTe: string;
  secondaryHref: string;
  objectPos?: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'home-loans',
    image: '/images/hero-family-villa.jpg',
    imageAltEn: 'Representative photo of a joyful South Indian family standing outside a modern luxury villa at twilight',
    imageAltTe: 'సాయంత్రపు వెలుగులో ఆధునిక విల్లా వెలుపల సంతోషంగా ఉన్న దక్షిణ భారతీయ కుటుంబం (నమూనా చిత్రం)',
    tabNum: '01',
    tabLabelEn: 'Home & Family Loans',
    tabLabelTe: 'గృహ & కుటుంబ రుణాలు',
    eyebrowEn: 'YOUR FINANCIAL GUIDANCE PARTNER',
    eyebrowTe: 'మీ ఆర్థిక మార్గదర్శక భాగస్వామి',
    titleEn: 'Your Dreams. Our Guidance. Your Financial Future.',
    titleTe: 'మీ కలలు. మా మార్గదర్శకత్వం. మీ ఆర్థిక భవిష్యత్తు.',
    descEn:
      'From owning your dream home to supporting family milestones, Venkateswara Consultancy helps you explore suitable financing options with personalised guidance and 5 years of banking experience.',
    descTe:
      'మీ కలల ఇంటిని సొంతం చేసుకోవడం నుండి కుటుంబ లక్ష్యాల వరకు, 5 ఏళ్ల బ్యాంకింగ్ అనుభవంతో తగిన రుణ ఎంపికలను అన్వేషించడంలో వెంకటేశ్వర కన్సల్టెన్సీ మీకు సహాయం చేస్తుంది.',
    primaryCtaEn: 'Apply for a Loan',
    primaryCtaTe: 'రుణం కోసం దరఖాస్తు చేయండి',
    primaryHref: '#quick-enquiry',
    secondaryCtaEn: 'Talk to Our Expert',
    secondaryCtaTe: 'మా నిపుణుడితో మాట్లాడండి',
    secondaryHref: `tel:${SITE_CONFIG.primaryPhoneRaw}`,
    objectPos: 'object-[68%_center]',
  },
  {
    id: 'business-loans',
    image: '/images/hero-business-growth.jpg',
    imageAltEn: 'Representative photo of a confident Indian entrepreneur in a navy blazer inside a modern dusk office',
    imageAltTe: 'ఆధునిక కార్యాలయంలో నేవీ బ్లేజర్ ధరించిన ఆత్మవిశ్వాసంతో ఉన్న భారతీయ వ్యాపారవేత్త (నమూనా చిత్రం)',
    tabNum: '02',
    tabLabelEn: 'Business & Professionals',
    tabLabelTe: 'వ్యాపార & నిపుణుల రుణాలు',
    eyebrowEn: 'BUSINESS & INSTITUTIONAL FUNDING',
    eyebrowTe: 'వ్యాపార & సంస్థాగత నిధులు',
    titleEn: 'Financial Guidance Built for Growing Enterprises.',
    titleTe: 'వృద్ధి చెందుతున్న వ్యాపారాల కోసం స్పష్టమైన ఆర్థిక మార్గదర్శకత్వం.',
    descEn:
      'Structured documentation support and multi-lender enquiry guidance for business loans, working capital, doctor clinic setups, and private school infrastructure funding across Nandyal.',
    descTe:
      'వ్యాపార రుణాలు, వర్కింగ్ క్యాపిటల్, డాక్టర్ క్లినిక్ మరియు ప్రైవేట్ పాఠశాల మౌలిక సదుపాయాల కోసం సరైన డాక్యుమెంటేషన్ మరియు రుణ మార్గదర్శకత్వం.',
    primaryCtaEn: 'Explore Loan Services',
    primaryCtaTe: 'రుణ సేవలను చూడండి',
    primaryHref: '/loans',
    secondaryCtaEn: 'Calculate EMI',
    secondaryCtaTe: 'EMI లెక్కించండి',
    secondaryHref: '/emi-calculator',
    objectPos: 'object-[65%_22%]',
  },
  {
    id: 'real-estate',
    image: '/images/banner-luxury-villa.jpg',
    imageAltEn: 'Representative architectural twilight photograph of a contemporary luxury Indian residence',
    imageAltTe: 'సాయంత్రపు వెలుగులో ఆధునిక భారతీయ నివాస విల్లా వాస్తు చిత్రం (నమూనా చిత్రం)',
    tabNum: '03',
    tabLabelEn: 'Property & Open Plots',
    tabLabelTe: 'ఆస్తి & ఓపెన్ ప్లాట్లు',
    eyebrowEn: 'REAL ESTATE & PROPERTY FINANCING',
    eyebrowTe: 'రియల్ ఎస్టేట్ & ఆస్తి రుణాలు',
    titleEn: 'Thoughtful Guidance for Homes, Plots & Property Loans.',
    titleTe: 'గృహాలు, ఓపెన్ ప్లాట్లు & ఆస్తి రుణాలకు నమ్మకమైన మార్గదర్శకత్వం.',
    descEn:
      'Whether buying a house, enquiring about open plots, or evaluating balance transfers and loan takeovers, get clear, realistic local guidance from our Nandyal advisory desk.',
    descTe:
      'ఇల్లు కొనుగోలు, ఓపెన్ ప్లాట్ విచారణలు లేదా బ్యాలెన్స్ ట్రాన్స్‌ఫర్ మరియు లోన్ టేకోవర్ కోసం నంద్యాల కార్యాలయం నుండి పారదర్శక మార్గదర్శకత్వం.',
    primaryCtaEn: 'Explore Real Estate',
    primaryCtaTe: 'రియల్ ఎస్టేట్ చూడండి',
    primaryHref: '/real-estate',
    secondaryCtaEn: 'Refer & Earn 1%',
    secondaryCtaTe: 'రెఫర్ & ఎర్న్ 1%',
    secondaryHref: '/refer-and-earn',
    objectPos: 'object-center',
  },
];

export const HomePage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const photoLoans = LOAN_SERVICES.filter((l) => l.featured && l.image);
  const additionalLoans = LOAN_SERVICES.filter((l) => !l.featured || !l.image);

  const trustIcons = [Award, Building2, UserCheck, FileText];
  const stepIcons = [MessageSquare, FileSearch, ClipboardCheck, ShieldCheck];

  const slide = HERO_SLIDES[activeSlide];
  const isInternalLink = (href: string) => href.startsWith('/') && !href.startsWith('/#');

  const heroWaUrl = buildWhatsAppUrl(
    lang === 'te'
      ? 'నమస్కారం వెంకటేశ్వర కన్సల్టెన్సీ, నాకు రుణ మార్గదర్శకత్వం కావాలి.'
      : 'Hello Venkateswara Consultancy, I would like personalised loan guidance.'
  );

  return (
    <>
      <SeoHead
        title="Venkateswara Consultancy | Loans & Jobs Services in Nandyal, Andhra Pradesh"
        description="Loan consultancy in Nandyal for home loans, personal loans, business loans, vehicle loans, agriculture loans, doctor & school funding loans, balance transfer, job consultancy, real estate enquiries and 1% referral programme. Led by B. Ramudu, MBA."
        path="/"
        structuredData={getLocalBusinessSchema()}
      />

      {/* 1. FULL-BLEED CINEMATIC MULTI-SLIDE HERO BANNER */}
      <section
        className="relative bg-navy-dark text-white overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-roledescription="carousel"
        aria-label="Featured Services Banner"
      >
        {/* Full-bleed cross-fading banner backgrounds */}
        <div className="relative min-h-[540px] sm:min-h-[580px] lg:min-h-[620px] flex flex-col justify-between">
          {HERO_SLIDES.map((s, idx) => (
            <div
              key={s.id}
              aria-hidden={idx !== activeSlide}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              <img
                src={s.image}
                alt={lang === 'te' ? s.imageAltTe : s.imageAltEn}
                loading={idx === 0 ? 'eager' : 'lazy'}
                className={`w-full h-full object-cover ${s.objectPos || 'object-center'}`}
              />
              {/* Crisp left-to-right editorial gradient scrim for sharp white headline contrast */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/88 sm:via-navy-dark/75 lg:via-navy-dark/55 to-navy-dark/20"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-navy-dark/25"
                aria-hidden="true"
              />
            </div>
          ))}

          {/* Main Slide Content */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-20 pb-8 flex-1 flex items-center">
            <div className="max-w-2xl space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-navy-dark/65 backdrop-blur-[2px] border border-gold/50 text-gold text-[11px] font-bold tracking-[0.18em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" aria-hidden="true" />
                <span>{lang === 'te' ? slide.eyebrowTe : slide.eyebrowEn}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-sm">
                {lang === 'te' ? slide.titleTe : slide.titleEn}
              </h1>

              <div className="vc-gold-rule w-32" aria-hidden="true" />

              <p className="text-sm sm:text-base lg:text-[17px] text-white/90 leading-relaxed max-w-xl drop-shadow-sm">
                {lang === 'te' ? slide.descTe : slide.descEn}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                {isInternalLink(slide.primaryHref) ? (
                  <Link
                    to={slide.primaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald hover:bg-emerald-dark text-white text-sm font-bold shadow-elevated transition-colors"
                  >
                    <span>{lang === 'te' ? slide.primaryCtaTe : slide.primaryCtaEn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <a
                    href={slide.primaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-emerald hover:bg-emerald-dark text-white text-sm font-bold shadow-elevated transition-colors"
                  >
                    <span>{lang === 'te' ? slide.primaryCtaTe : slide.primaryCtaEn}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                )}

                {isInternalLink(slide.secondaryHref) ? (
                  <Link
                    to={slide.secondaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/35 bg-navy-dark/50 hover:bg-white/15 backdrop-blur-[2px] text-white text-sm font-semibold transition-colors"
                  >
                    <span>{lang === 'te' ? slide.secondaryCtaTe : slide.secondaryCtaEn}</span>
                  </Link>
                ) : (
                  <a
                    href={slide.secondaryHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/35 bg-navy-dark/50 hover:bg-white/15 backdrop-blur-[2px] text-white text-sm font-semibold transition-colors"
                  >
                    <Phone className="w-4 h-4 text-gold" aria-hidden="true" />
                    <span>{lang === 'te' ? slide.secondaryCtaTe : slide.secondaryCtaEn}</span>
                  </a>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-white/85 pt-1">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                  <span>{t.hero.chip1}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                  <span>{lang === 'te' ? SITE_CONFIG.teluguBranch : SITE_CONFIG.branch}</span>
                </span>
                <span className="text-white/60 text-[11px]">{t.hero.photoNote}</span>
              </div>
            </div>
          </div>

          {/* Bottom Editorial Slide Switcher Tabs & Arrows */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-16">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/15 pt-4">
              <div className="grid grid-cols-3 gap-2 sm:gap-5 flex-1 max-w-xl" role="tablist" aria-label="Hero banner slides">
                {HERO_SLIDES.map((s, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveSlide(idx)}
                      className={`text-left pt-2 border-t-2 transition-colors ${
                        isActive
                          ? 'border-gold text-white'
                          : 'border-white/25 text-white/65 hover:text-white/90 hover:border-white/50'
                      }`}
                    >
                      <span className={`block text-[11px] font-bold tracking-wider ${isActive ? 'text-gold' : 'text-white/50'}`}>
                        {s.tabNum}
                      </span>
                      <span className="block text-[11px] sm:text-xs font-semibold truncate mt-0.5">
                        {lang === 'te' ? s.tabLabelTe : s.tabLabelEn}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Previous banner slide"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
                  className="w-9 h-9 rounded-full border border-white/30 bg-navy-dark/50 hover:bg-gold hover:border-gold hover:text-navy flex items-center justify-center text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next banner slide"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="w-9 h-9 rounded-full border border-white/30 bg-navy-dark/50 hover:bg-gold hover:border-gold hover:text-navy flex items-center justify-center text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[3px] w-full bg-gradient-to-r from-gold via-emerald to-gold/40" aria-hidden="true" />
      </section>

      {/* 2. ELEVATED TRUST HIGHLIGHTS BAR */}
      <section className="relative z-10 bg-surface pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 lg:-mt-10">
          <div className="bg-white rounded-2xl border border-line shadow-elevated overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line">
              {t.trust.map((item, idx) => {
                const Icon = trustIcons[idx];
                return (
                  <div
                    key={item.title}
                    className="p-5 sm:p-6 flex items-start gap-3.5 hover:bg-slate-50/70 transition-colors"
                  >
                    <span className="w-11 h-11 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0 shadow-subtle">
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
        </div>
      </section>

      {/* 3. LOAN SERVICES SHOWCASE */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-[2px] bg-gold rounded-full" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald">
                  {t.loansSection.eyebrow}
                </p>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                {t.loansSection.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                {t.loansSection.subtitle}
              </p>
            </div>
            <Link
              to="/loans"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-navy/15 hover:border-emerald text-sm font-semibold text-navy hover:text-emerald transition-colors shrink-0"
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
                className="group bg-white rounded-2xl border border-line shadow-subtle hover:shadow-elevated hover:-translate-y-0.5 hover:border-gold/50 overflow-hidden flex flex-col transition-all duration-300"
              >
                <Link to={`/loans/${loan.slug}`} className="relative block aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={loan.image}
                    alt={lang === 'te' ? loan.imageAltTe : loan.imageAltEn}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy-dark/60 to-transparent pointer-events-none"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 w-8 h-8 rounded-lg bg-white/95 text-navy shadow-subtle flex items-center justify-center">
                    <LoanIcon name={loan.iconName} className="w-4 h-4" />
                  </span>
                </Link>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-heading text-base font-bold text-navy leading-snug mb-2">
                    {lang === 'te' ? loan.titleTe : loan.titleEn}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-muted leading-relaxed flex-1">
                    {lang === 'te' ? loan.shortDescTe : loan.shortDescEn}
                  </p>
                  <div className="mt-4 pt-3.5 border-t border-line flex items-center gap-2">
                    <Link
                      to={`/loans/${loan.slug}`}
                      className="flex-1 inline-flex items-center justify-center py-2 px-3 rounded-lg border border-line hover:border-navy/40 text-xs font-semibold text-navy transition-colors"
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
          <div className="mt-14 pt-10 border-t border-line">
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
                  className="group bg-surface rounded-xl border border-line hover:border-gold/60 hover:bg-white hover:shadow-card p-5 transition-all duration-200 flex flex-col justify-between"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="w-10 h-10 rounded-xl bg-white border border-line group-hover:bg-navy group-hover:text-gold group-hover:border-navy text-navy flex items-center justify-center shrink-0 transition-colors">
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
                  <div className="mt-4 flex items-center gap-4 text-xs font-semibold pl-[54px]">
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

      {/* 4. FULL-BLEED EXECUTIVE ADVISORY BOARDROOM BANNER */}
      <section className="relative bg-navy-dark text-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src="/images/banner-boardroom.jpg"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/88 to-navy-dark/35" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-gold rounded-full" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                  {lang === 'te' ? 'వ్యక్తిగత ఆర్థిక సలహా' : 'PERSONALISED CONSULTATION'}
                </p>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                {lang === 'te'
                  ? 'ఏ రుణం మీకు సరైనదో సందేహంగా ఉందా? మా నిపుణుడితో మాట్లాడండి.'
                  : 'Not Sure Which Loan Fits Your Goal? Speak Directly With Our Expert.'}
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                {lang === 'te'
                  ? '5 ఏళ్ల బ్యాంకింగ్ రంగ అనుభవంతో బి. రాముడు, MBA నాయకత్వంలో మీ డాక్యుమెంటేషన్ మరియు రుణ ఎంపికలపై స్పష్టమైన మార్గదర్శకత్వం.'
                  : 'Led by B. Ramudu, MBA with 5 years of managerial banking experience — get honest guidance on loan categories and document checklists before applying.'}
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-bold text-sm shadow-elevated transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{SITE_CONFIG.primaryPhone}</span>
              </a>
              <a
                href={heroWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/30 bg-navy-dark/55 hover:bg-white/15 text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold" aria-hidden="true" />
                <span>{lang === 'te' ? 'WhatsApp చాట్' : 'WhatsApp Chat'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. QUICK LOAN ENQUIRY */}
      <section id="quick-enquiry" className="py-16 sm:py-20 bg-surface border-b border-line scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[2px] bg-gold rounded-full" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald">
                  {t.quickEnquiry.eyebrow}
                </p>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                {t.quickEnquiry.title}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                {t.quickEnquiry.subtitle}
              </p>
              <div className="relative">
                <div
                  className="hidden sm:block absolute -inset-1.5 rounded-2xl border border-gold/30 pointer-events-none"
                  aria-hidden="true"
                />
                <div className="relative rounded-xl overflow-hidden border border-line shadow-card aspect-[16/10] bg-navy-dark">
                  <img
                    src="/images/banner-boardroom.jpg"
                    alt={
                      lang === 'te'
                        ? 'చెక్క ఫర్నిచర్ మరియు ఆధునిక లైటింగ్‌తో ఉన్న ప్రీమియం ఆర్థిక కన్సల్టెన్సీ కార్యాలయ నమూనా చిత్రం'
                        : 'Representative photograph of a luxury private financial consultancy boardroom'
                    }
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-white border border-line p-4 text-xs text-muted">
                <MapPin className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  {lang === 'te' ? SITE_CONFIG.address.teluguFull : SITE_CONFIG.address.full}
                </span>
              </div>
            </div>
            <div className="lg:col-span-7">
              <QuickLoanForm />
            </div>
          </div>
        </div>
      </section>

      {/* 6. DUAL EDITORIAL BANNERS — JOBS & REAL ESTATE */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Jobs Banner */}
            <div className="group relative rounded-2xl overflow-hidden bg-navy-dark text-white min-h-[320px] sm:min-h-[340px] flex flex-col justify-end p-7 sm:p-9 shadow-elevated border border-line">
              <img
                src="/images/banner-careers.jpg"
                alt={
                  lang === 'te'
                    ? 'ఆధునిక కార్యాలయంలో ఆత్మవిశ్వాసంతో ఉన్న యువ భారతీయ గ్రాడ్యుయేట్ల నమూనా చిత్రం'
                    : 'Representative photo of confident young Indian graduates in a modern corporate atrium'
                }
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-[75%_25%] opacity-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/80 to-navy-dark/20"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="relative space-y-3 max-w-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/50 text-gold text-[11px] font-bold uppercase tracking-wider">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.jobs.eyebrow}</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-white leading-tight">
                  {t.jobs.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  {lang === 'te'
                    ? 'టెలికాలర్, రిసెప్షనిస్ట్ మరియు ఫీల్డ్ ఏజెంట్ పాత్రలకు కెరీర్ మార్గదర్శకత్వం మరియు ఉద్యోగ విచారణ సహాయం.'
                    : 'Career guidance and enquiry registration for telecaller, receptionist, and field agent opportunities in Nandyal.'}
                </p>
                <div className="pt-1">
                  <Link
                    to="/jobs"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-navy hover:bg-gold transition-colors text-xs sm:text-sm font-bold shadow-card"
                  >
                    <span>{lang === 'te' ? 'ఉద్యోగ సేవలను చూడండి' : 'Explore Jobs & Careers'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Real Estate Banner */}
            <div className="group relative rounded-2xl overflow-hidden bg-navy-dark text-white min-h-[320px] sm:min-h-[340px] flex flex-col justify-end p-7 sm:p-9 shadow-elevated border border-line">
              <img
                src="/images/banner-luxury-villa.jpg"
                alt={
                  lang === 'te'
                    ? 'సాయంత్రపు వెలుగులో ఆధునిక నివాస విల్లా బాహ్య నమూనా చిత్రం'
                    : 'Representative twilight photo of a modern contemporary Indian residential villa'
                }
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/80 to-navy-dark/20"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-dark/90 via-transparent to-transparent"
                aria-hidden="true"
              />
              <div className="relative space-y-3 max-w-md">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 border border-gold/50 text-gold text-[11px] font-bold uppercase tracking-wider">
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.realEstate.eyebrow}</span>
                </div>
                <h3 className="font-heading text-2xl sm:text-[26px] font-extrabold text-white leading-tight">
                  {t.realEstate.title}
                </h3>
                <p className="text-sm text-white/85 leading-relaxed">
                  {lang === 'te'
                    ? 'నివాస ఇళ్లు, ఓపెన్ ప్లాట్లు, ఆస్తి కొనుగోలు మరియు గృహ రుణ సమన్వయంపై స్పష్టమైన మార్గదర్శకత్వం.'
                    : 'Guidance for residential property purchases, open plot enquiries, and connected home/plot financing support.'}
                </p>
                <div className="pt-1">
                  <Link
                    to="/real-estate"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gold text-navy hover:bg-gold-light transition-colors text-xs sm:text-sm font-bold shadow-card"
                  >
                    <span>{lang === 'te' ? 'రియల్ ఎస్టేట్ సేవలను చూడండి' : 'Explore Real Estate'}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ABOUT SNAPSHOT & EXECUTIVE MD CARD */}
      <section className="py-16 sm:py-20 bg-surface border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[2px] bg-gold rounded-full" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald">
                  {t.about.eyebrow}
                </p>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy tracking-tight">
                {t.about.title}
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{t.about.p1}</p>
              <p className="text-sm sm:text-base text-muted leading-relaxed">{t.about.p2}</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {t.about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm font-semibold text-navy bg-white rounded-xl border border-line px-3.5 py-3 shadow-subtle">
                    <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy hover:bg-navy-light text-white text-sm font-semibold transition-colors"
                >
                  <span>{lang === 'te' ? 'మా గురించి మరింత తెలుసుకోండి' : 'More About Our Consultancy'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative bg-navy-dark text-white rounded-2xl p-7 sm:p-9 border border-gold/30 shadow-elevated overflow-hidden">
                <div className="absolute inset-0 vc-hero-pattern opacity-70 pointer-events-none" aria-hidden="true" />
                <div className="absolute top-0 right-0 w-40 h-40 bg-gold/15 rounded-bl-full pointer-events-none" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-gold">
                      {t.about.mdCardLabel}
                    </p>
                    <span className="w-8 h-[2px] bg-gold rounded-full" aria-hidden="true" />
                  </div>
                  <div className="mt-6 flex items-center gap-4">
                    <div
                      className="w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-gold/25 to-white/5 border-2 border-gold/60 flex items-center justify-center font-heading text-2xl font-extrabold text-gold shrink-0 shadow-card"
                      aria-hidden="true"
                    >
                      BR
                    </div>
                    <div>
                      <h3 className="font-heading text-2xl font-bold text-white">
                        {SITE_CONFIG.managingDirector}
                      </h3>
                      <p className="text-xs text-white/80 mt-0.5">{t.about.mdRole}</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-5 border-t border-white/15 space-y-3 text-sm text-white/85">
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
        </div>
      </section>

      {/* 8. HOW IT WORKS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald mb-2">
              {t.howItWorks.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy">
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
                  className="bg-surface hover:bg-white rounded-2xl border border-line hover:border-gold/50 hover:shadow-card p-6 transition-all duration-200 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="w-11 h-11 rounded-xl bg-navy text-gold flex items-center justify-center shadow-subtle">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-3xl font-extrabold text-gold/40">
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

      {/* 9. EMI CALCULATOR SECTION */}
      <section className="py-16 sm:py-20 bg-surface border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-[2px] bg-gold rounded-full" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald">
                  {t.emi.eyebrow}
                </p>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy">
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

      {/* 10. BANKING INSTITUTIONS */}
      <section className="py-14 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald mb-2">
              {t.banks.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-navy">
              {t.banks.title}
            </h2>
            <p className="mt-2 text-sm text-muted">{t.banks.subtitle}</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {SITE_CONFIG.bankingInstitutions.map((bank) => (
              <div
                key={bank.name}
                className="bg-surface hover:bg-white rounded-xl border border-line hover:border-gold/50 px-4 py-6 text-center shadow-subtle transition-all"
              >
                <span className="inline-flex w-10 h-10 rounded-full bg-navy/5 text-navy font-heading font-extrabold text-xs items-center justify-center mb-2.5 border border-line">
                  {bank.short}
                </span>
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

      {/* 11. FULL-BLEED FLAGSHIP REFER & EARN BANNER */}
      <section className="relative py-20 sm:py-24 bg-navy-dark text-white overflow-hidden border-y border-gold/25">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <img
            src="/images/banner-referral.jpg"
            alt=""
            loading="lazy"
            className="w-full h-full object-cover object-[72%_25%] opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy-dark/88 sm:via-navy-dark/75 to-navy-dark/20" />
        </div>
        <div
          className="absolute right-6 bottom-0 font-heading text-[160px] sm:text-[230px] font-black text-gold/[0.08] leading-none select-none pointer-events-none"
          aria-hidden="true"
        >
          1%
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-5">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 border border-gold/50 text-gold text-xs font-bold tracking-[0.15em] uppercase">
              <Award className="w-4 h-4" aria-hidden="true" />
              <span>{t.refer.badge}</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-tight">
              {t.refer.title}
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              {t.refer.subtitle}
            </p>

            {/* Compact 4-step preview pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
              {t.refer.steps.map((s) => (
                <div key={s.num} className="rounded-xl bg-navy-dark/65 backdrop-blur-[2px] border border-white/15 p-3">
                  <span className="text-[11px] font-bold text-gold">{s.num}</span>
                  <p className="text-xs font-semibold text-white mt-0.5 leading-snug">{s.title}</p>
                </div>
              ))}
            </div>

            <p className="text-xs text-white/70 leading-relaxed max-w-xl">
              {t.refer.termsNote}
            </p>
            <div className="pt-1">
              <Link
                to="/refer-and-earn"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-bold text-sm shadow-elevated transition-colors"
              >
                <span>{t.refer.cta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald mb-2">
              {t.faqSection.eyebrow}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-extrabold text-navy">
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
