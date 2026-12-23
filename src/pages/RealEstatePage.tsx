import React, { useState } from 'react';
import { Building2, KeyRound, Landmark, Map, MessageCircle, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, validateIndianMobile } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

export const RealEstatePage: React.FC = () => {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [propertyTypeIdx, setPropertyTypeIdx] = useState(0);
  const [budget, setBudget] = useState('');
  const [location, setLocation] = useState('Nandyal');
  const [details, setDetails] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const serviceIcons = [Building2, Map, KeyRound, Landmark];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = t.quickEnquiry.errName;
    if (!validateIndianMobile(mobile)) errs.mobile = t.quickEnquiry.errMobile;
    if (!location.trim()) errs.location = t.quickEnquiry.errLocation;
    if (!consent) errs.consent = t.quickEnquiry.errConsent;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const msg = [
      '*Real Estate & Property Enquiry – Venkateswara Consultancy*',
      '-----------------------------------------',
      `Full Name: ${fullName.trim()}`,
      `Mobile Number: ${mobile.trim()}`,
      `Property Interest: ${t.realEstate.propertyTypes[propertyTypeIdx] ?? t.realEstate.propertyTypes[0]}`,
      `Indicative Budget: ${budget.trim() || 'Not specified'}`,
      `Location / Area: ${location.trim()}`,
      `Details: ${details.trim() || 'Not specified'}`,
      '-----------------------------------------',
      'Submitted via website Real Estate Services page.',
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
        title="Real Estate Services in Nandyal | Residential & Open Plot Guidance"
        description="Residential property guidance, open plot enquiries, property purchase assistance and financing support in Nandyal, Andhra Pradesh."
        path="/real-estate"
      />

      <PageHero
        eyebrow={t.realEstate.eyebrow}
        title={t.realEstate.title}
        subtitle={t.realEstate.subtitle}
        breadcrumb={t.nav.realEstate}
        image="/images/banner-luxury-villa.jpg"
        imageAlt="Representative twilight photo of a modern luxury Indian residential villa"
      />

      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.realEstate.services.map((srv, idx) => {
              const Icon = serviceIcons[idx];
              return (
                <div key={srv.title} className="bg-white rounded-xl border border-line p-6 shadow-subtle">
                  <span className="w-10 h-10 rounded-lg bg-emerald-light text-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-heading text-base font-bold text-navy">{srv.title}</h2>
                  <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl overflow-hidden border border-line aspect-[16/10] bg-slate-100">
                <img
                  src="/images/open-plots.webp"
                  alt="Representative photo of residential open plots in an Indian development area"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl bg-gold-light/60 border border-gold/40 p-4 flex items-start gap-2.5 text-xs text-navy leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t.realEstate.honestNote}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-line shadow-card p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-heading text-xl font-bold text-navy mb-2">
                  {t.realEstate.formTitle}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="re-name" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.fullName} *
                    </label>
                    <input
                      id="re-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.quickEnquiry.fullNamePlaceholder}
                      className={inputClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="re-mobile" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.mobile} *
                    </label>
                    <input
                      id="re-mobile"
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
                    <label htmlFor="re-type" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.realEstate.propertyType}
                    </label>
                    <select
                      id="re-type"
                      value={propertyTypeIdx}
                      onChange={(e) => setPropertyTypeIdx(Number(e.target.value))}
                      className={inputClass()}
                    >
                      {t.realEstate.propertyTypes.map((pt, idx) => (
                        <option key={pt} value={idx}>{pt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="re-budget" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.realEstate.budget}
                    </label>
                    <input
                      id="re-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder={t.realEstate.budgetPlaceholder}
                      className={inputClass()}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="re-loc" className="block text-xs font-semibold text-navy mb-1.5">
                    {t.quickEnquiry.location} *
                  </label>
                  <input
                    id="re-loc"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.quickEnquiry.locationPlaceholder}
                    className={inputClass(Boolean(errors.location))}
                  />
                  {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
                </div>
                <div>
                  <label htmlFor="re-details" className="block text-xs font-semibold text-navy mb-1.5">
                    {t.realEstate.details}
                  </label>
                  <textarea
                    id="re-details"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={t.realEstate.detailsPlaceholder}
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
                  <span>{t.realEstate.submitProperty}</span>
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
