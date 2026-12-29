import { defaultBrands, defaultFaqs, defaultTestimonials } from '@data/home';
import { defaultServices } from '@data/services';
import { defaultSiteSettings } from '@data/site';
import type { PublicSiteContent } from '@data/types';

let cachedContent: PublicSiteContent | null = null;

function fallbackContent(): PublicSiteContent {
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
export async function getPublicSiteContent(): Promise<PublicSiteContent> {
  if (cachedContent) return cachedContent;

  const apiUrl = import.meta.env.PUBLIC_GAS_API_URL;
  if (!apiUrl || typeof apiUrl !== 'string' || !apiUrl.startsWith('http')) {
    cachedContent = fallbackContent();
    return cachedContent;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        method: 'GET',
        path: '/public-content',
        payload: {},
      }),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!response.ok) {
      cachedContent = fallbackContent();
      return cachedContent;
    }

    const json = await response.json();
    const payload = json?.data ?? json;

    cachedContent = {
      settings: payload?.settings ? { ...defaultSiteSettings, ...payload.settings } : defaultSiteSettings,
      services: Array.isArray(payload?.services) && payload.services.length > 0 ? payload.services : defaultServices,
      testimonials:
        Array.isArray(payload?.testimonials) && payload.testimonials.length > 0
          ? payload.testimonials
          : defaultTestimonials,
      brands: Array.isArray(payload?.brands) && payload.brands.length > 0 ? payload.brands : defaultBrands,
      faqs: Array.isArray(payload?.faqs) && payload.faqs.length > 0 ? payload.faqs : defaultFaqs,
    };
    return cachedContent;
  } catch {
    cachedContent = fallbackContent();
    return cachedContent;
  }
}
