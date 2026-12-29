import { schema, string, number, boolean } from '@tinya-code/gas-admin';

export const testimonialsSchema = schema('testimonials', {
  fields: {
    id: string().primary().auto(),
    clientName: string().required(),
    clientRole: string(),
    company: string(),
    projectTag: string(),
    headline: string().required(),
    quote: string().required(),
    avatarInitials: string(),
    avatarTone: string().default('primary'),
    featured: boolean().default(true),
    active: boolean().default(true),
    position: number().default(1).min(0),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['public', 'staff', 'admin', 'superadmin', 'root'],
    create: ['admin', 'superadmin', 'root'],
    update: ['admin', 'superadmin', 'root'],
    delete: ['admin', 'superadmin', 'root'],
  },
});
