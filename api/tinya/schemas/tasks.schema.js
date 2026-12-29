import { schema, string, number, date, json, enum as enumField } from '@tinya-code/gas-admin';

export const tasksSchema = schema('tasks', {
  fields: {
    id: string().primary().auto(),
    title: string().required(),
    description: string(),
    projectId: string(),
    clientId: string(),
    status: enumField().default('todo'),
    priority: enumField().default('medium'),
    taskType: enumField().default('feature'),
    assignee: string(),
    dueDate: date(),
    estimatedHours: number().default(0).min(0),
    screenshotUrl: string(),
    referenceUrl: string(),
    subtasks: json(),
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
