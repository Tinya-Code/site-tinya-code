import type { ResourceSchema } from '@tinya-code/gas-admin-ui';

export const brandsSchema: ResourceSchema = {
  id: 'brands',
  label: 'Marca',
  labelPlural: 'Marcas',
  description: 'Logotipos mostrados en el carrusel infinito de confianza.',
  kind: 'collection',
  navGroup: 'Sitio Web (Astro)',
  navOrder: 100,
  sortable: true,
  positionField: 'position',
  quickEdit: ['active'],
  uiViews: {
    list: { type: 'list' },
    create: { type: 'form', path: 'new' },
    edit: { type: 'form', path: ':key/edit' },
  },
  endpoint: {
    list: '/admin/brands',
    get: '/admin/brands/{key}',
    create: '/admin/brands',
    update: '/admin/brands/{key}',
    remove: '/admin/brands/{key}',
  },
  keyField: 'id',
  titleField: 'name',
  search: ['name'],
  listColumns: [
    { key: 'name', label: 'Marca', sortable: true },
    { key: 'websiteUrl', label: 'Web', sortable: false },
    { key: 'active', label: 'Activa', format: 'boolean', sortable: true },
    { key: 'position', label: 'Orden', sortable: true },
  ],
  fields: [
    { key: 'id', type: 'readonly-text', label: 'ID', hiddenOn: 'create', readonlyOn: 'always', width: 4 },
    { key: 'name', type: 'text', label: 'Nombre de la marca', required: true, width: 8 },
    { key: 'logoUrl', type: 'image', label: 'Logotipo', sourceMode: 'both', aspectRatio: '16/9', width: 12 },
    { key: 'websiteUrl', type: 'url', label: 'Sitio web', width: 6 },
    { key: 'active', type: 'boolean', label: 'Visible', default: true, width: 3 },
    { key: 'position', type: 'number', label: 'Orden', default: 1, validators: { min: 0 }, width: 3 },
  ],
};
