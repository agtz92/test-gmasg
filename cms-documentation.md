# Plan Estratégico GmasG — Documentación del sitio y CMS

## Origen

El sitio es un documento de una sola página (`gmasg-plan-estrategico (4).html`, ~1993 líneas) que sirve como Plan Estratégico Operacional 2026 para **g + g arquitectos** (Carlos & Guillermo). Está implementado como HTML/CSS/JS plano, sin framework. La navegación superior alterna entre 8 secciones aplicando la clase `.active` a un solo `<div class="section">`.

Esta documentación cubre:

1. La estructura completa del sitio.
2. Las 8 secciones, sus variables y cómo se conforman.
3. Los dos artefactos JSON que acompañan este documento:
   - `cms-schema.json` — **definición de tipos/campos** (lo que el CMS debe permitir editar).
   - `cms-content.json` — **contenido actual** extraído del HTML (valores listos para sembrar el CMS).

---

## Arquitectura global

| Bloque               | Selector / ubicación        | Función                                                                                   |
|----------------------|-----------------------------|-------------------------------------------------------------------------------------------|
| Header               | `<header>` (línea 711)      | Logo + metadatos del documento (versión, fecha, autores).                                  |
| Navegación           | `<nav>` (línea 731)         | 8 botones; cada uno llama `showSection(id, btn)`.                                          |
| Secciones            | `<div id="..." class="section">` × 8 | Una visible a la vez por la clase `.active`.                                       |
| Footer               | `<div class="doc-footer">`  | 3 líneas de cierre (marca · fecha · autores).                                              |
| Lógica               | `<script>` al final         | `showSection`, `toggleStage` (acordeón workflow), `toggleTask` (check de tareas del plan). |

### Settings globales (recomendado modelar aparte en el CMS)

- `brand`, `documentTitle`, `subtitle`, `version`, `releaseDate`, `horizon`, `confidentiality`.
- `logo` (hoy embebido como base64 en el HTML — moverlo a asset del CMS).
- `footer.{left,center,right}`.
- `navigation[] { id, label }`.
- `theme.tokens`, `theme.fonts` (paleta + tipografías; cambian poco pero conviene tenerlos versionados).

---

## Las 8 secciones

Las 8 secciones se modelan como **singletons** (una sola instancia editable). Las dos últimas (TrailCam, Dashboard) están en estado `draft` con un bloque placeholder.

| # | id            | Label                  | Tipo de contenido principal                                  |
|---|---------------|------------------------|--------------------------------------------------------------|
| 01| `diagnostico` | Diagnóstico            | 3 buckets (crítico/advertencia/ok) × 3 tarjetas con ítems     |
| 02| `roles`       | Roles & Organigrama    | 2 perfiles con dominios + zona compartida + 7 reglas         |
| 03| `workflow`    | Workflow               | 3 etapas con N pasos y output formal                         |
| 04| `ritmo`       | Ritmo Operativo        | 5 días + rituales quincenales + mensuales                    |
| 05| `plan`        | Plan Anual 2026        | 4 fases → 9 meses → semanas → tareas (48 cambios)            |
| 06| `ia`          | Stack de IA            | Tabla de casos de uso + 3 capas de stack                     |
| 07| `trailcam`    | TrailCam               | Placeholder (por definir)                                    |
| 08| `dashboard`   | Dashboard              | Placeholder (por definir)                                    |

### Campos comunes a cada sección

Todas las secciones comparten una **cabecera estándar**:

```
section-label  →  "01 — Diagnóstico"
section-title  →  Título partido en 2 líneas (componente TwoLineTitle)
section-sub    →  Párrafo de bajada
callout        →  (opcional) bloque resaltado con label + body
```

Después de la cabecera, cada sección tiene **bloques específicos** que se describen abajo.

---

## 01 · Diagnóstico

Bloque conceptual: estado actual del despacho, agrupado por severidad.

**Estructura:**
```
- header (label, title, subtitle, callout)
- buckets[3]              # crítico, advertencia, ok
    - key, tone, label, dotColor
    - cards[3]            # 3 tarjetas por bucket
        - title
        - items[]         # lista de bullets
```

