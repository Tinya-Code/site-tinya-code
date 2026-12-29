import type { FaqItem, ProcessStepItem, TeamMember, TestimonialItem } from './types';

export const defaultTestimonialsEn: TestimonialItem[] = [
  {
    id: 'test-accessible-travel',
    clientName: 'Francisco',
    clientRole: 'Founder',
    company: 'Accessible Travel Peru',
    projectTag: 'Tourism · Website',
    headline: 'Clearer bookings and direct inquiries',
    quote:
      'Our previous site did not inspire confidence and international travelers got lost booking. After the redesign, everything became faster and clearer. Now we get more direct inquiries and fewer drop-offs.',
    avatarInitials: 'F',
    avatarTone: 'primary',
    featured: true,
    position: 1,
  },
  {
    id: 'test-amira-inmobiliaria',
    clientName: 'Carla Villanueva',
    clientRole: 'Founder',
    company: 'Inmobiliaria Regional',
    projectTag: 'Real Estate · Platform',
    headline: 'Floor plans and visits in one place',
    quote:
      'Prospects used to call or email for basic details, slowing down sales. With the new platform, buyers browse floor plans, pricing, and book visits online—helping us close faster with less friction.',
    avatarInitials: 'CV',
    avatarTone: 'secondary',
    featured: true,
    position: 2,
  },
  {
    id: 'test-repiit-shop',
    clientName: 'Juan Carlos Pérez',
    clientRole: 'Founder',
    company: 'Repiit Shop',
    projectTag: 'E-commerce · Inventory',
    headline: 'Real-time stock and clearer deliveries',
    quote:
      'Stock mismatches used to frustrate shoppers. With real-time inventory sync, the store shows accurate availability and delivery timelines. Complaints dropped and repeat orders grew.',
    avatarInitials: 'JP',
    avatarTone: 'accent',
    featured: true,
    position: 3,
  },
];

export const processStepsEn: ProcessStepItem[] = [
  { number: '01', title: 'Discovery', description: 'You tell us about your business, goals, and what you want to solve.' },
  { number: '02', title: 'Proposal', description: 'We define clear scope, one-time pricing, and a realistic launch date.' },
  { number: '03', title: 'Design', description: 'We craft the visual proposal and refine every detail with you.' },
  { number: '04', title: 'Build', description: 'We engineer and test the solution across mobile and desktop.' },
  { number: '05', title: 'Launch', description: 'We publish your project and stay by your side during support.' },
];

export const teamMembersEn: TeamMember[] = [
  {
    name: 'Pedro Alejandro',
    initials: 'PA',
    role: 'Software Engineering',
    experience: '4+ years experience',
    bio: 'Focused on building fast, accessible web experiences, interfaces, and digital systems with strong architectural foundations.',
    tone: 'primary',
  },
  {
    name: 'Dennis Miranda',
    initials: 'DM',
    role: 'Software Engineering',
    experience: '4 years experience',
    bio: 'Turns business requirements and ideas into clean, scalable, maintainable digital tools.',
    tone: 'secondary',
  },
];

export const defaultFaqsEn: FaqItem[] = [
  { question: 'Is pricing a one-time payment?', answer: 'Yes. All published packages are one-time fees. External costs such as domain or hosting are detailed upfront in the quote.', scope: 'home' },
  { question: 'How long does a project take?', answer: 'It depends on scope. We provide a realistic estimated delivery date in the proposal before work starts.', scope: 'home' },
  { question: 'Does the POS issue SUNAT electronic receipts?', answer: 'No. The Point of Sale system described here does not include SUNAT integration.', scope: 'home' },
  { question: 'Is support included?', answer: 'Yes. Every package includes 30 or 60 days of post-launch technical support.', scope: 'home' },
  { question: 'Do you work outside Lima?', answer: 'Yes. We collaborate remotely via WhatsApp and video call with clients across Peru and internationally.', scope: 'home' },
];
