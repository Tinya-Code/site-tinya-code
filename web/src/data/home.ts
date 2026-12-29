import type { BrandItem, FaqItem, ProcessStepItem, TeamMember, TechItem, TestimonialItem } from './types';

export const defaultBrands: BrandItem[] = [
  { id: 'repiit', name: 'Repiit Shop', logoUrl: 'https://www.tinyacode.com/logos/logo-repiit.svg', position: 1 },
  { id: 'travel', name: 'Accessible Travel Perú', logoUrl: 'https://www.tinyacode.com/logos/logo-travel.webp', position: 2 },
  { id: 'amira', name: 'Amira Inmobiliaria', logoUrl: 'https://www.tinyacode.com/logos/logo-amira.png', position: 3 },
  { id: 'qillary', name: 'Qillary', logoUrl: 'https://www.tinyacode.com/logos/logo-qillary.webp', position: 4 },
];

export const defaultTestimonials: TestimonialItem[] = [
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
    position: 3,
  },
];

export const processSteps: ProcessStepItem[] = [
  { number: '01', title: 'Conversamos', description: 'Nos cuentas sobre tu negocio, tus objetivos y lo que necesitas resolver.' },
  { number: '02', title: 'Propuesta', description: 'Definimos alcance exacto, inversión única y fecha estimada de entrega.' },
  { number: '03', title: 'Diseño', description: 'Preparamos la propuesta visual y ajustamos cada detalle contigo.' },
  { number: '04', title: 'Desarrollo', description: 'Construimos y probamos la solución en celular y computadora.' },
  { number: '05', title: 'Entrega', description: 'Publicamos tu proyecto y te acompañamos durante todo el soporte.' },
];

export const teamMembers: TeamMember[] = [
  {
    name: 'Pedro Alejandro',
    initials: 'PA',
    role: 'Desarrollo de software',
    experience: '4+ años de experiencia',
    bio: 'Enfocado en crear experiencias web, interfaces y soluciones digitales con base técnica sólida, rendimiento real y atención al detalle.',
    tone: 'primary',
  },
  {
    name: 'Dennis Miranda',
    initials: 'DM',
    role: 'Desarrollo de software',
    experience: '4 años de experiencia',
    bio: 'Transforma requerimientos e ideas de negocio en herramientas digitales claras, escalables, mantenibles y cuidadas.',
    tone: 'secondary',
  },
];

export const techStack: TechItem[] = [
  { id: 'angular', label: 'Angular' },
  { id: 'astro', label: 'Astro' },
  { id: 'tailwind', label: 'Tailwind CSS' },
  { id: 'typescript', label: 'TypeScript' },
  { id: 'javascript', label: 'JavaScript' },
  { id: 'nodejs', label: 'Node.js' },
  { id: 'nestjs', label: 'NestJS' },
  { id: 'php', label: 'PHP' },
];

export const defaultFaqs: FaqItem[] = [
  { question: '¿El precio es un pago único?', answer: 'Sí, los planes publicados son de pago único. Los costos adicionales, como dominio o hosting, se detallan en la cotización antes de iniciar.', scope: 'home' },
  { question: '¿Cuánto demora mi proyecto?', answer: 'Depende del alcance. Definimos una fecha estimada realista en la propuesta antes de comenzar el diseño y desarrollo.', scope: 'home' },
  { question: '¿El Punto de Venta emite comprobantes SUNAT?', answer: 'No. El sistema de Punto de Venta descrito en esta página no cuenta con conexión con SUNAT.', scope: 'home' },
  { question: '¿Incluye soporte?', answer: 'Sí. El periodo de soporte es de 30 o 60 días según el servicio contratado.', scope: 'home' },
  { question: '¿Atienden fuera de Lima?', answer: 'Sí. Coordinamos por WhatsApp y videollamada con negocios de todo el Perú.', scope: 'home' },
];
