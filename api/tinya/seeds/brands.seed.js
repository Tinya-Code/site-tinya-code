import { defineSeed } from '@tinya-code/gas-admin';

export const brandsSeed = defineSeed('brands', {
  keyField: 'id',
  rows: [
    { id: 'brand-repiit', name: 'Repiit Shop', logoUrl: 'https://www.tinyacode.com/logos/logo-repiit.svg', websiteUrl: 'https://www.tinyacode.com/', active: true, position: 1 },
    { id: 'brand-travel', name: 'Accessible Travel Perú', logoUrl: 'https://www.tinyacode.com/logos/logo-travel.webp', websiteUrl: 'https://www.tinyacode.com/', active: true, position: 2 },
    { id: 'brand-amira', name: 'Amira Inmobiliaria', logoUrl: 'https://www.tinyacode.com/logos/logo-amira.png', websiteUrl: 'https://www.tinyacode.com/', active: true, position: 3 },
    { id: 'brand-qillary', name: 'Qillary', logoUrl: 'https://www.tinyacode.com/logos/logo-qillary.webp', websiteUrl: 'https://www.tinyacode.com/', active: true, position: 4 },
  ],
});
