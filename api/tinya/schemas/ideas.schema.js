import { schema, string, number, json, enum as enumField } from '@tinya-code/gas-admin';

export const ideasSchema = schema('ideas', {
  fields: {
    id: string().primary().auto(),
    title: string().required(),
    status: enumField().default('inbox'),
    category: enumField().default('product'),
    priority: enumField().default('medium'),
    canvasUrl: string(),
    summary: string(),
    content: string(),
    moodboard: json(),
    references: json(),
    clientId: string(),
    projectId: string(),
    tags: json(),
    position: number().default(1).min(0),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['staff', 'admin', 'superadmin', 'root'],
    create: ['staff', 'admin', 'superadmin', 'root'],
    update: ['staff', 'admin', 'superadmin', 'root'],
    delete: ['staff', 'admin', 'superadmin', 'root'],
  },
});
