import type { ResourceSchema } from '@tinya-code/gas-admin-ui';

export const faqsSchema: ResourceSchema = {
  id: 'faqs',
  label: 'Pregunta',
  labelPlural: 'Preguntas Frecuentes',
  description: 'FAQs generales mostradas en la página principal.',
  kind: 'collection',
  navGroup: 'Sitio Web (Astro)',
  navOrder: 110,
  sortable: true,
  positionField: 'position',
  quickEdit: ['active'],
  uiViews: {
    list: { type: 'list' },
    create: { type: 'form', path: 'new' },
    edit: { type: 'form', path: ':key/edit' },
  },
  endpoint: {
    list: '/admin/faqs',
    get: '/admin/faqs/{key}',
    create: '/admin/faqs',
    update: '/admin/faqs/{key}',
    remove: '/admin/faqs/{key}',
  },
  keyField: 'id',
  titleField: 'question',
  search: ['question', 'answer'],
  listColumns: [
    { key: 'question', label: 'Pregunta', sortable: true },
    { key: 'scope', label: 'Sección', format: 'badge', sortable: true },
    { key: 'active', label: 'Activa', format: 'boolean', sortable: true },
    { key: 'position', label: 'Orden', sortable: true },
  ],
  fields: [
    { key: 'id', type: 'readonly-text', label: 'ID', hiddenOn: 'create', readonlyOn: 'always', width: 4 },
    {
      key: 'scope',
      type: 'select',
      label: 'Ubicación',
      default: 'home',
      width: 4,
      options: [
        { value: 'home', label: 'Inicio' },
        { value: 'services', label: 'Servicios' },
      ],
    },
    { key: 'position', type: 'number', label: 'Orden', default: 1, validators: { min: 0 }, width: 4 },
    { key: 'question', type: 'text', label: 'Pregunta', required: true, width: 12 },
    { key: 'answer', type: 'textarea', label: 'Respuesta', required: true, width: 12 },
    { key: 'active', type: 'boolean', label: 'Publicada', default: true, width: 4 },
  ],
};
