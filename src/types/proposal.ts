export interface NavItem {
  href: string;
  label: string;
}

export interface TeamMember {
  name: string;
  specialty: string;
}

export interface ProblemTile {
  num: string;
  title: string;
  description: string;
}

export interface ScenarioRow {
  title: string;
  tagLabel: string;
  tagVariant: 'mvp' | 'future' | 'blue';
  workflow: string;
  outcome: string;
}

export interface FlowStep {
  num: string;
  title: string;
  subtitle: string;
}

export interface QuantMetric {
  chip: string;
  sourceLabel: string;
  sourceUrl: string;
  value: string;
  widthClass: string;
  variant: 'blue' | 'green';
  prefix: string;
  highlight: string;
  suffix: string;
  meta: string;
}

export interface SolutionPillar {
  key: string;
  title: string;
  subtitle: string;
  description: string;
  value: string;
}

export interface CompetitorRow {
  name: string;
  category: string;
  capabilities: string;
  hypothesis: string;
}

export interface ReferenceLink {
  label: string;
  url: string;
}

export interface JtbdCard {
  role: string;
  statement: string;
}

export interface PricingTier {
  tier: string;
  audience: string;
  valueAxis: string;
}

export interface CommitmentRow {
  priority: string;
  tagVariant: 'mvp' | 'stretch' | 'future';
  feature: string;
  acceptance: string;
  status: string;
}

export interface TimelinePhase {
  num: string;
  hours: string;
  title: string;
  description: string;
  accent?: boolean;
}

export interface RoadmapPhase {
  phase: string;
  title: string;
  description: string;
  accent?: boolean;
}
