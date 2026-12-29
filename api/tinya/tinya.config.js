export const project = {
  name: 'tinyacode-platform',
  version: '1.0.0',
  app: {
    timezone: 'America/Lima',
    spreadsheetName: 'Tinyacode Platform DB',
  },
  auth: {
    roles: ['public', 'staff', 'admin', 'superadmin', 'root'],
    usersResource: 'users',
    firebase: {
      // Inline defaults; Script Properties (FIREBASE_API_KEY, FIREBASE_PROJECT_ID) override when set.
      apiKey: 'AIzaSyAcq81ApfM4iaClD3fi_CADgHKE1msU-lg',
      projectId: 'tinyacode-page',
      requireEmailVerified: true,
    },
    session: {
      secretProp: 'AUTH_SECRET',
      ttlHours: 8,
      maxDays: 7,
      renewRatio: 0.25,
    },
  },
  deploy: {
    vercel: true,
    cooldownSec: 60,
    resources: ['site_settings', 'services', 'testimonials', 'brands', 'faqs'],
  },
  uploads: {
    cloudinary: {
      enabled: true,
      allowedFormats: 'jpg,jpeg,png,webp,svg,pdf',
      rateLimitPerMin: 30,
    },
  },
  props: [
    { name: 'VERCEL_DEPLOY_HOOK_URL', source: 'manual', note: 'Vercel Deploy Hook URL to rebuild web/ on CMS edits' },
    { name: 'FIREBASE_API_KEY', source: 'manual', note: 'Firebase Web API Key for ID token verification' },
    { name: 'FIREBASE_PROJECT_ID', source: 'manual', note: 'Firebase Project ID for ID token verification' },
  ],
};
