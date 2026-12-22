import { SITE, PRICING_PLANS } from '../data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.brandName,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/images/logo.svg`,
      width: 240,
      height: 72,
    },
    email: SITE.email,
    telephone: SITE.phoneE164,
    areaServed: {
      '@type': 'Country',
      name: SITE.targetCountry,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: SITE.phoneE164,
      availableLanguage: ['English', 'French'],
      areaServed: 'CA',
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: `${SITE.url}/`,
    name: SITE.brandName,
    publisher: { '@id': `${SITE.url}/#organization` },
    inLanguage: SITE.defaultLang,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/blog/all-articles/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.url}${item.url}`,
    })),
  };
}

export function buildWebPageSchema(opts: {
  url: string;
  title: string;
  description: string;
  dateModified?: string;
  lang?: string;
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${SITE.url}${opts.url}`;
  return {
    '@type': 'WebPage',
    '@id': `${fullUrl}#webpage`,
    url: fullUrl,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': `${SITE.url}/#website` },
    about: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
    dateModified: opts.dateModified ?? SITE.dateModified,
    inLanguage: opts.lang ?? SITE.defaultLang,
  };
}

export function buildBlogPostingSchema(opts: {
  url: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  category: string;
  image?: string;
  lang?: string;
}) {
  const fullUrl = opts.url.startsWith('http') ? opts.url : `${SITE.url}${opts.url}`;
  return {
    '@type': 'BlogPosting',
    '@id': `${fullUrl}#article`,
    mainEntityOfPage: fullUrl,
    headline: opts.title,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified,
    articleSection: opts.category,
    inLanguage: opts.lang ?? SITE.defaultLang,
    image: opts.image ? `${SITE.url}${opts.image}` : `${SITE.url}/images/og-cover.png`,
    author: { '@id': `${SITE.url}/#organization` },
    publisher: { '@id': `${SITE.url}/#organization` },
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}

export function buildPricingServiceSchema() {
  const offers: Record<string, unknown>[] = [];
  for (const plan of [PRICING_PLANS.standard, PRICING_PLANS.premium]) {
    for (const row of plan.multiDevice) {
      row.prices.forEach((priceStr, idx) => {
        const devices = idx + 1;
        const unit = devices === 1 ? 'Device' : 'Devices';
        offers.push({
          '@type': 'Offer',
          name: `${plan.name} Plan — ${row.duration} (${devices} ${unit})`,
          price: priceStr.replace(/[^0-9.]/g, ''),
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
          description: plan.features.join(', '),
          url: `${SITE.url}/#pricing`,
        });
      });
    }
  }

  return {
    '@type': 'Service',
    '@id': `${SITE.url}/#service`,
    name: `${SITE.brandName} Canada Subscription`,
    serviceType: 'IPTV Streaming Subscription',
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: {
      '@type': 'Country',
      name: SITE.targetCountry,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Standard and Premium IPTV Plans (1 to 5 Devices)',
      itemListElement: offers,
    },
  };
}
