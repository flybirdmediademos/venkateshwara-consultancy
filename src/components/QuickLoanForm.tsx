import React, { useState } from 'react';
import { ExternalLink, MessageCircle, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  formatIndianNumberInput,
  validateIndianMobile,
} from '../config/business';
import { LOAN_SERVICES } from '../data/loans';
import { useLanguage } from '../context/LanguageContext';

interface QuickLoanFormProps {
  defaultLoanType?: string;
  defaultAmount?: string;
  compact?: boolean;
  headingOverride?: string;
}

export const QuickLoanForm: React.FC<QuickLoanFormProps> = ({
  defaultLoanType = '',
  defaultAmount = '',
  compact = false,
  headingOverride,
}) => {
  const { lang, t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [loanType, setLoanType] = useState(defaultLoanType);
  const [amount, setAmount] = useState(defaultAmount ? formatIndianNumberInput(defaultAmount) : '');
  const [employmentIdx, setEmploymentIdx] = useState(0);
  const [location, setLocation] = useState('Nandyal');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [lastWaUrl, setLastWaUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = t.quickEnquiry.errName;
    }
    if (!validateIndianMobile(mobile)) {
      nextErrors.mobile = t.quickEnquiry.errMobile;
    }
    if (!loanType) {
      nextErrors.loanType = t.quickEnquiry.errLoanType;
    }
    if (!amount.trim() || Number(amount.replace(/\D/g, '')) <= 0) {
      nextErrors.amount = t.quickEnquiry.errAmount;
    }
    if (!location.trim()) {
      nextErrors.location = t.quickEnquiry.errLocation;
    }
    if (!consent) {
      nextErrors.consent = t.quickEnquiry.errConsent;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const selectedEmployment =
      t.quickEnquiry.employmentOptions[employmentIdx] ?? t.quickEnquiry.employmentOptions[0];
    const message = [
      '*New Loan Enquiry – Venkateswara Consultancy*',
      '-----------------------------------------',
      `Full Name: ${fullName.trim()}`,
      `Mobile Number: ${mobile.trim()}`,
      `Loan Type: ${loanType}`,
      `Required Loan Amount: ₹${amount}`,
      `Employment Type: ${selectedEmployment}`,
      `Location: ${location.trim()}`,
      `Preferred Language: ${lang === 'te' ? 'Telugu (తెలుగు)' : 'English'}`,
      '-----------------------------------------',
      'Submitted via website enquiry form. (No sensitive KYC documents included.)',
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setLastWaUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputClass = (hasErr?: boolean) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald/30 ${
      hasErr ? 'border-red-500' : 'border-line hover:border-navy/30 focus:border-emerald'
    }`;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`bg-white rounded-2xl border border-line shadow-card ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'}`}
    >
      {headingOverride && (
        <h3 className="font-heading text-xl font-bold text-navy mb-2">{headingOverride}</h3>
      )}
      <div className="flex items-start gap-2 rounded-lg bg-slate-50 border border-line px-3.5 py-2.5 text-xs text-muted mb-5">
        <ShieldCheck className="w-4 h-4 text-emerald shrink-0 mt-0.5" aria-hidden="true" />
        <span>{t.quickEnquiry.securityNote}</span>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        {/* Full Name */}
        <div>
          <label htmlFor="qe-name" className="block text-xs font-semibold text-navy mb-1.5">
            {t.quickEnquiry.fullName} <span className="text-red-600">*</span>
          </label>
          <input
            id="qe-name"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) setErrors((p) => ({ ...p, fullName: '' }));
            }}
            placeholder={t.quickEnquiry.fullNamePlaceholder}
            className={inputClass(Boolean(errors.fullName))}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        {/* Mobile Number */}
        <div>
          <label htmlFor="qe-mobile" className="block text-xs font-semibold text-navy mb-1.5">
            {t.quickEnquiry.mobile} <span className="text-red-600">*</span>
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-line bg-slate-50 text-xs font-semibold text-navy">
              +91
            </span>
            <input
              id="qe-mobile"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value.replace(/\D/g, '').slice(0, 10));
                if (errors.mobile) setErrors((p) => ({ ...p, mobile: '' }));
              }}
              placeholder={t.quickEnquiry.mobilePlaceholder}
              className={`${inputClass(Boolean(errors.mobile))} rounded-l-none`}
              aria-invalid={Boolean(errors.mobile)}
            />
          </div>
          {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
        </div>

        {/* Loan Type */}
        <div>
          <label htmlFor="qe-loan-type" className="block text-xs font-semibold text-navy mb-1.5">
            {t.quickEnquiry.loanType} <span className="text-red-600">*</span>
          </label>
          <select
            id="qe-loan-type"
            value={loanType}
            onChange={(e) => {
              setLoanType(e.target.value);
              if (errors.loanType) setErrors((p) => ({ ...p, loanType: '' }));
            }}
            className={inputClass(Boolean(errors.loanType))}
            aria-invalid={Boolean(errors.loanType)}
          >
            <option value="">{t.quickEnquiry.selectLoanType}</option>
            {LOAN_SERVICES.map((loan) => (
              <option key={loan.slug} value={loan.titleEn}>
                {lang === 'te' ? loan.titleTe : loan.titleEn}
              </option>
            ))}
          </select>
          {errors.loanType && <p className="mt-1 text-xs text-red-600">{errors.loanType}</p>}
        </div>

        {/* Loan Amount */}
        <div>
          <label htmlFor="qe-amount" className="block text-xs font-semibold text-navy mb-1.5">
            {t.quickEnquiry.amount} <span className="text-red-600">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
              ₹
            </span>
            <input
              id="qe-amount"
              type="text"
              inputMode="numeric"
              value={amount}
              onChange={(e) => {
                setAmount(formatIndianNumberInput(e.target.value));
                if (errors.amount) setErrors((p) => ({ ...p, amount: '' }));
              }}
              placeholder={t.quickEnquiry.amountPlaceholder}
              className={`${inputClass(Boolean(errors.amount))} pl-7`}
              aria-invalid={Boolean(errors.amount)}
            />
          </div>
          {errors.amount && <p className="mt-1 text-xs text-red-600">{errors.amount}</p>}
        </div>

        {/* Employment Type */}
        <div>
          <label htmlFor="qe-emp" className="block text-xs font-semibold text-navy mb-1.5">
            {t.quickEnquiry.employmentType}
          </label>
          <select
            id="qe-emp"
            value={employmentIdx}
            onChange={(e) => setEmploymentIdx(Number(e.target.value))}
            className={inputClass()}
          >
            {t.quickEnquiry.employmentOptions.map((opt, idx) => (
              <option key={opt} value={idx}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label htmlFor="qe-location" className="block text-xs font-semibold text-navy mb-1.5">
            {t.quickEnquiry.location} <span className="text-red-600">*</span>
          </label>
          <input
            id="qe-location"
            type="text"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
              if (errors.location) setErrors((p) => ({ ...p, location: '' }));
            }}
            placeholder={t.quickEnquiry.locationPlaceholder}
            className={inputClass(Boolean(errors.location))}
            aria-invalid={Boolean(errors.location)}
          />
          {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
        </div>
      </div>

      {/* Consent */}
      <div className="mt-4">
        <label className="flex items-start gap-2.5 text-xs text-muted leading-relaxed cursor-pointer">
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) setErrors((p) => ({ ...p, consent: '' }));
            }}
            className="mt-0.5 w-4 h-4 rounded border-line text-emerald focus:ring-emerald shrink-0"
          />
          <span>{t.quickEnquiry.consent}</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-600">{errors.consent}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-lg bg-emerald hover:bg-emerald-dark text-white font-semibold py-3.5 px-5 text-sm shadow-subtle transition-colors"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{t.quickEnquiry.submit}</span>
      </button>

      <p className="mt-3 text-[11.5px] text-muted leading-relaxed text-center">
        {t.quickEnquiry.note}
      </p>

      {lastWaUrl && (
        <div
          role="status"
          className="mt-4 rounded-lg bg-emerald-light border border-emerald/25 p-3.5 text-xs text-navy space-y-2"
        >
          <p>{t.quickEnquiry.readyBanner}</p>
          <a
            href={lastWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-emerald hover:underline"
          >
            <span>{t.quickEnquiry.openAgain}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </form>
  );
};
