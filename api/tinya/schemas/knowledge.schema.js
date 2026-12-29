import { schema, string, boolean, json, enum as enumField } from '@tinya-code/gas-admin';

export const knowledgeSchema = schema('knowledge', {
  fields: {
    id: string().primary().auto(),
    title: string().required(),
    kind: enumField().default('resource'),
    reviewStatus: enumField().default('to_review'),
    url: string(),
    summary: string(),
    snippet: string(),
    attachmentUrl: string(),
    tags: json(),
    favorite: boolean().default(false),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['staff', 'admin', 'superadmin', 'root'],
    create: ['staff', 'admin', 'superadmin', 'root'],
    update: ['staff', 'admin', 'superadmin', 'root'],
    delete: ['staff', 'admin', 'superadmin', 'root'],
  },
});
