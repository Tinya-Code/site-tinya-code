import { schema, string, boolean } from '@tinya-code/gas-admin';

export const siteSettingsSchema = schema('site_settings', {
  fields: {
    id: string().primary().required(),
    brandName: string().required().default('TinyaCode'),
    tagline: string().default('Tecnología con identidad peruana'),
    topbarMessage: string(),
    heroEyebrow: string(),
    heroTitle: string(),
    heroHighlight: string(),
    heroDescription: string(),
    whatsappNumber: string().required(),
    whatsappDefaultMessage: string(),
    contactEmail: string().required(),
    locationText: string(),
    facebookUrl: string(),
    tiktokUrl: string(),
    youtubeUrl: string(),
    instagramUrl: string(),
    campaignTitle: string(),
    campaignDescription: string(),
    activeBanner: boolean().default(true),
  },
  options: { timestamps: true, softDelete: false, cache: true },
  access: {
    read: ['public', 'staff', 'admin', 'superadmin', 'root'],
    create: ['admin', 'superadmin', 'root'],
    update: ['admin', 'superadmin', 'root'],
    delete: ['admin', 'superadmin', 'root'],
  },
});
