import { registerRenderDescriptor } from '@tinya-code/gas-admin-ui';

let registered = false;

export function registerCustomRenderers(): void {
  if (registered) return;
  registered = true;

  registerRenderDescriptor('field', {
    kind: 'field',
    type: 'encrypted-vault',
    since: '1.0',
    seed: 'string',
    load: async () => (await import('./fields/encrypted-vault-field')).EncryptedVaultField,
  });

  registerRenderDescriptor('view', {
    kind: 'view',
    type: 'workspace-embed',
    since: '1.0',
    load: async () => (await import('./views/workspace-embed-view')).WorkspaceEmbedView,
  });
}
