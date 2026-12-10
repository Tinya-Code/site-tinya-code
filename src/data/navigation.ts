export interface SubLink {
  text: string;
  href: string;
  description?: string;
  icon?: string;
}

export interface NavLink {
  text: string;
  href: string;
  isCTA?: boolean;
  sublinks?: SubLink[];
}

export const navLinks: NavLink[] = [
  {
    text: "Nosotros",
    href: "/about",
  },
  {
    text: "Servicios",
    href: "/services",
  },
  {
    text: "Blog",
    href: "/blog",
  },
  {
    text: "Portafolio",
    href: "/portfolio",
  },
  {
    text: "Solicitar propuesta",
    href: "/contact",
    isCTA: true,
  },
];

export const footerLinks = {
  main: [
    { text: "Diseño Web", href: "#precio" },
    { text: "Tiendas Virtuales", href: "#precio" },
    { text: "Landing Pages", href: "#precio" },
    { text: "SaaS", href: "#precio" },
  ],
  company: [
    { text: "Metodología", href: "/methodology" },
    { text: "Precios", href: "/pricing" },
    { text: "Testimonios", href: "/testimonials" },
    { text: "FAQ", href: "/faq" },
  ],
  legal: [
    { text: "Privacidad", href: "/privacy" },
    { text: "Términos", href: "/terms" },
  ],
};
