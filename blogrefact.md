

## Plan de Refactorización del Blog

### Paso 1 

```markdown
# Reglas del Agente — Tinya Code Blog

## OBLIGATORIO antes de generar o editar contenido de blog
Antes de crear, editar o refactorizar cualquier archivo en `src/content/blog/`,
el agente DEBE leer estos archivos en orden:

1. `guiaEstilo.md` — voz, tono y estilo de escritura de la marca
2. `reglasUso.md` — reglas de uso de imágenes, categorías y estructura MDX

No proceder con ningún contenido sin haber leído ambos archivos primero.

## Nicho del sitio
Diseño web, desarrollo de software y automatizaciones (Google Apps Script, integraciones API, herramientas para PYMEs peruanas).

## Stack técnico
Astro + Tailwind + TypeScript. Los posts van en `src/content/blog/*.mdx`.
```

---

### Paso 2 — Nuevo schema del frontmatter con array de imágenes

Así quedaría el nuevo frontmatter estándar para cada post:

```yaml
---
draft: false
title: 'Título del artículo con palabra clave'
description: 'Descripción de 150-160 caracteres para SEO.'
date: '2026-02-22'
updatedDate: '2026-02-22'
featured: true
category: 'Automatización'
readingTime: 8
author: 'Tinya Code Team'
tags: ['appscript', 'automatización', 'google-workspace']

# Array de imágenes — reemplaza heroImage único
images:
  - src: 'https://images.unsplash.com/photo-...'
    alt: 'Descripción detallada para SEO y accesibilidad'
    caption: 'Pie de foto opcional'
    hero: true          # la primera con hero:true es la imagen principal
  - src: 'https://images.unsplash.com/photo-...'
    alt: 'Segunda imagen del artículo'
    caption: ''
    hero: false

# SEO adicional
seoTitle: 'Título SEO si difiere del title'
canonicalUrl: ''
---
```

---

### Paso 3 — Actualizar el schema de Astro Content Collections

En `src/content/config.ts`:

```typescript
import { defineCollection, z } from 'astro:content';

const imageSchema = z.object({
  src: z.string(),
  alt: z.string(),
  caption: z.string().optional(),
  hero: z.boolean().default(false),
});

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    draft: z.boolean().default(false),
    title: z.string(),
    description: z.string().max(160),
    date: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    featured: z.boolean().default(false),
    category: z.enum([
      'Automatización',
      'Desarrollo Web',
      'Diseño',
      'Google Workspace',
      'Tutoriales',
      'Casos de Éxito',
    ]),
    readingTime: z.number(),
    author: z.string().default('Tinya Code Team'),
    tags: z.array(z.string()),
    images: z.array(imageSchema).min(1),
    seoTitle: z.string().optional(),
    canonicalUrl: z.string().optional(),
  }),
});

export const collections = { blog };
```

---

### Paso 4 — Los 6 posts a crear/refactorizar

Cada uno con +500 palabras, código real, caso práctico y mínimo 2 imágenes:

| # | Título | Categoría | Propósito |
|---|--------|-----------|-----------|
| 1 | Automatización con AppScript: guía real para PYMEs | Automatización | Educar + captar |
| 2 | Cómo generamos PDFs automáticos desde Google Sheets | Tutorial | Tutorial técnico |
| 3 | Diseño web en Perú: por qué tu negocio necesita una web en 2026 | Desarrollo Web | Informar + vender |
| 4 | Conectar WhatsApp con Google Sheets sin pagar Zapier | Automatización | Tutorial técnico |
| 5 | Caso real: cómo automatizamos el inventario de una tienda en Lima | Casos de Éxito | Prueba social |
| 6 | Astro vs WordPress: qué elegir para tu negocio en 2026 | Desarrollo Web | Comparación SEO |

---

### Paso 5 — Estructura obligatoria de cada post

```mdx
# Título H1 con keyword principal

Párrafo de introducción con el problema real del lector. (~100 palabras)

## El problema que todos conocen (H2)
...texto + imagen inline...

## Solución paso a paso (H2)

### Paso 1: ... (H3)
...código o captura...

### Paso 2: ... (H3)

## Resultado real / caso práctico (H2)
...números concretos, no genéricos...

## Preguntas frecuentes (H2)
**¿Cuánto cuesta implementar esto?**
...

## Conclusión + CTA interno (H2)
...enlace a otro post o al servicio relacionado...
```

---
