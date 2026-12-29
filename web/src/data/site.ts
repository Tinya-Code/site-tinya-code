import type { SiteSettings } from './types';

export const SITE_URL = 'https://www.tinyacode.com';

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
  campaignTitle: 'Tu negocio tiene algo que contar. Hagamos que todos lo vean.',
  campaignDescription:
    'Desde una página web hasta una tienda online o una experiencia NFC: diseñamos una solución que encaje con lo que necesitas.',
  activeBanner: true,
};

export const primaryNav = [
  { label: 'Soluciones', href: '/#soluciones' },
  { label: 'Reseñas', href: '/#resenas' },
  { label: 'Proceso', href: '/#proceso' },
  { label: 'Equipo', href: '/#equipo' },
  { label: 'Preguntas', href: '/#preguntas' },
];