Total: 3 buckets × 3 tarjetas × ~4 ítems = **~36 bullets editables**.

**Tipos:** `severity ∈ { critical, warning, ok }` y `dotColor ∈ { red, yellow, green }` (correlacionados pero independientes para flexibilidad visual).

---

## 02 · Roles & Organigrama

Dos perfiles (Carlos / Guillermo) con dominios de responsabilidad, una zona compartida y un set de reglas operativas.

**Estructura:**
```
- header + callout
- roles[2]
    - key (carlos|guillermo), name, title, color
    - domains[]
        - name
        - responsibilities[]
- sharedZone
    - title
    - items[] { title, detail }
- rules
    - title
    - items[] { number, severity, text }   # 7 reglas
```

Notas:
- En el HTML actual el bloque "Vicios Ocultos" de Guillermo está malformado (un `</ul>` extra y un dominio que abre dentro de otro). Al pasarlo al CMS quedó normalizado como un dominio más.
- Las reglas tienen severidad asociada para el color del dot.

---

## 03 · Workflow

Tres etapas secuenciales con pasos y un output formal. Cada etapa es un acordeón en la vista.

**Estructura:**
```
- header
- stages[3]
    - number (01/02/03), name, sub
    - owners[]                 # OwnerTag[] (líder + apoyo)
    - steps[]
        - id (1.1, 1.2…)
        - title, detail
        - tool (nullable, texto de herramienta sugerida)
        - owner (C | G | Ambos | "C números / G visual" | "G lidera")
    - output                   # texto del bloque "Output ↓"
```

Total: 6 + 8 + 7 = **21 pasos editables**.

> Sugerencia para el CMS: el campo `owner` del paso es texto libre porque hay variantes de redacción ("G lidera", "C números / G visual"). Si se quiere estricto, modelar como `enum<OwnerCode>` con un override `ownerLabel: string`.

---

## 04 · Ritmo Operativo

Calendario semanal fijo + rituales quincenales y mensuales.

**Estructura:**
```
- header + callout
- weeklyRhythm[5]              # Lunes..Viernes
    - day, highlight (bool), events[]
- biweeklyRituals { title, items[] }   # DiagItem[]
- monthlyRituals  { title, items[] }   # DiagItem[]
```

Cada `DiagItem` = `{ tone, label, text }` con tono `ok` o `warning`.

---

## 05 · Plan Anual 2026 (la sección más grande)

Es una jerarquía de 5 niveles:

```
phases[4]                        # Q2, Q3, Q4, Cierre
 └─ months[1–3]                  # 9 meses totales: Abr..Dic
     └─ weeks[1–4]               # ventanas quincenales con título propio
         └─ tasks[]              # 48 cambios en total
```

**Campos por nivel:**

```
Phase:    key, phaseNumber, quarter, period, name, color
Month:    monthNumber, monthName, title, titleBadge?, focus
Week:     label (ej. "Semana 1–2 · 1–11 Abril"), title, tasks[]
Task:     owner (C|G|A), priority? ("PRIORIDAD MÁXIMA"…), text, done (bool)
```

**Bloques de apoyo:**

- `augustNote` — aviso de capacidad reducida de Carlos en agosto (icon, headline, body).
- `phasesOverview[]` — los 4 trimestres como tarjetas resumen (con `changes` = nº de cambios del trimestre).
- `ownerLegend[]` — equivalencia entre código de inicial y nombre.

**Conteo:** 18 (Q2) + 13 (Q3) + 10 (Q4) + 8 (Cierre) = **49 tareas** (el documento dice 48 — Q3 tiene una tarea extra en Septiembre por la doble semana 3–4).

> El estado `done` por tarea es solo local en el HTML actual (clase `.done` toggleada por JS). Si quieren conservarlo entre sesiones, debe persistirse en el CMS.

---

## 06 · Stack de IA

Tabla de casos de uso + tres capas verticales del stack.

**Estructura:**
```
- header + callout
- useCases[10]
    - need, tools[], priority (high|medium|next-stage), justification
- stackLayers[3]
    - title, color, items[] { tone, name, description }
- closingNote (Callout)
```

