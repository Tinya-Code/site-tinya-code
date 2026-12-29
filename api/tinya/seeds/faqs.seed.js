import { defineSeed } from '@tinya-code/gas-admin';

export const faqsSeed = defineSeed('faqs', {
  keyField: 'id',
  rows: [
    { id: 'faq-1', question: '¿El precio es un pago único?', answer: 'Sí, los planes publicados son de pago único. Los costos adicionales, como dominio o hosting, se detallan en la cotización antes de iniciar.', scope: 'home', active: true, position: 1 },
    { id: 'faq-2', question: '¿Cuánto demora mi proyecto?', answer: 'Depende del alcance. Definimos una fecha estimada realista en la propuesta antes de comenzar el diseño y desarrollo.', scope: 'home', active: true, position: 2 },
    { id: 'faq-3', question: '¿El Punto de Venta emite comprobantes SUNAT?', answer: 'No. El sistema de Punto de Venta descrito en esta página no cuenta con conexión con SUNAT.', scope: 'home', active: true, position: 3 },
    { id: 'faq-4', question: '¿Incluye soporte?', answer: 'Sí. El periodo de soporte es de 30 o 60 días según el servicio contratado.', scope: 'home', active: true, position: 4 },
    { id: 'faq-5', question: '¿Atienden fuera de Lima?', answer: 'Sí. Coordinamos por WhatsApp y videollamada con negocios de todo el Perú.', scope: 'home', active: true, position: 5 },
  ],
});
