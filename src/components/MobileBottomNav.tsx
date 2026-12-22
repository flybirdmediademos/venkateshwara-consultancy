import React from 'react';
import { NavLink } from 'react-router-dom';
import { Briefcase, Calculator, Home, Landmark, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';
import { useLanguage } from '../context/LanguageContext';

export const MobileBottomNav: React.FC = () => {
  const { lang, t } = useLanguage();

  const waUrl = buildWhatsAppUrl(
    lang === 'te'
      ? 'నమస్కారం వెంకటేశ్వర కన్సల్టెన్సీ, నాకు రుణ లేదా ఉద్యోగ సేవల గురించి వివరాలు కావాలి.'
      : 'Hello Venkateswara Consultancy, I would like guidance regarding your loan or job services.'
  );

  const items = [
    { to: '/', label: t.nav.home, Icon: Home, end: true },
    { to: '/loans', label: t.nav.loans, Icon: Landmark },
    { to: '/emi-calculator', label: t.nav.emi, Icon: Calculator },
    { to: '/jobs', label: t.nav.jobs, Icon: Briefcase },
    { to: '/contact', label: t.nav.contact, Icon: Phone },
  ];

  return (
    <>
      {/* Floating WhatsApp Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Venkateswara Consultancy"
        className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-30 inline-flex items-center gap-2 rounded-full bg-emerald hover:bg-emerald-dark text-white px-4 py-3 shadow-elevated transition-transform hover:scale-[1.03] active:scale-[0.98]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-sm font-semibold">WhatsApp</span>
      </a>

      {/* Sticky Bottom Navigation (Mobile/Tablet) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white border-t border-line shadow-[0_-4px_16px_rgba(11,35,65,0.06)]"
      >
        <div className="grid grid-cols-5 h-16">
          {items.map(({ to, label, Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors ${
                  isActive ? 'text-emerald' : 'text-muted hover:text-navy'
                }`
              }
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="truncate max-w-full px-1">{label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </>
  );
};
