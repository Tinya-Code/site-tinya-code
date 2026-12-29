import { defineSeed } from '@tinya-code/gas-admin';

export const activityLogsSeed = defineSeed('activity_logs', {
  keyField: 'id',
  rows: [
    {
      id: 'act-1',
      date: '2026-12-29',
      title: 'Arquitectura del monorepo inicializada',
      category: 'deploy',
      clientId: 'cli-accessible-travel',
      projectId: 'prj-tinyacode-web',
      actor: 'Pedro Alejandro',
      summary: 'Se creó la estructura con Astro 5, Angular 22 (gas-admin-ui) y Apps Script (gas-admin v3).',
    },
    {
      id: 'act-2',
      date: '2026-12-27',
      title: 'Propuesta enviada a Amira Inmobiliaria',
      category: 'note',
      clientId: 'cli-amira',
      projectId: 'prj-amira-portal',
      actor: 'Dennis Miranda',
      summary: 'Se compartió alcance, tiempos estimados e inversión para portal de planos.',
    },
    {
      id: 'act-3',
      date: '2026-12-24',
      title: 'Consulta entrante por Menú QR',
      category: 'call',
      clientId: 'cli-bistro-lima',
      projectId: '',
      actor: 'Pedro Alejandro',
      summary: 'Bistró Barranco escribió por WhatsApp solicitando carta digital y llaveros NFC.',
    },
  ],
});
