import { SITE_URL } from '@data/site';
import type { FaqItem, ServiceItem, SiteSettings } from '@data/types';
import type { Locale } from '@i18n/types';
import { localizePath } from '@i18n/ui';

export function buildFaqSchema(faqs: FaqItem[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildOrganizationSchema(
  settings: SiteSettings,
  locale: Locale = 'es',
  faqs: FaqItem[] = [],
) {
  const isEn = locale === 'en';
  const sameAs = [
    settings.facebookUrl,
    settings.instagramUrl,
    settings.tiktokUrl,
    settings.youtubeUrl,
  ].filter(Boolean);

  const faqNode = buildFaqSchema(faqs);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': `${SITE_URL}/#organization`,
        name: settings.brandName,
        alternateName: 'Tinyacode',
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/tinyacode-logo.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/assets/tinyacode-og.jpg`,
        email: settings.contactEmail,
        telephone: `+${settings.whatsappNumber.replace(/\D/g, '')}`,
        priceRange: 'S/ 359 - S/ 1,619',
        description: isEn
          ? 'Peruvian software studio crafting websites, online stores, POS systems, and NFC experiences.'
          : 'Estudio peruano de desarrollo web y soluciones digitales: páginas web, tiendas online, sistemas de negocio y experiencias NFC.',
        sameAs,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lima',
          addressCountry: 'PE',
        },
        areaServed: [
          { '@type': 'City', name: 'Lima', containedInPlace: { '@type': 'Country', name: 'Perú' } },
          { '@type': 'Country', name: 'Perú' },
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: `+${settings.whatsappNumber.replace(/\D/g, '')}`,
          email: settings.contactEmail,
          contactType: 'sales',
          availableLanguage: ['Spanish', 'English'],
          areaServed: 'PE',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: settings.brandName,
        inLanguage: isEn ? 'en-US' : 'es-PE',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      ...(faqNode ? [faqNode] : []),
    ],
  };
}

export function buildServicesCollectionSchema(services: ServiceItem[], locale: Locale = 'es') {
  const isEn = locale === 'en';
  const pageUrl = `${SITE_URL}${localizePath('/servicios/', locale)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: isEn ? 'Tinyacode Services' : 'Servicios de Tinyacode',
    url: pageUrl,
    inLanguage: isEn ? 'en-US' : 'es-PE',
    description: isEn
      ? 'Web design, e-commerce, point of sale systems, QR menus, and NFC experiences.'
      : 'Diseño web, tiendas online, punto de venta, menú digital QR y soluciones NFC para negocios en Perú.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: services.map((service, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}${localizePath(`/servicios/${service.slug}/`, locale)}`,
        name: service.title,
      })),
    },
  };
}

export function buildServiceDetailSchema(service: ServiceItem, locale: Locale = 'es') {
  const isEn = locale === 'en';
  const canonical = `${SITE_URL}${localizePath(`/servicios/${service.slug}/`, locale)}`;
  const faqNode = buildFaqSchema(service.faqs);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        url: canonical,
        name: `${service.title} | Tinyacode`,
        description: service.summary,
        inLanguage: isEn ? 'en-US' : 'es-PE',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        breadcrumb: { '@id': `${canonical}#breadcrumb` },
        mainEntity: { '@id': `${canonical}#service` },
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: service.title,
        serviceType: service.categoryLabel,
        description: service.description,
        provider: { '@id': `${SITE_URL}/#organization` },
        areaServed: [
          { '@type': 'Country', name: 'Perú' },
          { '@type': 'City', name: 'Lima' },
        ],
        offers: {
          '@type': 'Offer',
          price: String(service.price),
          priceCurrency: service.currency || 'PEN',
          availability: 'https://schema.org/InStock',
          url: canonical,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isEn ? 'Home' : 'Inicio', item: `${SITE_URL}${localizePath('/', locale)}` },
          { '@type': 'ListItem', position: 2, name: isEn ? 'Services' : 'Servicios', item: `${SITE_URL}${localizePath('/servicios/', locale)}` },
          { '@type': 'ListItem', position: 3, name: service.shortName, item: canonical },
        ],
      },
      ...(faqNode ? [faqNode] : []),
    ],
  };
}
