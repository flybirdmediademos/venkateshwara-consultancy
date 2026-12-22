import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/business';
import { LOAN_SERVICES } from '../data/loans';
import { useLanguage } from '../context/LanguageContext';
import { Logo } from './Logo';
import { LoanIcon } from './LoanIcon';

export const Header: React.FC = () => {
  const { lang, setLang, t } = useLanguage();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownPinned, setDropdownPinned] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileLoansOpen, setMobileLoansOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setDropdownOpen(false);
    setDropdownPinned(false);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
        setDropdownPinned(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setDropdownPinned(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
      isActive
        ? 'text-navy bg-slate-100'
        : 'text-ink/85 hover:text-navy hover:bg-slate-50'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Utility Bar */}
      <div className="bg-navy text-white/90 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span className="truncate">{lang === 'te' ? SITE_CONFIG.teluguBranch : SITE_CONFIG.branch}</span>
            </span>
            <a
              href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-gold transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.email}</span>
            </a>
          </div>

          {/* Language Switcher */}
          <div className="inline-flex items-center gap-1 shrink-0" role="group" aria-label="Language selection">
            <Globe className="w-3.5 h-3.5 text-gold mr-0.5" aria-hidden="true" />
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                lang === 'en' ? 'bg-gold text-navy' : 'text-white/80 hover:text-white'
              }`}
              aria-pressed={lang === 'en'}
            >
              English
            </button>
            <span className="text-white/30" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => setLang('te')}
              className={`px-2 py-0.5 rounded text-[11px] font-semibold font-telugu transition-colors ${
                lang === 'te' ? 'bg-gold text-navy' : 'text-white/80 hover:text-white'
              }`}
              aria-pressed={lang === 'te'}
            >
              తెలుగు
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`bg-white/95 backdrop-blur-sm border-b border-line transition-shadow duration-200 ${
          scrolled ? 'shadow-card' : 'shadow-subtle'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <Link to="/" className="shrink-0 focus-visible:rounded-lg" aria-label="Venkateswara Consultancy Home">
            <Logo compact={false} />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              {t.nav.about}
            </NavLink>

            {/* Structured Loans Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => {
                setDropdownOpen(true);
              }}
              onMouseLeave={() => {
                if (!dropdownPinned) {
                  setDropdownOpen(false);
                }
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (dropdownOpen && !dropdownPinned) {
                    // Hover opened it — first click pins it open instead of closing
                    setDropdownPinned(true);
                    return;
                  }
                  const next = !dropdownOpen;
                  setDropdownOpen(next);
                  setDropdownPinned(next);
                }}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                  location.pathname.startsWith('/loans')
                    ? 'text-navy bg-slate-100'
                    : 'text-ink/85 hover:text-navy hover:bg-slate-50'
                }`}
              >
                <span>{t.nav.loans}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${dropdownOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>

              {dropdownOpen && (
                <div
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[720px] max-w-[92vw]"
                  role="menu"
                >
                  <div className="bg-white rounded-xl border border-line shadow-elevated p-5">
                    <div className="flex items-center justify-between pb-3 mb-3 border-b border-line">
                      <span className="text-xs font-semibold tracking-wider uppercase text-muted">
                        {t.nav.quickCategories}
                      </span>
                      <Link
                        to="/loans"
                        className="text-xs font-semibold text-emerald hover:text-emerald-dark transition-colors"
                      >
                        {t.nav.allLoanServices} →
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5">
                      {LOAN_SERVICES.map((loan) => (
                        <Link
                          key={loan.slug}
                          to={`/loans/${loan.slug}`}
                          role="menuitem"
                          className="group flex items-start gap-2 p-2 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <span className="mt-0.5 w-7 h-7 rounded-md bg-slate-100 group-hover:bg-emerald-light text-navy group-hover:text-emerald flex items-center justify-center shrink-0 transition-colors">
                            <LoanIcon name={loan.iconName} className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[12.5px] font-medium leading-snug text-ink group-hover:text-navy">
                            {lang === 'te' ? loan.titleTe : loan.titleEn}
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-xs">
                      <Link
                        to="/emi-calculator"
                        className="font-medium text-navy hover:text-emerald transition-colors"
                      >
                        {t.nav.emiCalculator} →
                      </Link>
                      <Link
                        to="/real-estate"
                        className="font-medium text-navy hover:text-emerald transition-colors"
                      >
                        {t.nav.realEstate} →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/jobs" className={navLinkClass}>
              {t.nav.jobs}
            </NavLink>
            <NavLink to="/refer-and-earn" className={navLinkClass}>
              {t.nav.refer}
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              {t.nav.contact}
            </NavLink>
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/#quick-enquiry"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-emerald hover:bg-emerald-dark text-white text-sm font-semibold shadow-subtle transition-colors whitespace-nowrap"
            >
              {t.nav.applyNow}
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line text-navy hover:bg-slate-50 transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="fixed inset-0 bg-navy/50 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed right-0 top-0 bottom-0 w-[86%] max-w-sm bg-white shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 h-16 border-b border-line shrink-0">
              <Logo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="w-9 h-9 rounded-lg border border-line flex items-center justify-center text-navy hover:bg-slate-50"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-1">
              {[
                { to: '/', label: t.nav.home, end: true },
                { to: '/about', label: t.nav.about },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-lg text-[15px] font-medium ${
                      isActive ? 'bg-slate-100 text-navy font-semibold' : 'text-ink hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Expandable Loans List */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileLoansOpen((v) => !v)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[15px] font-medium text-ink hover:bg-slate-50"
                  aria-expanded={mobileLoansOpen}
                >
                  <span>{t.nav.loans}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted transition-transform ${mobileLoansOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {mobileLoansOpen && (
                  <div className="pl-3 pr-1 py-1 space-y-0.5 border-l-2 border-emerald/30 ml-4">
                    <Link
                      to="/loans"
                      className="block px-3 py-2 text-sm font-semibold text-emerald hover:bg-emerald-light/60 rounded-md"
                    >
                      {t.nav.allLoanServices}
                    </Link>
                    {LOAN_SERVICES.map((loan) => (
                      <Link
                        key={loan.slug}
                        to={`/loans/${loan.slug}`}
                        className="block px-3 py-1.5 text-sm text-muted hover:text-navy hover:bg-slate-50 rounded-md"
                      >
                        {lang === 'te' ? loan.titleTe : loan.titleEn}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { to: '/emi-calculator', label: t.nav.emiCalculator },
                { to: '/jobs', label: t.nav.jobs },
                { to: '/refer-and-earn', label: t.nav.refer },
                { to: '/real-estate', label: t.nav.realEstate },
                { to: '/contact', label: t.nav.contact },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-lg text-[15px] font-medium ${
                      isActive ? 'bg-slate-100 text-navy font-semibold' : 'text-ink hover:bg-slate-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            <div className="p-4 border-t border-line bg-slate-50 space-y-3 shrink-0">
              <Link
                to="/#quick-enquiry"
                className="w-full inline-flex items-center justify-center py-3 rounded-lg bg-emerald text-white font-semibold text-sm shadow-subtle"
              >
                {t.nav.applyNow}
              </Link>
              <a
                href={`tel:${SITE_CONFIG.primaryPhoneRaw}`}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-lg border border-line bg-white text-navy font-medium text-sm"
              >
                <Phone className="w-4 h-4 text-emerald" />
                {SITE_CONFIG.primaryPhone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
