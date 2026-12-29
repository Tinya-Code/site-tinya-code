import { defineSeed } from '@tinya-code/gas-admin';

export const testimonialsSeed = defineSeed('testimonials', {
  keyField: 'id',
  rows: [
    {
      id: 'test-accessible-travel',
      clientName: 'Francisco',
      clientRole: 'Fundador',
      company: 'Accessible Travel Peru',
      projectTag: 'Turismo · Sitio web',
      headline: 'Reservas más claras y consultas directas',
      quote:
        'Nuestra página no transmitía confianza y muchos clientes extranjeros se perdían en el proceso de reserva. Después de actualizarla, todo se volvió más claro y rápido. Ahora recibimos más consultas directas y las reservas se concretan con menos fricción. Fue un cambio que nos dio tranquilidad y nos permitió enfocarnos en atender mejor a los viajeros.',
      avatarInitials: 'F',
      avatarTone: 'primary',
      featured: true,
      active: true,
      position: 1,
    },
    {
      id: 'test-amira-inmobiliaria',
      clientName: 'Carla Villanueva',
      clientRole: 'Fundadora',
      company: 'Inmobiliaria Regional',
      projectTag: 'Inmobiliaria · Plataforma web',
      headline: 'Información y visitas desde una sola plataforma',
      quote:
        'Los interesados en nuestros proyectos tenían que llamar o escribir correos para obtener información básica, lo que generaba demoras y pérdida de oportunidades. Con la nueva plataforma, los clientes pueden ver planos, precios y agendar visitas en línea. Eso nos ha permitido cerrar ventas más rápido y con menos esfuerzo.',
      avatarInitials: 'CV',
      avatarTone: 'secondary',
      featured: true,
      active: true,
      position: 2,
    },
    {
      id: 'test-repiit-shop',
      clientName: 'Juan Carlos Pérez',
      clientRole: 'Fundador',
      company: 'Repiit Shop',
      projectTag: 'E-commerce · Inventario',
      headline: 'Stock y entregas más transparentes',
      quote:
        'Nuestro ecommerce tenía problemas de stock y los clientes se quejaban porque no sabían si los productos estaban disponibles. Con la integración de inventario en tiempo real, ahora la tienda muestra lo que realmente tenemos y los tiempos de entrega son claros. Los reclamos bajaron y las ventas repetidas aumentaron.',
      avatarInitials: 'JP',
      avatarTone: 'accent',
      featured: true,
      active: true,
      position: 3,
    },
  ],
});
