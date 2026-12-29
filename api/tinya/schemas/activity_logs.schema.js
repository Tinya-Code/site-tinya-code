import { schema, string, date, enum as enumField } from '@tinya-code/gas-admin';

export const activityLogsSchema = schema('activity_logs', {
  fields: {
    id: string().primary().auto(),
    date: date().required(),
    title: string().required(),
    category: enumField().default('note'),
    clientId: string(),
    projectId: string(),
    actor: string(),
    summary: string(),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['staff', 'admin', 'superadmin', 'root'],
    create: ['staff', 'admin', 'superadmin', 'root'],
    update: ['staff', 'admin', 'superadmin', 'root'],
    delete: ['staff', 'admin', 'superadmin', 'root'],
  },
});
