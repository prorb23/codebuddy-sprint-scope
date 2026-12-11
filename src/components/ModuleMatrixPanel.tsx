import React from 'react';
import type { ProductModule } from '../engine/types';

interface ModuleMatrixPanelProps {
  modules: ProductModule[];
  selectedModuleIds: Record<string, boolean>;
  onToggleModule: (id: string) => void;
  podEngineers: number;
  onPodChange: (n: number) => void;
}

export const ModuleMatrixPanel: React.FC<ModuleMatrixPanelProps> = ({
  modules,
  selectedModuleIds,
  onToggleModule,
  podEngineers,
  onPodChange,
}) => {
  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
          Feature &amp; Architecture Modules
        </h2>

        <div className="flex items-center gap-3">
          <span className="text-xs text-neutral-600 dark:text-[#888888]">
            Pod Size:
          </span>
          <input
            type="range"
            min={2}
            max={6}
            step={1}
            value={podEngineers}
            onChange={(e) => onPodChange(Number(e.target.value))}
            aria-label="Engineering pod size"
            className="w-24 h-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 appearance-none cursor-pointer accent-[#0070F3]"
          />
          <span className="font-mono tabular-nums text-xs font-semibold text-neutral-900 dark:text-white">
            {podEngineers} Eng
          </span>
        </div>
      </div>

      <div className="space-y-2.5">
        {modules.map((mod) => {
          const active = Boolean(selectedModuleIds[mod.id]);
          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onToggleModule(mod.id)}
              className={`w-full text-left rounded-md border p-3.5 transition-colors flex items-center justify-between gap-3 ${
                active
                  ? 'border-[#0070F3]/50 bg-[#0070F3]/[0.06]'
                  : 'border-black/[0.06] dark:border-white/[0.06] bg-white dark:bg-black hover:border-black/20 dark:hover:border-white/20'
              }`}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs sm:text-sm font-medium text-neutral-900 dark:text-white">
                    {mod.name}
                  </span>
                  <span className="rounded border border-black/[0.08] dark:border-white/[0.1] px-1.5 py-0.5 text-[10px] font-mono text-neutral-500 dark:text-[#888888]">
                    {mod.layer}
                  </span>
                </div>
                <div className="mt-1 text-[11px] text-neutral-500 dark:text-[#888888]">
                  <span className="font-mono text-[#0070F3]">{mod.techStack}</span> —{' '}
                  {mod.deliverable}
                </div>
              </div>

              <div className="shrink-0 font-mono tabular-nums text-xs font-semibold text-neutral-900 dark:text-white">
                {mod.storyPoints} pts
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
