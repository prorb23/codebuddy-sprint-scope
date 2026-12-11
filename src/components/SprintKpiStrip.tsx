import React from 'react';
import type { SprintEstimationResult } from '../engine/types';

interface SprintKpiStripProps {
  estimation: SprintEstimationResult;
}

export const SprintKpiStrip: React.FC<SprintKpiStripProps> = ({ estimation }) => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Estimated Delivery
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {estimation.estimatedWeeks} Weeks
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          {estimation.sprintCount} × 2-week agile sprints
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Total Scope Complexity
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-[#0070F3]">
          {estimation.totalStoryPoints} pts
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] tabular-nums">
          {estimation.activeModules.length} engineering module(s)
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Estimated Investment
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
          ${estimation.estimatedCostUsd.toLocaleString('en-US')}
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888]">
          Fixed-pod transparent sprint billing
        </div>
      </div>

      <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4 hover:border-black/20 dark:hover:border-white/20 transition-colors">
        <div className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Architecture Layers
        </div>
        <div className="mt-1.5 text-2xl font-semibold font-mono tabular-nums text-neutral-900 dark:text-white">
          {estimation.stackSummary.length}
        </div>
        <div className="mt-1 text-xs text-neutral-500 dark:text-[#888888] truncate">
          {estimation.recommendedPod}
        </div>
      </div>
    </section>
  );
};
