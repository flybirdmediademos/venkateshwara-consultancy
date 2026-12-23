import React, { useState } from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl, validateIndianMobile } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { SeoHead, getLocalBusinessSchema } from '../components/SeoHead';

export const ContactPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [subjectIdx, setSubjectIdx] = useState(0);
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = t.quickEnquiry.errName;
    if (!validateIndianMobile(mobile)) errs.mobile = t.quickEnquiry.errMobile;
    if (!message.trim()) errs.message = lang === 'te' ? 'దయచేసి మీ సందేశాన్ని నమోదు చేయండి.' : 'Please enter your message.';
    if (!consent) errs.consent = t.quickEnquiry.errConsent;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const formatted = [
      '*General Enquiry – Venkateswara Consultancy*',
      '-----------------------------------------',
      `Full Name: ${fullName.trim()}`,
      `Mobile Number: ${mobile.trim()}`,
      `Subject: ${t.contact.subjects[subjectIdx] ?? t.contact.subjects[0]}`,
      `Message: ${message.trim()}`,
      '-----------------------------------------',
      'Submitted via website Contact page.',
    ].join('\n');

    const url = buildWhatsAppUrl(formatted);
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
        title="Contact Us | Venkateswara Consultancy, Tekke, Nandyal"
        description="Contact Venkateswara Consultancy in Tekke, Nandyal, Andhra Pradesh. Call +91 9959545192 or +91 8125242451, chat on WhatsApp, or email basireniramu@gmail.com."
        path="/contact"
        structuredData={getLocalBusinessSchema()}
      />

      <PageHero
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
        breadcrumb={t.nav.contact}
        image="/images/office-interior.webp"
        imageAlt="Representative photo of a sunlit modern financial consultancy office interior"
      />

      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Details Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white rounded-2xl border border-line p-6 shadow-subtle space-y-5">
                <div className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-lg bg-emerald-light text-emerald flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {t.contact.primaryPhone} &amp; {t.contact.secondaryPhone}
                    </p>
                    <a href={`tel:${SITE_CONFIG.primaryPhoneRaw}`} className="block font-heading text-lg font-bold text-navy hover:text-emerald mt-0.5">
                      {SITE_CONFIG.primaryPhone}
                    </a>
                    <a href={`tel:${SITE_CONFIG.secondaryPhoneRaw}`} className="block font-heading text-base font-semibold text-navy/85 hover:text-emerald">
                      {SITE_CONFIG.secondaryPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <span className="w-10 h-10 rounded-lg bg-emerald-light text-emerald flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {t.contact.emailLabel}
                    </p>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="block text-sm font-semibold text-navy hover:text-emerald break-all mt-0.5">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 pt-4 border-t border-line">
                  <span className="w-10 h-10 rounded-lg bg-emerald-light text-emerald flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                      {t.contact.addressLabel}
                    </p>
                    <p className="text-sm text-ink leading-relaxed mt-1">
                      {lang === 'te' ? SITE_CONFIG.address.teluguFull : SITE_CONFIG.address.full}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-line">
                  <a
                    href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-navy hover:bg-navy-light text-white text-xs font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.contact.clickToCall}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl('Hello Venkateswara Consultancy, I have an enquiry.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg bg-emerald hover:bg-emerald-dark text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t.contact.whatsappChat}</span>
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-line bg-white hover:bg-slate-50 text-navy text-xs font-semibold transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
                    <span>{t.contact.emailUs}</span>
                  </a>
                  <a
                    href={SITE_CONFIG.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-line bg-white hover:bg-slate-50 text-navy text-xs font-semibold transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-emerald" aria-hidden="true" />
                    <span>{t.contact.getDirections}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* General Enquiry Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-line shadow-card p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-heading text-xl font-bold text-navy mb-2">{t.contact.formTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.fullName} *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.quickEnquiry.fullNamePlaceholder}
                      className={inputClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-mobile" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.mobile} *
                    </label>
                    <input
                      id="c-mobile"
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
                </div>
                <div>
                  <label htmlFor="c-subject" className="block text-xs font-semibold text-navy mb-1.5">
                    {t.contact.subject}
                  </label>
                  <select
                    id="c-subject"
                    value={subjectIdx}
                    onChange={(e) => setSubjectIdx(Number(e.target.value))}
                    className={inputClass()}
                  >
                    {t.contact.subjects.map((sub, idx) => (
                      <option key={sub} value={idx}>{sub}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="c-msg" className="block text-xs font-semibold text-navy mb-1.5">
                    {t.contact.message} *
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.messagePlaceholder}
                    className={inputClass(Boolean(errors.message))}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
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
                  <span>{t.contact.sendBtn}</span>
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
