import { defaultBrands, defaultFaqs, defaultTestimonials } from '@data/home';
import { defaultFaqsEn, defaultTestimonialsEn } from '@data/home-en';
import { defaultServices } from '@data/services';
import { defaultServicesEn } from '@data/services-en';
import { defaultSiteSettings, defaultSiteSettingsEn } from '@data/site';
import type { PublicSiteContent } from '@data/types';
import type { Locale } from '@i18n/types';

let cachedEsContent: PublicSiteContent | null = null;

function fallbackEs(): PublicSiteContent {
  return {
    settings: defaultSiteSettings,
    services: defaultServices,
    testimonials: defaultTestimonials,
    brands: defaultBrands,
    faqs: defaultFaqs,
  };
}

/**
 * Fetches public CMS content from the Google Apps Script API at build time.
 * Always falls back cleanly to typed local defaults when PUBLIC_GAS_API_URL is unset or unreachable.
 */
export async function getPublicSiteContent(locale: Locale = 'es'): Promise<PublicSiteContent> {
  if (!cachedEsContent) {
    const apiUrl = import.meta.env.PUBLIC_GAS_API_URL;
    if (!apiUrl || typeof apiUrl !== 'string' || !apiUrl.startsWith('http')) {
      cachedEsContent = fallbackEs();
    } else {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 6000);
        const response = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ method: 'GET', path: '/public-content', payload: {} }),
          signal: controller.signal,
        });
        clearTimeout(timer);

        if (!response.ok) {
          cachedEsContent = fallbackEs();
        } else {
          const json = await response.json();
          const payload = json?.data ?? json;
          cachedEsContent = {
            settings: payload?.settings ? { ...defaultSiteSettings, ...payload.settings } : defaultSiteSettings,
            services: Array.isArray(payload?.services) && payload.services.length > 0 ? payload.services : defaultServices,
            testimonials:
              Array.isArray(payload?.testimonials) && payload.testimonials.length > 0
                ? payload.testimonials
                : defaultTestimonials,
            brands: Array.isArray(payload?.brands) && payload.brands.length > 0 ? payload.brands : defaultBrands,
            faqs: Array.isArray(payload?.faqs) && payload.faqs.length > 0 ? payload.faqs : defaultFaqs,
          };
        }
      } catch {
        cachedEsContent = fallbackEs();
      }
    }
  }

  if (locale === 'en') {
    const base = cachedEsContent;
    return {
      settings: {
        ...defaultSiteSettingsEn,
        whatsappNumber: base.settings.whatsappNumber,
        contactEmail: base.settings.contactEmail,
        facebookUrl: base.settings.facebookUrl || defaultSiteSettings.facebookUrl,
        tiktokUrl: base.settings.tiktokUrl || defaultSiteSettings.tiktokUrl,
        youtubeUrl: base.settings.youtubeUrl || defaultSiteSettings.youtubeUrl,
        instagramUrl: base.settings.instagramUrl || defaultSiteSettings.instagramUrl,
      },
      services: defaultServicesEn.map((svc) => {
        const live = base.services.find((s) => s.slug === svc.slug);
        return live ? { ...svc, price: live.price, oldPrice: live.oldPrice, supportDays: live.supportDays } : svc;
      }),
      testimonials: defaultTestimonialsEn,
      brands: base.brands,
      faqs: defaultFaqsEn,
    };
  }

  return cachedEsContent;
}