> Aclaración: en el HTML el valor `pri-low` se usa visualmente para "Siguiente etapa", no para "Baja". Por eso el enum del schema usa `next-stage`.

---

## 07 · TrailCam y 08 · Dashboard

Ambas son **placeholders** en estado `draft`. Misma forma:

```
- id, order, number, label, status (draft)
- title (TwoLineTitle), subtitle
- placeholder { tag, heading, body, stamp }
```

Cuando se definan estas secciones, lo más limpio es crear un nuevo tipo (p.ej. `TrailcamSection`, `DashboardSection`) y cambiar `status` a `published`.

---

## Cómo usar los dos JSON

### `cms-schema.json` — para configurar el CMS

Define **qué campos existen, sus tipos y enums**. Sirve para mapear a:

- Sanity / Contentful / Strapi / Payload / Directus → cada `singleton` se vuelve un Document Type; cada `component` un Object Type reutilizable.
- Schemas TypeScript / Zod si se quiere validación en runtime.

**Convenciones:**

- `kind: "singleton"` = un único registro por sección (sin lista).
- `Callout`, `TwoLineTitle`, `OwnerTag`, `DiagItem`, `PlaceholderBlock` están en `components` para reutilizarse entre secciones.
- `nullable: true` señala campos opcionales (ej. `tool` en pasos del workflow, `titleBadge` en meses).
- `readonly: true` sobre `id` y `order` evita que el editor renombre slugs que rompan los anchors del navegación.

### `cms-content.json` — el contenido actual

Es **el valor de referencia**: lo que vive hoy en el HTML, ya estructurado. Sirve para:

1. **Seed inicial** del CMS — cargar este JSON y poblar los singletons.
2. **Documento de verdad** mientras el CMS aún no está en pie: editan el JSON, regeneran el HTML.
3. **Snapshot de migración**: si se cambia de CMS, este archivo es la fuente portable.

---

## Recomendaciones de implementación

1. **Tokens de color y tipografía:** modelarlos en `globalSettings.theme` permite cambiar la identidad sin tocar componentes.
2. **Logo:** hoy es un base64 dentro del HTML (pesa la mayor parte del archivo). Moverlo a un asset del CMS reduce el HTML de ~970KB a algo manejable.
3. **Tareas del Plan (sección 05):** son el contenido que cambiará con más frecuencia. Vale la pena darle al editor:
   - Filtro por owner (C/G/A).
   - Filtro por mes/semana.
   - Vista tipo Kanban si se quiere ir más allá de un CMS clásico.
4. **Diferencia entre `tone` (semántica) y `dotColor` (visual):** mantenerlos como campos separados permite, por ejemplo, marcar un ítem como `ok` pero con dot amarillo si se quiere flagear algo a futuro.
5. **Renderer:** una vez en CMS, lo natural es generar el HTML desde un template (Astro / Next / Eleventy) consumiendo el JSON. La estructura actual de clases CSS se mantiene 1:1.
6. **`titleBadge` (Agosto):** se usa una sola vez ("Carlos limitado — bebé"). Dejarlo opcional en el schema evita acoplar el componente a ese caso.
7. **TrailCam / Dashboard:** cuando se definan, no convertirlas en `placeholder` con más campos; crear su propio tipo con la forma real (ej. Dashboard tendrá métricas, fuentes de datos, frecuencia de refresh).

---

## Resumen

- 8 secciones, todas singleton.
- 5 componentes reutilizables: `Callout`, `TwoLineTitle`, `OwnerTag`, `DiagItem`, `PlaceholderBlock`.
- 4 enums clave: `OwnerCode`, `Severity`, `Priority`, `Quarter`.
- El contenido más voluminoso vive en la sección 05 (Plan) con jerarquía de 5 niveles.
- Las secciones 07 y 08 son drafts a completar.

Archivos generados:

- [cms-schema.json](cms-schema.json) — definición de tipos para el CMS.
- [cms-content.json](cms-content.json) — contenido actual extraído del HTML.
- [cms-documentation.md](cms-documentation.md) — este documento.
