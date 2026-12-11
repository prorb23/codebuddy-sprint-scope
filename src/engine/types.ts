export type BlueprintId = 'ai-saas-mvp' | 'b2b-marketplace' | 'fintech-mobile';

export type EngineeringLayer =
  | 'Auth & Security'
  | 'Core API & DB'
  | 'AI / ML'
  | 'Payments'
  | 'Frontend / Mobile'
  | 'DevOps & QA';

export interface ProductModule {
  id: string;
  name: string;
  layer: EngineeringLayer;
  storyPoints: number;
  techStack: string;
  deliverable: string;
}

export interface ProductBlueprint {
  id: BlueprintId;
  shortLabel: string;
  title: string;
  targetLaunchLabel: string;
  defaultModuleIds: string[];
}

export interface SprintEstimationResult {
  activeModules: ProductModule[];
  totalStoryPoints: number;
  sprintCount: number;
  estimatedWeeks: number;
  estimatedCostUsd: number;
  recommendedPod: string;
  stackSummary: string[];
  sowMarkdown: string;
}
