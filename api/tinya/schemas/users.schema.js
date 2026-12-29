import { schema, string, number, boolean, date } from '@tinya-code/gas-admin';

export const usersSchema = schema('users', {
  fields: {
    id: string().primary().auto(),
    name: string().required(),
    email: string().required().unique(),
    role: string().required().default('staff'),
    active: boolean().default(true),
    tokenVersion: number().default(1).min(1),
    lastLoginAt: date(),
  },
  options: { timestamps: true, softDelete: true, cache: true },
  access: {
    read: ['admin', 'superadmin', 'root'],
    create: ['admin', 'superadmin', 'root'],
    update: ['admin', 'superadmin', 'root'],
    delete: ['admin', 'superadmin', 'root'],
  },
});
