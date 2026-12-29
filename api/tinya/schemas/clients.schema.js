import { schema, string, number, date, json, enum as enumField } from '@tinya-code/gas-admin';

export const clientsSchema = schema('clients', {
  fields: {
    id: string().primary().auto(),
    name: string().required(),
    company: string(),
    email: string(),
    phone: string(),
    whatsapp: string(),
    ruc: string(),
    stage: enumField().default('lead'),
    source: enumField().default('web'),
    interestedService: string(),
    estimatedBudget: number().default(0).min(0),
    nextFollowUp: date(),
    ownerName: string(),
    tags: json(),
    notes: string(),
    portalLinks: json(),
    attachments: json(),
    comments: json(),
    publicEnv: json(),
    encryptedEnv: string(),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['staff', 'admin', 'superadmin', 'root'],
    create: ['public', 'staff', 'admin', 'superadmin', 'root'],
    update: ['staff', 'admin', 'superadmin', 'root'],
    delete: ['staff', 'admin', 'superadmin', 'root'],
  },
});
