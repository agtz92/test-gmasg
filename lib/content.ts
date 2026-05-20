import rawContent from "../../cms-content.json";
import type { CmsContent } from "./types";

// Single source of truth para todo el contenido del sitio.
// Hoy lee el JSON del repo; el día de mañana este módulo se reemplaza por una
// llamada al CMS real sin tocar las páginas/componentes.
export const content = rawContent as unknown as CmsContent;

export const site = content.site;
export const sections = content.sections;

export const diagnostico = sections["01_diagnostico"];
export const roles = sections["02_roles"];
export const workflow = sections["03_workflow"];
export const ritmo = sections["04_ritmo"];
export const plan = sections["05_plan"];
export const ia = sections["06_ia"];
export const trailcam = sections["07_trailcam"];
export const dashboard = sections["08_dashboard"];
