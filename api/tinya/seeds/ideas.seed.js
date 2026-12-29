import { defineSeed } from '@tinya-code/gas-admin';

export const ideasSeed = defineSeed('ideas', {
  keyField: 'id',
  rows: [
    {
      id: 'idea-propuestas-pdf',
      title: 'Generador visual de propuestas PDF',
      status: 'exploring',
      category: 'product',
      priority: 'high',
      canvasUrl: 'https://excalidraw.com/',
      summary: 'Crear cotizaciones limpias en PDF directamente desde los servicios y datos del cliente en el CRM.',
      content:
        '## Objetivo\nReducir de 30 minutos a 2 minutos el armado de una propuesta comercial.\n\n## Flujo inicial\n- Seleccionar cliente del CRM\n- Marcar paquetes incluidos\n- Ajustar hitos de pago (50% / 50%)\n- Exportar vista imprimible con `@media print`',
      moodboard: [],
      references: [{ label: 'Excalidraw', url: 'https://excalidraw.com/', type: 'canvas' }],
      clientId: '',
      projectId: 'prj-tinyacode-web',
      tags: ['crm', 'ventas', 'pdf'],
      position: 1,
    },
    {
      id: 'idea-astro-restaurantes',
      title: 'Plantilla Astro para restaurantes con pedido por WhatsApp',
      status: 'inbox',
      category: 'product',
      priority: 'medium',
      canvasUrl: 'https://excalidraw.com/',
      summary: 'Acelerar entregas del plan Menú Digital QR usando una plantilla base optimizada para móviles.',
      content:
        '## Qué incluye\n- Categorías fijas y buscador instantáneo\n- Carrito ligero que arma el mensaje de WhatsApp\n- Panel `@tinya-code/gas-admin-ui` para precios y disponibilidad',
      moodboard: [],
      references: [{ label: 'Astro Docs', url: 'https://docs.astro.build/', type: 'docs' }],
      clientId: 'cli-bistro-lima',
      projectId: '',
      tags: ['astro', 'menu-qr', 'whatsapp'],
      position: 2,
    },
    {
      id: 'idea-kit-nfc-eventos',
      title: 'Kit NFC para eventos universitarios y graduaciones',
      status: 'prototyping',
      category: 'client',
      priority: 'high',
      canvasUrl: 'https://excalidraw.com/',
      summary: 'Paquete con álbum digital personalizado + llaveros grabados para promociones escolares y universidades.',
      content:
        '## Propuesta de valor\nUn recuerdo físico que abre una galería privada al acercar el celular.\n\n## Pendiente validar\n- Costo unitario de impresión por volumen\n- Flujo de carga masiva a Cloudinary',
      moodboard: [],
      references: [],
      clientId: '',
      projectId: '',
      tags: ['nfc', 'producto', 'eventos'],
      position: 3,
    },
  ],
});
