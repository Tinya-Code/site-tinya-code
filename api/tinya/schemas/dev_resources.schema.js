import { schema, string, date, json, enum as enumField } from '@tinya-code/gas-admin';

export const devResourcesSchema = schema('dev_resources', {
  fields: {
    id: string().primary().auto(),
    title: string().required(),
    resourceType: enumField().default('repo'),
    projectId: string(),
    clientId: string(),
    url: string(),
    attachmentUrl: string(),
    renewalDate: date(),
    provider: string(),
    environment: enumField().default('prod'),
    snippet: string(),
    encryptedEnv: string(),
    notes: string(),
    tags: json(),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['staff', 'admin', 'superadmin', 'root'],
    create: ['staff', 'admin', 'superadmin', 'root'],
    update: ['staff', 'admin', 'superadmin', 'root'],
    delete: ['staff', 'admin', 'superadmin', 'root'],
  },
});
