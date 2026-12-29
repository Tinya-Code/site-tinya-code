import type { ResourceSchema } from '@tinya-code/gas-admin-ui';

export const siteSettingsSchema: ResourceSchema = {
  id: 'site_settings',
  label: 'Configuración Web',
  labelPlural: 'Configuración Web',
  description: 'Textos principales, hero, banner y datos de contacto del sitio Astro.',
  kind: 'singleton',
  navGroup: 'Sitio Web (Astro)',
  navOrder: 70,
  uiViews: {
    settings: { type: 'form' },
  },
  endpoint: {
    get: '/admin/site_settings/main',
    update: '/admin/site_settings/main',
  },
  keyField: 'id',
  titleField: 'brandName',
  listColumns: [],
  layout: {
    mode: 'tabs',
    sections: [
      { id: 'hero', label: 'Hero y marca' },
      { id: 'campaign', label: 'Topbar y campaña' },
      { id: 'contact', label: 'Contacto y WhatsApp' },
    ],
  },
  fields: [
    { key: 'brandName', type: 'text', label: 'Nombre de marca', required: true, section: 'hero', width: 6 },
    { key: 'tagline', type: 'text', label: 'Eslogan', section: 'hero', width: 6 },
    { key: 'heroEyebrow', type: 'text', label: 'Eyebrow del Hero', section: 'hero', width: 6 },
    { key: 'heroTitle', type: 'text', label: 'Título principal', section: 'hero', width: 6 },
    { key: 'heroHighlight', type: 'text', label: 'Texto destacado (dorado)', section: 'hero', width: 6 },
    { key: 'heroDescription', type: 'textarea', label: 'Descripción del Hero', section: 'hero', width: 12 },
    { key: 'topbarMessage', type: 'text', label: 'Mensaje barra superior', section: 'campaign', width: 12 },
    { key: 'activeBanner', type: 'boolean', label: 'Mostrar banner de campaña', default: true, section: 'campaign', width: 12 },
    { key: 'campaignTitle', type: 'text', label: 'Título de campaña', section: 'campaign', width: 12 },
    { key: 'campaignDescription', type: 'textarea', label: 'Descripción de campaña', section: 'campaign', width: 12 },
    { key: 'whatsappNumber', type: 'phone', label: 'WhatsApp (sin +, ej. 51924932128)', required: true, format: 'digits', section: 'contact', width: 6 },
    { key: 'contactEmail', type: 'email', label: 'Correo de contacto', required: true, section: 'contact', width: 6 },
    { key: 'locationText', type: 'text', label: 'Ubicación mostrada', section: 'contact', width: 12 },
    { key: 'whatsappDefaultMessage', type: 'text', label: 'Mensaje inicial de WhatsApp', section: 'contact', width: 12 },
    { key: 'facebookUrl', type: 'url', label: 'Facebook URL', section: 'contact', width: 6 },
    { key: 'instagramUrl', type: 'url', label: 'Instagram URL', section: 'contact', width: 6 },
    { key: 'tiktokUrl', type: 'url', label: 'TikTok URL', section: 'contact', width: 6 },
    { key: 'youtubeUrl', type: 'url', label: 'YouTube URL', section: 'contact', width: 6 },
  ],
};
