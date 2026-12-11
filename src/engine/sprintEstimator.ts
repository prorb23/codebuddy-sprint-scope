import type {
  ProductBlueprint,
  ProductModule,
  SprintEstimationResult,
} from './types';

// Average velocity per engineer per 2-week sprint = 10 story points
const POINTS_PER_ENGINEER_PER_SPRINT = 10;
const BLENDED_WEEKLY_RATE_PER_ENG_USD = 1150;

/**
 * Computes sprint count, delivery weeks, pod cost, and a Markdown SOW
 * from selected product modules and engineering pod size.
 */
export function estimateSprintScope(
  blueprint: ProductBlueprint,
  allModules: ProductModule[],
  selectedModuleIds: Record<string, boolean>,
  podEngineers: number
): SprintEstimationResult {
  const activeModules = allModules.filter((m) => selectedModuleIds[m.id]);
  const totalStoryPoints = activeModules.reduce(
    (sum, m) => sum + m.storyPoints,
    0
  );

  const safePod = Math.max(2, Math.min(6, podEngineers));
  const sprintVelocity = safePod * POINTS_PER_ENGINEER_PER_SPRINT;

  const sprintCount =
    totalStoryPoints > 0 ? Math.ceil(totalStoryPoints / sprintVelocity) : 0;
  const estimatedWeeks = sprintCount * 2;
  const estimatedCostUsd =
    estimatedWeeks * safePod * BLENDED_WEEKLY_RATE_PER_ENG_USD;

  const recommendedPod = `${safePod} Engineers (1 Tech Lead + ${safePod - 1} Full-Stack/AI) · 2-Wk Sprints`;

  const stackSummary = Array.from(
    new Set(activeModules.map((m) => m.techStack))
  );

  const moduleLines = activeModules
    .map(
      (m) =>
        `- **${m.name}** (${m.storyPoints} pts · ${m.techStack}) — ${m.deliverable}`
    )
    .join('\n');

  const sowMarkdown = `# Codebuddy Technical SOW — ${blueprint.shortLabel}

- **Blueprint:** ${blueprint.title}
- **Pod Configuration:** ${recommendedPod}
- **Total Scope:** ${totalStoryPoints} Story Points (${sprintCount} Sprints / ${estimatedWeeks} Weeks)
- **Estimated Investment:** $${estimatedCostUsd.toLocaleString('en-US')}

## Included Engineering Modules
${moduleLines || '- No modules selected'}
`;

  return {
    activeModules,
    totalStoryPoints,
    sprintCount,
    estimatedWeeks,
    estimatedCostUsd,
    recommendedPod,
    stackSummary,
    sowMarkdown,
  };
}
