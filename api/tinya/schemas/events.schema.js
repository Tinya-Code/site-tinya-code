import { schema, string, date, enum as enumField } from '@tinya-code/gas-admin';

export const eventsSchema = schema('events', {
  fields: {
    id: string().primary().auto(),
    title: string().required(),
    eventType: enumField().default('meeting'),
    status: enumField().default('scheduled'),
    startDate: date().required(),
    endDate: date(),
    startTime: string(),
    clientId: string(),
    projectId: string(),
    meetingUrl: string(),
    notes: string(),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['staff', 'admin', 'superadmin', 'root'],
    create: ['staff', 'admin', 'superadmin', 'root'],
    update: ['staff', 'admin', 'superadmin', 'root'],
    delete: ['staff', 'admin', 'superadmin', 'root'],
  },
});
