import type { ResourceSchema } from '@tinya-code/gas-admin-ui';

export const canvasSchema: ResourceSchema = {
  id: 'canvas',
  label: 'Pizarra',
  labelPlural: 'Pizarra & Canvas',
  description: 'Espacio visual embebido para Excalidraw, Figma, Miro, Docs y previews de staging.',
  kind: 'dashboard',
  navGroup: 'Pensamiento & Lab',
  navOrder: 5,
  permissions: { create: false, update: false, remove: false },
  uiViews: {
    overview: { type: 'workspace-embed' },
  },
  endpoint: {},
  keyField: 'id',
  titleField: 'label',
  listColumns: [],
  fields: [],
};
