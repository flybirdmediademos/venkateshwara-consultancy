import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../config/business';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();

  const keyLoans = [
    { slug: 'home-loans', en: 'Home Loans', te: 'గృహ రుణాలు' },
    { slug: 'personal-loans', en: 'Personal Loans', te: 'వ్యక్తిగత రుణాలు' },
    { slug: 'business-loans', en: 'Business Loans', te: 'వ్యాపార రుణాలు' },
    { slug: 'vehicle-loans', en: 'Vehicle Loans', te: 'వాహన రుణాలు' },
    { slug: 'agriculture-loans', en: 'Agriculture Loans', te: 'వ్యవసాయ రుణాలు' },
    { slug: 'doctor-loans', en: 'Doctor Loans', te: 'డాక్టర్ లోన్స్' },
    { slug: 'school-funding-loans', en: 'School Funding Loans', te: 'పాఠశాల నిధుల రుణాలు' },
    { slug: 'open-plot-loans', en: 'Open Plot Loans', te: 'ఓపెన్ ప్లాట్ రుణాలు' },
  ];

  return (
    <footer className="bg-navy text-white pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Logo variant="light" />
            <p className="text-sm text-white/75 leading-relaxed">{t.footer.aboutText}</p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-white/10 border border-white/10 text-xs text-gold font-medium">
              <span>{lang === 'te' ? SITE_CONFIG.teluguBranch : SITE_CONFIG.branch}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li><Link to="/" className="hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link to="/loans" className="hover:text-white transition-colors">{t.nav.loans}</Link></li>
              <li><Link to="/emi-calculator" className="hover:text-white transition-colors">{t.nav.emiCalculator}</Link></li>
              <li><Link to="/refer-and-earn" className="hover:text-white transition-colors">{t.nav.refer}</Link></li>
              <li><Link to="/real-estate" className="hover:text-white transition-colors">{t.nav.realEstate}</Link></li>
              <li><Link to="/jobs" className="hover:text-white transition-colors">{t.nav.jobs}</Link></li>
            </ul>
          </div>

          {/* Key Loans */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              {t.footer.loanLinks}
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              {keyLoans.map((item) => (
                <li key={item.slug}>
                  <Link to={`/loans/${item.slug}`} className="hover:text-white transition-colors">
                    {lang === 'te' ? item.te : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
              {t.footer.careerContact}
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">
                  {lang === 'te' ? SITE_CONFIG.address.teluguFull : SITE_CONFIG.address.full}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <div className="flex flex-col">
                  <a href={`tel:${SITE_CONFIG.primaryPhoneRaw}`} className="hover:text-white transition-colors">
                    {SITE_CONFIG.primaryPhone}
                  </a>
                  <a href={`tel:${SITE_CONFIG.secondaryPhoneRaw}`} className="hover:text-white transition-colors">
                    {SITE_CONFIG.secondaryPhone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white transition-colors break-all">
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer Box */}
        <div className="mt-10 pt-6 border-t border-white/10">
          <p className="text-xs text-white/65 leading-relaxed max-w-4xl">
            <strong className="text-white/90 font-semibold">{t.footer.disclaimerLabel}</strong>{' '}
            {t.footer.disclaimerText}
          </p>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>
            © {year} {lang === 'te' ? SITE_CONFIG.teluguName : SITE_CONFIG.companyName}. {t.footer.copyright}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacy}
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
