import { schema, string, number, boolean, enum as enumField } from '@tinya-code/gas-admin';

export const faqsSchema = schema('faqs', {
  fields: {
    id: string().primary().auto(),
    question: string().required(),
    answer: string().required(),
    scope: enumField().default('home'),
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
