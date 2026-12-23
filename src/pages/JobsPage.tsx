import React, { useState } from 'react';
import { Briefcase, Compass, Headphones, MapPin, MessageCircle, ShieldCheck, UserCheck } from 'lucide-react';
import { buildWhatsAppUrl, validateIndianMobile } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

export const JobsPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [qualification, setQualification] = useState('');
  const [experienceIdx, setExperienceIdx] = useState(0);
  const [roleIdx, setRoleIdx] = useState(0);
  const [location, setLocation] = useState('Nandyal');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [waUrl, setWaUrl] = useState<string | null>(null);

  const serviceIcons = [Briefcase, Compass, Headphones, UserCheck, MapPin];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = t.quickEnquiry.errName;
    if (!validateIndianMobile(mobile)) errs.mobile = t.quickEnquiry.errMobile;
    if (!qualification.trim()) errs.qualification = lang === 'te' ? 'దయచేసి విద్యార్హత నమోదు చేయండి.' : 'Please enter your qualification.';
    if (!location.trim()) errs.location = t.quickEnquiry.errLocation;
    if (!consent) errs.consent = t.quickEnquiry.errConsent;
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const msg = [
      '*Job & Career Enquiry – Venkateswara Consultancy*',
      '-----------------------------------------',
      `Full Name: ${fullName.trim()}`,
      `Mobile Number: ${mobile.trim()}`,
      `Qualification: ${qualification.trim()}`,
      `Experience: ${t.jobs.experienceOptions[experienceIdx] ?? t.jobs.experienceOptions[0]}`,
      `Preferred Job Role: ${t.jobs.roleOptions[roleIdx] ?? t.jobs.roleOptions[0]}`,
      `Location: ${location.trim()}`,
      '-----------------------------------------',
      'Submitted via website Jobs & Careers page.',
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
        title="Jobs & Career Consultancy in Nandyal | Venkateswara Consultancy"
        description="Career guidance and job placement enquiry assistance in Nandyal for telecaller, receptionist, and field agent opportunities. Submit your enquiry via WhatsApp."
        path="/jobs"
      />

      <PageHero
        eyebrow={t.jobs.eyebrow}
        title={t.jobs.title}
        subtitle={t.jobs.subtitle}
        breadcrumb={t.nav.jobs}
        image="/images/banner-careers.jpg"
        imageAlt="Representative photo of confident young Indian graduates in a modern corporate atrium"
      />

      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.jobs.services.map((srv, idx) => {
              const Icon = serviceIcons[idx];
              return (
                <div key={srv.title} className="bg-white rounded-xl border border-line p-6 shadow-subtle">
                  <span className="w-10 h-10 rounded-lg bg-emerald-light text-emerald flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h2 className="font-heading text-base font-bold text-navy">{srv.title}</h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{srv.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl bg-gold-light/60 border border-gold/40 p-5 flex items-start gap-3 text-sm text-navy">
                <ShieldCheck className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">{t.jobs.honestNote}</p>
              </div>
              <div className="rounded-xl overflow-hidden border border-line aspect-[16/10] bg-slate-100">
                <img
                  src="/images/banner-careers.jpg"
                  alt="Representative photo of confident young Indian graduates in a modern corporate atrium"
                  loading="lazy"
                  className="w-full h-full object-cover object-[75%_25%]"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-2xl border border-line shadow-card p-6 sm:p-8 space-y-4"
              >
                <h2 className="font-heading text-xl font-bold text-navy mb-2">{t.jobs.formTitle}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="job-name" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.fullName} *
                    </label>
                    <input
                      id="job-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t.quickEnquiry.fullNamePlaceholder}
                      className={inputClass(Boolean(errors.fullName))}
                    />
                    {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                  </div>
                  <div>
                    <label htmlFor="job-mobile" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.mobile} *
                    </label>
                    <input
                      id="job-mobile"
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
                    <label htmlFor="job-qual" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.jobs.qualification} *
                    </label>
                    <input
                      id="job-qual"
                      type="text"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      placeholder={t.jobs.qualificationPlaceholder}
                      className={inputClass(Boolean(errors.qualification))}
                    />
                    {errors.qualification && <p className="mt-1 text-xs text-red-600">{errors.qualification}</p>}
                  </div>
                  <div>
                    <label htmlFor="job-exp" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.jobs.experience}
                    </label>
                    <select
                      id="job-exp"
                      value={experienceIdx}
                      onChange={(e) => setExperienceIdx(Number(e.target.value))}
                      className={inputClass()}
                    >
                      {t.jobs.experienceOptions.map((opt, idx) => (
                        <option key={opt} value={idx}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="job-role" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.jobs.preferredRole}
                    </label>
                    <select
                      id="job-role"
                      value={roleIdx}
                      onChange={(e) => setRoleIdx(Number(e.target.value))}
                      className={inputClass()}
                    >
                      {t.jobs.roleOptions.map((opt, idx) => (
                        <option key={opt} value={idx}>{opt}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="job-loc" className="block text-xs font-semibold text-navy mb-1.5">
                      {t.quickEnquiry.location} *
                    </label>
                    <input
                      id="job-loc"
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
                  <span>{t.jobs.submitJob}</span>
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
