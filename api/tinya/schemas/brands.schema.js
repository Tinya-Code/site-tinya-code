import { schema, string, number, boolean } from '@tinya-code/gas-admin';

export const brandsSchema = schema('brands', {
  fields: {
    id: string().primary().auto(),
    name: string().required(),
    logoUrl: string(),
    websiteUrl: string(),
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
