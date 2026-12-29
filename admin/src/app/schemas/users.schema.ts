import type { ResourceSchema } from '@tinya-code/gas-admin-ui';

export const usersSchema: ResourceSchema = {
  id: 'users',
  label: 'Usuario',
  labelPlural: 'Equipo / Usuarios',
  description: 'Control de accesos y roles del panel administrativo.',
  kind: 'collection',
  navGroup: 'Sistema',
  navOrder: 120,
  access: { roles: ['admin', 'superadmin'] },
  uiViews: {
    list: { type: 'list' },
    create: { type: 'form', path: 'new' },
    edit: { type: 'form', path: ':key/edit' },
  },
  endpoint: {
    list: '/admin/users',
    get: '/admin/users/{key}',
    create: '/admin/users',
    update: '/admin/users/{key}',
    remove: '/admin/users/{key}',
  },
  keyField: 'id',
  titleField: 'name',
  search: ['name', 'email', 'role'],
  listColumns: [
    { key: 'name', label: 'Nombre', sortable: true },
    { key: 'email', label: 'Correo', sortable: true },
    { key: 'role', label: 'Rol', format: 'badge', sortable: true },
    { key: 'active', label: 'Activo', format: 'boolean', sortable: true },
  ],
  fields: [
    { key: 'id', type: 'readonly-text', label: 'ID', hiddenOn: 'create', readonlyOn: 'always', width: 4 },
    { key: 'name', type: 'text', label: 'Nombre completo', required: true, width: 8 },
    { key: 'email', type: 'email', label: 'Correo autorizado', required: true, width: 6 },
    {
      key: 'role',
      type: 'select',
      label: 'Rol',
      required: true,
      default: 'staff',
      width: 6,
      options: [
        { value: 'staff', label: 'Staff / Dev' },
        { value: 'admin', label: 'Admin' },
        { value: 'superadmin', label: 'Superadmin' },
      ],
    },
    { key: 'active', type: 'boolean', label: 'Acceso activo', default: true, width: 4 },
    { key: 'tokenVersion', type: 'number', label: 'Versión de sesión', default: 1, validators: { min: 1 }, width: 4 },
  ],
};
