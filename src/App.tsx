import { useEffect, useMemo, useState } from 'react';
import { PRODUCT_BLUEPRINTS, PRODUCT_MODULES } from './data/productModules';
import { estimateSprintScope } from './engine/sprintEstimator';
import type { BlueprintId } from './engine/types';
import { SprintHeader } from './components/SprintHeader';
import { SprintKpiStrip } from './components/SprintKpiStrip';
import { ModuleMatrixPanel } from './components/ModuleMatrixPanel';
import { SowSummaryPanel } from './components/SowSummaryPanel';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(true);
  const [selectedId, setSelectedId] = useState<BlueprintId>(
    PRODUCT_BLUEPRINTS[0].id
  );
  const [selectedModuleIds, setSelectedModuleIds] = useState<
    Record<string, boolean>
  >(() => {
    const map: Record<string, boolean> = {};
    for (const id of PRODUCT_BLUEPRINTS[0].defaultModuleIds) {
      map[id] = true;
    }
    return map;
  });
  const [podEngineers, setPodEngineers] = useState<number>(3);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const blueprint = useMemo(
    () =>
      PRODUCT_BLUEPRINTS.find((b) => b.id === selectedId) ??
      PRODUCT_BLUEPRINTS[0],
    [selectedId]
  );

  const handleSelectBlueprint = (id: BlueprintId) => {
    const next =
      PRODUCT_BLUEPRINTS.find((b) => b.id === id) ?? PRODUCT_BLUEPRINTS[0];
    setSelectedId(next.id);
    const map: Record<string, boolean> = {};
    for (const modId of next.defaultModuleIds) {
      map[modId] = true;
    }
    setSelectedModuleIds(map);
  };

  const estimation = useMemo(
    () =>
      estimateSprintScope(
        blueprint,
        PRODUCT_MODULES,
        selectedModuleIds,
        podEngineers
      ),
    [blueprint, selectedModuleIds, podEngineers]
  );

  return (
    <div className="min-h-screen bg-white text-neutral-900 dark:bg-black dark:text-[#EDEDED] flex flex-col transition-colors duration-150">
      <SprintHeader
        blueprints={PRODUCT_BLUEPRINTS}
        selectedId={blueprint.id}
        onSelectBlueprint={handleSelectBlueprint}
        isDark={isDark}
        onToggleTheme={() => setIsDark((d) => !d)}
      />

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 flex-1">
        <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono text-neutral-500 dark:text-[#888888]">
              {blueprint.targetLaunchLabel}
            </div>
            <h1 className="mt-0.5 text-base sm:text-lg font-semibold tracking-tight text-neutral-900 dark:text-white">
              {blueprint.title}
            </h1>
          </div>
        </div>

        <SprintKpiStrip estimation={estimation} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <ModuleMatrixPanel
              modules={PRODUCT_MODULES}
              selectedModuleIds={selectedModuleIds}
              onToggleModule={(id) =>
                setSelectedModuleIds((prev) => ({ ...prev, [id]: !prev[id] }))
              }
              podEngineers={podEngineers}
              onPodChange={setPodEngineers}
            />
          </div>
          <div className="lg:col-span-5">
            <SowSummaryPanel estimation={estimation} />
          </div>
        </div>
      </main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] py-4 text-center text-xs text-neutral-500 dark:text-[#666666]">
        Codebuddy SprintScope · AI PRD-to-Architecture &amp; Sprint Estimator built for{' '}
        <a
          href="https://codebuddy.co"
          target="_blank"
          rel="noreferrer"
          className="text-neutral-900 dark:text-[#EDEDED] hover:underline"
        >
          Codebuddy
        </a>
      </footer>
    </div>
  );
}

export default App;
