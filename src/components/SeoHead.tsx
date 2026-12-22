import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/business';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export const SeoHead: React.FC<SeoHeadProps> = ({ title, description, path, structuredData }) => {
  useEffect(() => {
    const fullTitle = title.includes(SITE_CONFIG.companyName)
      ? title
      : `${title} | ${SITE_CONFIG.companyName}, Nandyal`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    const canonicalUrl = `${SITE_CONFIG.productionDomain}${path === '/' ? '/' : path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);

    const existingJsonLd = document.getElementById('vc-route-jsonld');
    if (existingJsonLd) existingJsonLd.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'vc-route-jsonld';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
  }, [title, description, path, structuredData]);

  return null;
};

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `${SITE_CONFIG.companyName} – ${SITE_CONFIG.tagline}`,
    alternateName: SITE_CONFIG.teluguName,
    description:
      'Loan consultancy, documentation assistance, job placement guidance, real estate enquiries and referral services in Nandyal, Andhra Pradesh.',
    url: SITE_CONFIG.productionDomain,
    telephone: SITE_CONFIG.primaryPhoneRaw,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${SITE_CONFIG.address.line1}, ${SITE_CONFIG.address.line2}`,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.state,
      addressCountry: 'IN',
    },
    areaServed: {
      '@type': 'City',
      name: 'Nandyal',
    },
    founder: {
      '@type': 'Person',
      name: SITE_CONFIG.managingDirector,
    },
  };
}
