import {
  LucideBookOpen,
  LucideBriefcase,
  LucideBuilding2,
  LucideCalendarDays,
  LucideCircleHelp,
  LucideCode2,
  LucideHistory,
  LucideKanban,
  LucideLayoutDashboard,
  LucideLightbulb,
  LucideMessageSquareQuote,
  LucidePenTool,
  LucideSettings,
  LucideShieldCheck,
  LucideSparkles,
  LucideUsers,
} from '@lucide/angular';
import type { ResourceSchema } from '@tinya-code/gas-admin-ui';
import { activityLogsSchema } from './activity-logs.schema';
import { brandsSchema } from './brands.schema';
import { canvasSchema } from './canvas.schema';
import { clientsSchema } from './clients.schema';
import { dashboardSchema } from './dashboard.schema';
import { devResourcesSchema } from './dev-resources.schema';
import { eventsSchema } from './events.schema';
import { faqsSchema } from './faqs.schema';
import { ideasSchema } from './ideas.schema';
import { knowledgeSchema } from './knowledge.schema';
import { projectsSchema } from './projects.schema';
import { servicesSchema } from './services.schema';
import { siteSettingsSchema } from './site-settings.schema';
import { tasksSchema } from './tasks.schema';
import { testimonialsSchema } from './testimonials.schema';
import { usersSchema } from './users.schema';

export { authSchema } from './auth.schema';

export const schemas: readonly ResourceSchema[] = [
  { ...dashboardSchema, icon: LucideLayoutDashboard },
  { ...canvasSchema, icon: LucidePenTool },
  { ...ideasSchema, icon: LucideLightbulb },
  { ...clientsSchema, icon: LucideUsers },
  { ...projectsSchema, icon: LucideBriefcase },
  { ...tasksSchema, icon: LucideKanban },
  { ...eventsSchema, icon: LucideCalendarDays },
  { ...activityLogsSchema, icon: LucideHistory },
  { ...knowledgeSchema, icon: LucideBookOpen },
  { ...devResourcesSchema, icon: LucideCode2 },
  { ...siteSettingsSchema, icon: LucideSettings },
  { ...servicesSchema, icon: LucideSparkles },
  { ...testimonialsSchema, icon: LucideMessageSquareQuote },
  { ...brandsSchema, icon: LucideBuilding2 },
  { ...faqsSchema, icon: LucideCircleHelp },
  { ...usersSchema, icon: LucideShieldCheck },
];
