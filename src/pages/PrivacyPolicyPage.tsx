import React from 'react';
import { SITE_CONFIG } from '../config/business';
import { PageHero } from '../components/PageHero';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPolicyPage: React.FC = () => (
  <>
    <SeoHead
      title="Privacy Policy | Venkateswara Consultancy"
      description="Privacy Policy for Venkateswara Consultancy, Nandyal. Learn how enquiry details are handled via WhatsApp without storing sensitive KYC documents."
      path="/privacy-policy"
    />
    <PageHero
      eyebrow="LEGAL INFORMATION"
      title="Privacy Policy"
      subtitle={`How ${SITE_CONFIG.companyName} handles enquiry details submitted through this website.`}
      breadcrumb="Privacy Policy"
    />
    <section className="py-12 sm:py-16 bg-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-line p-6 sm:p-10 shadow-subtle space-y-6 text-sm text-muted leading-relaxed">
          <div>
            <h2 className="font-heading text-lg font-bold text-navy mb-2">1. Information You Provide</h2>
            <p>
              This website provides enquiry forms for loans, referrals, job placement guidance, real estate enquiries, and general contact. Form submissions open a pre-formatted WhatsApp message directly to our business number ({SITE_CONFIG.primaryPhone}). This website does not maintain a backend database to store your form entries.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-navy mb-2">2. Sensitive Documents</h2>
            <p>
              We do not collect Aadhaar numbers, PAN numbers, bank account numbers, passwords, OTPs, or copies of financial/identity documents through any public form on this website. Any verification documents required by a lending institution should be shared only through authorised, verified channels.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-navy mb-2">3. Local Storage Preferences</h2>
            <p>
              Your browser stores your selected display language (English or Telugu) locally on your device so it persists across pages. No advertising or tracking cookies are set by this website.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-navy mb-2">4. Third-Party Links</h2>
            <p>
              Clicking WhatsApp, phone, email, or Google Maps directions links takes you to third-party services governed by their respective privacy policies.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-navy mb-2">5. Contact</h2>
            <p>
              For questions about this policy, email us at{' '}
              <a href={`mailto:${SITE_CONFIG.email}`} className="text-emerald font-medium hover:underline">
                {SITE_CONFIG.email}
              </a>{' '}
              or call {SITE_CONFIG.primaryPhone}.
            </p>
          </div>
        </div>
      </div>
    </section>
  </>
);
