import type { SiteSettings } from './types';

export const SITE_URL = 'https://www.tinyacode.com';

export const socialLinks = [
  {
    id: 'facebook' as const,
    label: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61587205949937',
  },
  {
    id: 'instagram' as const,
    label: 'Instagram',
    url: 'https://www.instagram.com/tinyacode/',
  },
  {
    id: 'tiktok' as const,
    label: 'TikTok',
    url: 'https://www.tiktok.com/@tinyacode',
  },
  {
    id: 'youtube' as const,
    label: 'YouTube',
    url: 'https://www.youtube.com/@TinyaCode',
  },
];

export const defaultSiteSettings: SiteSettings = {
  brandName: 'TinyaCode',
  tagline: 'Tecnología con identidad peruana',
  topbarMessage: 'Desarrollo web y soluciones digitales para negocios de todo el Perú',
  heroEyebrow: 'Tecnología con identidad peruana',
  heroTitle: 'Diseño web y soluciones digitales',
  heroHighlight: 'para tu negocio.',
  heroDescription:
    'Desarrollamos páginas web, tiendas online, sistemas de venta y soluciones NFC para negocios de Lima y todo el Perú. Diseño, tecnología y acompañamiento en un mismo equipo.',
  whatsappNumber: '51924932128',
  whatsappDefaultMessage: 'Hola Tinyacode, quiero información sobre sus soluciones digitales.',
  contactEmail: 'tinyacode@gmail.com',
  locationText: 'Lima, Perú · Atención a nivel nacional',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61587205949937',
  tiktokUrl: 'https://www.tiktok.com/@tinyacode',
  youtubeUrl: 'https://www.youtube.com/@TinyaCode',
  instagramUrl: 'https://www.instagram.com/tinyacode/',
  campaignTitle: 'Tu negocio tiene algo que contar. Hagamos que todos lo vean.',
  campaignDescription:
    'Desde una página web hasta una tienda online o una experiencia NFC: diseñamos una solución que encaje con lo que necesitas.',
  activeBanner: true,
};

export const defaultSiteSettingsEn: SiteSettings = {
  ...defaultSiteSettings,
  tagline: 'Technology with Peruvian identity',
  topbarMessage: 'Web development and digital solutions for businesses across Peru',
  heroEyebrow: 'Technology with Peruvian identity',
  heroTitle: 'Web design & digital solutions',
  heroHighlight: 'for your business.',
  heroDescription:
    'We build websites, online stores, POS systems, and NFC experiences for businesses in Lima and across Peru. Design, engineering, and support in one team.',
  whatsappDefaultMessage: 'Hi Tinyacode, I would like information about your digital solutions.',
  locationText: 'Lima, Peru · Nationwide & remote service',
  campaignTitle: 'Your business has a story to tell. Let everyone see it.',
  campaignDescription:
    'From a landing page to an online store or an NFC experience: we build the right solution for what you need.',
};
