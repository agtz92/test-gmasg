// Tipos del CMS — generados a mano desde cms-schema.json
// Mientras no exista CMS real, el contenido vive en cms-content.json (raíz del repo).

export type OwnerCode = "C" | "G" | "A";
export type OwnerLabelRole = "carlos" | "guillermo" | "shared";
export type Severity = "critical" | "warning" | "ok";
export type DotColor = "red" | "yellow" | "green";
export type Priority = "high" | "medium" | "low" | "next-stage";
export type PhaseColor = "accent" | "carlos" | "guillermo" | "yellow";
export type Quarter = "Q1" | "Q2" | "Q3" | "Q4" | "Cierre";
export type DraftStatus = "published" | "draft";

export interface Callout {
  label: string;
  body: string;
}

export interface TwoLineTitle {
  line1: string;
  line2: string;
}

export interface PlaceholderBlock {
  tag: string;
  heading: string;
  body: string;
  stamp: string;
}

export interface OwnerTag {
  label: string;
  role: OwnerLabelRole;
}

export interface DiagItem {
  tone: Severity;
  label: string;
  text: string;
}

// ── Site / Settings ─────────────────────────────────────────────────────────
export interface NavigationItem {
  id: string;
  label: string;
}

export interface FooterBlock {
  left: string;
  center: string;
  right: string;
}

export interface ThemeBlock {
  tokens: Record<string, string>;
  fonts: Record<string, string>;
}

export interface SiteSettings {
  brand: string;
  documentTitle: string;
  subtitle: string;
  version: string;
  releaseDate: string;
  horizon: string;
  confidentiality: string;
  footer: FooterBlock;
  theme: ThemeBlock;
  navigation: NavigationItem[];
}

// ── 01 Diagnóstico ──────────────────────────────────────────────────────────
export interface DiagCard {
  title: string;
  items: string[];
}

export interface DiagBucket {
  key: Severity;
  tone: Severity;
  label: string;
  dotColor: DotColor;
  cards: DiagCard[];
}

export interface DiagnosticoSection {
  id: "diagnostico";
  order: 1;
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
  callout: Callout;
  buckets: DiagBucket[];
}

// ── 02 Roles ────────────────────────────────────────────────────────────────
export interface RoleDomain {
  name: string;
  responsibilities: string[];
}

export interface Role {
  key: OwnerLabelRole;
  name: string;
  title: string;
  color: string;
  domains: RoleDomain[];
}

export interface SharedItem {
  title: string;
  detail: string;
}

export interface SharedZone {
  title: string;
  items: SharedItem[];
}

export interface Rule {
  number: number;
  severity: Severity;
  text: string;
}

export interface RulesBlock {
  title: string;
  items: Rule[];
}

export interface RolesSection {
  id: "roles";
  order: 2;
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
  callout: Callout;
  roles: Role[];
  sharedZone: SharedZone;
  rules: RulesBlock;
}

// ── 03 Workflow ─────────────────────────────────────────────────────────────
export interface WorkflowStep {
  id: string;
  title: string;
  detail: string;
  tool: string | null;
  owner: string;
}

export interface WorkflowOwner {
  label: string;
  role: OwnerLabelRole;
}

export interface WorkflowStage {
  number: string;
  name: string;
  sub: string;
  owners: WorkflowOwner[];
  steps: WorkflowStep[];
  output: string;
}

export interface WorkflowSection {
  id: "workflow";
  order: 3;
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
  stages: WorkflowStage[];
}

// ── 04 Ritmo ────────────────────────────────────────────────────────────────
export interface RhythmDay {
  day: string;
  highlight: boolean;
  events: string[];
}

export interface RitualBlock {
  title: string;
  items: DiagItem[];
}

export interface RitmoSection {
  id: "ritmo";
  order: 4;
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
  callout: Callout;
  weeklyRhythm: RhythmDay[];
  biweeklyRituals: RitualBlock;
  monthlyRituals: RitualBlock;
}

// ── 05 Plan ─────────────────────────────────────────────────────────────────
export interface PlanTask {
  owner: OwnerCode;
  text: string;
  priority?: string;
  done?: boolean;
}

export interface PlanWeek {
  label: string;
  title: string;
  tasks: PlanTask[];
}

export interface PlanMonth {
  monthNumber: string;
  monthName: string;
  title: string;
  titleBadge?: string;
  focus: string;
  weeks: PlanWeek[];
}

export interface PlanPhase {
  key: string;
  phaseNumber: number;
  quarter: string;
  period: string;
  name: string;
  color: PhaseColor;
  months: PlanMonth[];
}

export interface PhaseOverview {
  quarter: string;
  period: string;
  name: string;
  description: string;
  changes: number;
  color: PhaseColor;
}

export interface AugustNote {
  icon: string;
  headline: string;
  body: string;
}

export interface OwnerLegendItem {
  code: OwnerCode;
  label: string;
}

export interface PlanSection {
  id: "plan";
  order: 5;
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
  callout: Callout;
  augustNote: AugustNote;
  phasesOverview: PhaseOverview[];
  phases: PlanPhase[];
  ownerLegend: OwnerLegendItem[];
}

// ── 06 IA ───────────────────────────────────────────────────────────────────
export interface AiUseCase {
  need: string;
  tools: string[];
  priority: Priority;
  justification: string;
}

export interface StackItem {
  tone: Severity;
  name: string;
  description: string;
}

export interface StackLayer {
  title: string;
  color: string;
  items: StackItem[];
}

export interface IaSection {
  id: "ia";
  order: 6;
  number: string;
  label: string;
  title: TwoLineTitle;
  subtitle: string;
  callout: Callout;
  useCases: AiUseCase[];
  stackLayers: StackLayer[];
  closingNote: Callout;
}

// ── 07 TrailCam / 08 Dashboard ─────────────────────────────────────────────
export interface DraftSection {
  id: "trailcam" | "dashboard";
  order: number;
  number: string;
  label: string;
  status: DraftStatus;
  title: TwoLineTitle;
  subtitle: string;
  placeholder: PlaceholderBlock;
}

// ── Raíz ────────────────────────────────────────────────────────────────────
export interface CmsContent {
  $schema: string;
  site: SiteSettings;
  sections: {
    "01_diagnostico": DiagnosticoSection;
    "02_roles": RolesSection;
    "03_workflow": WorkflowSection;
    "04_ritmo": RitmoSection;
    "05_plan": PlanSection;
    "06_ia": IaSection;
    "07_trailcam": DraftSection;
    "08_dashboard": DraftSection;
  };
}
