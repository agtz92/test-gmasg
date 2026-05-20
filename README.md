# GmasG Plan Estratégico — Next.js

App Next.js que renderiza el plan estratégico de **g + g arquitectos** consumiendo `cms-content.json` (un nivel arriba en el repo). Mientras se monta el CMS real, el JSON es la fuente única de verdad.

## Stack

- Next.js 14 (App Router) · TypeScript · React 18
- `next/font/google` para Cormorant Garamond y Space Mono
- Sin dependencias UI — el CSS original se preservó en `app/globals.css`

## Estructura

```
web/
├── app/
│   ├── layout.tsx              Header + Nav + Footer compartidos
│   ├── page.tsx                Redirige a /diagnostico
│   ├── globals.css             CSS portado del HTML original
│   ├── diagnostico/page.tsx    01
│   ├── roles/page.tsx          02
│   ├── workflow/page.tsx       03
│   ├── ritmo/page.tsx          04
│   ├── plan/page.tsx           05
│   ├── ia/page.tsx             06
│   ├── trailcam/page.tsx       07 (draft)
│   └── dashboard/page.tsx      08 (draft)
├── components/
│   ├── Header.tsx · Nav.tsx · Footer.tsx
│   ├── SectionHeader.tsx · Callout.tsx · OwnerTag.tsx
│   ├── DiagItem.tsx · PlaceholderBlock.tsx
│   └── sections/
│       ├── DiagnosticoSection.tsx
│       ├── RolesSection.tsx
│       ├── WorkflowSection.tsx + WorkflowStage.tsx (client)
│       ├── RitmoSection.tsx
│       ├── PlanSection.tsx + PlanTask.tsx (client)
│       ├── IaSection.tsx
│       └── DraftSection.tsx
├── lib/
│   ├── content.ts              Importa ../cms-content.json y lo exporta tipado
│   └── types.ts                Tipos derivados de cms-schema.json
└── public/
    └── logo.png                Logo extraído del base64 del HTML original
```

## Componentes client vs server

- **Server por default**: páginas y la mayoría de componentes.
- **Client**: `Nav` (usa `usePathname`), `WorkflowStage` (acordeón), `PlanTask` (checkbox).

## Cómo correrlo

```bash
cd web
npm install
npm run dev    # http://localhost:3000
```

`npm run build` para producción · `npm run typecheck` para validar tipos.

## Editar contenido

Mientras no haya CMS, todo se edita en `../cms-content.json`. Cambiar un texto, marcar una tarea como hecha por default (`done: true`), agregar un dominio a un rol, etc.

- Para agregar una **nueva sección**: definir el tipo en `lib/types.ts`, agregarla a `sections` en el JSON, crear su componente en `components/sections/` y exponer la ruta en `app/<id>/page.tsx`. Actualizar también `site.navigation` en el JSON.
- Para reemplazar el JSON por un CMS real: solo `lib/content.ts` debe cambiar (mantener la misma forma exportada). Páginas y componentes no se tocan.

## Notas

- El logo original (130KB) fue extraído a `public/logo.png` para no inflar el bundle.
- La fuente Gotham se reemplaza por su fallback `Helvetica Neue` (el original venía embebida como base64 y se omitió a propósito).
- Sigue habiendo un HTML estático antiguo en la raíz del repo (`gmasg-plan-estrategico (4).html`); este proyecto Next lo reemplaza.
