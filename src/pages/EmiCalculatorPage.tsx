import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PageHero } from '../components/PageHero';
import { EmiCalculatorWidget } from '../components/EmiCalculatorWidget';
import { SeoHead } from '../components/SeoHead';

export const EmiCalculatorPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <>
      <SeoHead
        title="EMI Calculator | Home, Personal & Business Loan Estimator"
        description="Interactive reducing-balance EMI calculator for loans from ₹50,000 to ₹1 Crore, 6% to 24% interest rates and 1 to 30 year tenures with year-wise repayment schedule."
        path="/emi-calculator"
      />
      <PageHero
        eyebrow={t.emi.eyebrow}
        title={t.emi.title}
        subtitle={t.emi.subtitle}
        breadcrumb={t.nav.emiCalculator}
        image="/images/hero-business-growth.jpg"
        imageAlt="Representative photo of an Indian business professional inside a modern office"
      />
      <section className="py-12 sm:py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EmiCalculatorWidget />
        </div>
      </section>
    </>
  );
};
