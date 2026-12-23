import React, { useState } from 'react';
import { Award, CheckCircle2, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, validateIndianMobile } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

export const ReferEarnPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [occupation, setOccupation] = useState('');
  const [location, setLocation] = useState('Nandyal');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = t.quickEnquiry.errName;
    if (!validateIndianMobile(mobile)) errs.mobile = t.quickEnquiry.errMobile;
    if (!occupation.trim()) errs.occupation = lang === 'te' ? 'దయచేసి మీ వృత్తిని నమోదు చేయండి.' : 'Please enter your occupation.';
    if (!location.trim()) errs.location = t.quickEnquiry.errLocation;
    if (!consent) errs.consent = t.quickEnquiry.errConsent;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const msg = [
      '*Referral Partner Enquiry (1% Programme) – Venkateswara Consultancy*',
      '-----------------------------------------',
      `Full Name: ${fullName.trim()}`,
      `Mobile Number: ${mobile.trim()}`,
      `Occupation: ${occupation.trim()}`,
      `Location: ${location.trim()}`,
      `Referral Details: ${details.trim() || 'Not specified'}`,
      '-----------------------------------------',
      'Note: Subject to confirmed referral programme terms and conditions.',
    ].join('\n');

    const url = buildWhatsAppUrl(msg);
    setWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputClass = (hasErr?: boolean) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-emerald/30 ${
      hasErr ? 'border-red-500' : 'border-line focus:border-emerald'
    }`;

  return (
    <>
      <SeoHead
        title="Refer & Earn | 1% Loan Referral Programme in Nandyal"
        description="Enquire about the Venkateswara Consultancy 1% Referral Programme in Nandyal. Refer individuals seeking loan guidance and learn about confirmed programme terms."
        path="/refer-and-earn"
      />

      <PageHero
        eyebrow={t.refer.eyebrow}
        title={t.refer.title}
        subtitle={t.refer.subtitle}
        breadcrumb={t.nav.refer}
        image="/images/referral-smartphone.webp"
        imageAlt="Representative photograph of an Indian professional using a smartphone for referral enquiries"
      />

      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Highlight Strip */}
          <div className="relative bg-navy-dark text-white rounded-2xl p-6 sm:p-10 border border-gold/30 shadow-elevated grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">
            <div className="absolute inset-0 vc-hero-pattern pointer-events-none" aria-hidden="true" />
            <div
              className="absolute right-6 -top-8 font-heading text-[160px] sm:text-[220px] font-black text-gold/[0.07] leading-none select-none pointer-events-none"
              aria-hidden="true"
            >
              1%
            </div>
            <div className="relative lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4" aria-hidden="true" />
                <span>{t.refer.badge}</span>
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                {t.refer.processTitle}
              </h2>
              <p className="text-sm text-white/75 leading-relaxed max-w-2xl">
                {t.refer.termsNote}
              </p>
            </div>
            <div className="relative lg:col-span-4 lg:text-right">
              <a
                href="#referral-form"
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg bg-gold hover:bg-gold-dark text-navy font-bold text-sm shadow-elevated transition-colors"
              >
                {t.refer.cta}
              </a>
            </div>
          </div>

          {/* 4-Step Process */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.refer.steps.map((step) => (
              <div key={step.num} className="bg-white rounded-xl border border-line p-6 shadow-subtle">
                <span className="inline-block font-heading text-2xl font-extrabold text-gold-dark mb-2">
                  {step.num}
                </span>
                <h3 className="font-heading text-base font-bold text-navy">{step.title}</h3>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Referral Form */}
          <div id="referral-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24">
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-line p-6 shadow-subtle space-y-3">
                <h3 className="font-heading text-lg font-bold text-navy">
                  {lang === 'te' ? 'ఎవరు నమోదు చేసుకోవచ్చు?' : 'Who Can Enquire?'}
                </h3>
                <ul className="space-y-2.5 text-sm text-ink">
                  {[
                    lang === 'te' ? 'రియల్ ఎస్టేట్ సలహాదారులు & బ్రోకర్లు' : 'Real estate advisors and consultants',
                    lang === 'te' ? 'చిన్న వ్యాపార యజమానులు & దుకాణదారులు' : 'Small business owners and local shopkeepers',
                    lang === 'te' ? 'బీమా సలహాదారులు & అకౌంటెంట్లు' : 'Insurance advisors and tax practitioners',
                    lang === 'te' ? 'అదనపు ఆదాయ అవకాశం కోరుకునే వ్యక్తులు' : 'Individuals interested in referring loan enquiries',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-gold-light/60 border border-gold/40 p-4 flex items-start gap-2.5 text-xs text-navy leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.refer.termsNote}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-line shadow-card p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-heading text-xl font-bold text-navy mb-2">{t.refer.formTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ref-name" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.fullName} *
                    </label>
                    <input
                      id="ref-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.quickEnquiry.fullNamePlaceholder}
                      className={inputClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="ref-mobile" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.mobile} *
                    </label>
                    <input
                      id="ref-mobile"
                      type="tel"
                      maxLength={10}
                      inputMode="numeric"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder={t.quickEnquiry.mobilePlaceholder}
                      className={inputClass(Boolean(errors.mobile))}
                    />
                    {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
                  </div>
                  <div>
                    <label htmlFor="ref-occ" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.refer.occupation} *
                    </label>
                    <input
                      id="ref-occ"
                      type="text"
                      value={occupation}
                      onChange={(e) => setOccupation(e.target.value)}
                      placeholder={t.refer.occupationPlaceholder}
                      className={inputClass(Boolean(errors.occupation))}
                    />
                    {errors.occupation && <p className="mt-1 text-xs text-red-600">{errors.occupation}</p>}
                  </div>
                  <div>
                    <label htmlFor="ref-loc" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.location} *
                    </label>
                    <input
                      id="ref-loc"
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder={t.quickEnquiry.locationPlaceholder}
                      className={inputClass(Boolean(errors.location))}
                    />
                    {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="ref-details" className="block text-xs font-semibold text-navy mb-1.5">
                    {t.refer.referralDetails}
                  </label>
                  <textarea
                    id="ref-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={t.refer.referralPlaceholder}
                    className={inputClass()}
                  />
                </div>
                <div>
                  <label className="flex items-start gap-2.5 text-xs text-muted leading-relaxed cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded border-line text-emerald focus:ring-emerald shrink-0"
                    />
                    <span>{t.quickEnquiry.consent}</span>
                  </label>
                  {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald hover:bg-emerald-dark text-white font-semibold py-3.5 text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{t.refer.submitReferral}</span>
                </button>

                {waUrl && (
                  <p role="status" className="text-xs text-emerald-dark bg-emerald-light border border-emerald/25 rounded-lg p-3">
                    {t.quickEnquiry.readyBanner}{' '}
                    <a href={waUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
                      {t.quickEnquiry.openAgain}
                    </a>
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
