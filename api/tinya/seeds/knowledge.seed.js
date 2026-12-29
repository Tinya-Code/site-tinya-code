import { defineSeed } from '@tinya-code/gas-admin';

export const knowledgeSeed = defineSeed('knowledge', {
  keyField: 'id',
  rows: [
    {
      id: 'knw-astro-tailwind',
      title: 'Skill: Arquitectura Astro SSG + Tailwind CSS v4',
      kind: 'skill',
      reviewStatus: 'in_use',
      url: 'https://docs.astro.build/en/guides/styling/#tailwind',
      summary:
        'Separación en Diseño Atómico (`icons`, `atoms`, `molecules`, `organisms`), datos tipados en `src/data/` y CSS manual solo para animaciones avanzadas.',
      snippet: 'npm install astro @astrojs/sitemap tailwindcss @tailwindcss/vite',
      attachmentUrl: '',
      tags: ['astro', 'tailwind', 'arquitectura'],
      favorite: true,
    },
    {
      id: 'knw-gas-deploy-checklist',
      title: 'Checklist de despliegue GAS + Clasp + Vercel',
      kind: 'checklist',
      reviewStatus: 'reference',
      url: 'https://github.com/google/clasp',
      summary:
        'Pasos antes de pasar a producción:\n1. Verificar `scriptId` en `api/.clasp.json`\n2. Correr `npm run build && npm run deploy`\n3. Ejecutar `setupAll()` una sola vez\n4. Cargar `VERCEL_DEPLOY_HOOK_URL` en Script Properties',
      snippet: 'cd api && npm run build && npm run deploy',
      attachmentUrl: '',
      tags: ['gas', 'clasp', 'vercel', 'deploy'],
      favorite: true,
    },
    {
      id: 'knw-seo-prompt',
      title: 'Prompt: Auditoría SEO técnica y JSON-LD',
      kind: 'prompt',
      reviewStatus: 'to_review',
      url: '',
      summary:
        'Prompt base para revisar canonical URLs, Open Graph, headings semánticos y schemas `Organization` / `Service` / `BreadcrumbList` en cada landing.',
      snippet: 'Audita el HTML generado en dist/ verificando: title único, meta description, canonical, og:image y JSON-LD válido.',
      attachmentUrl: '',
      tags: ['seo', 'prompt', 'json-ld'],
      favorite: false,
    },
    {
      id: 'knw-scroll-driven',
      title: 'Referencia: Animaciones CSS Scroll-Driven',
      kind: 'article',
      reviewStatus: 'to_review',
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations',
      summary:
        'Uso de `animation-timeline: scroll()` y `view()` con fallback en `IntersectionObserver` y respeto a `prefers-reduced-motion`.',
      snippet: '@supports (animation-timeline: view()) { .reveal-up { animation-timeline: view(); } }',
      attachmentUrl: '',
      tags: ['css', 'animaciones', 'performance'],
      favorite: false,
    },
  ],
});
