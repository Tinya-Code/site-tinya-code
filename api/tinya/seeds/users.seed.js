import { defineSeed } from '@tinya-code/gas-admin';

export const usersSeed = defineSeed('users', {
  keyField: 'id',
  rows: [
    { id: 'usr-pedro', name: 'Pedro Alejandro', email: 'tinyacode@gmail.com', role: 'superadmin', active: true, tokenVersion: 1 },
    { id: 'usr-dennis', name: 'Dennis Miranda', email: 'dennis@tinyacode.com', role: 'admin', active: true, tokenVersion: 1 },
  ],
});
