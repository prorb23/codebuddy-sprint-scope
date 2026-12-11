import { describe, expect, it } from 'vitest';
import { PRODUCT_BLUEPRINTS, PRODUCT_MODULES } from '../../data/productModules';
import { estimateSprintScope } from '../sprintEstimator';

describe('sprintEstimator', () => {
  const aiSaas = PRODUCT_BLUEPRINTS[0];

  it('computes story points, sprint weeks, and cost for default AI SaaS MVP', () => {
    const selected: Record<string, boolean> = {};
    for (const id of aiSaas.defaultModuleIds) selected[id] = true;

    const est = estimateSprintScope(aiSaas, PRODUCT_MODULES, selected, 3);
    // 13 + 21 + 13 + 8 = 55 pts; 3 * 10 = 30 pts/sprint -> 2 sprints -> 4 weeks
    expect(est.totalStoryPoints).toBe(55);
    expect(est.sprintCount).toBe(2);
    expect(est.estimatedWeeks).toBe(4);
    expect(est.estimatedCostUsd).toBeGreaterThan(0);
    expect(est.sowMarkdown).toContain('Codebuddy Technical SOW — AI SaaS MVP');
  });

  it('reduces sprint weeks when pod size increases', () => {
    const allSelected: Record<string, boolean> = {};
    for (const m of PRODUCT_MODULES) allSelected[m.id] = true;

    const smallPod = estimateSprintScope(aiSaas, PRODUCT_MODULES, allSelected, 2);
    const largePod = estimateSprintScope(aiSaas, PRODUCT_MODULES, allSelected, 6);
    expect(largePod.estimatedWeeks).toBeLessThan(smallPod.estimatedWeeks);
  });
});
