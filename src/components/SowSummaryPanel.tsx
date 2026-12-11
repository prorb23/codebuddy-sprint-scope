import React, { useState } from 'react';
import { Copy, Check, FileCode2 } from 'lucide-react';
import type { SprintEstimationResult } from '../engine/types';

interface SowSummaryPanelProps {
  estimation: SprintEstimationResult;
}

export const SowSummaryPanel: React.FC<SowSummaryPanelProps> = ({ estimation }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(estimation.sowMarkdown).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCode2 className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-[#888888]">
            Generated Technical SOW
          </h2>
        </div>
        <span className="font-mono text-[11px] text-neutral-500 dark:text-[#888888]">
          Markdown Brief
        </span>
      </div>

      <pre className="rounded-md border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-black p-4 font-mono text-xs text-neutral-800 dark:text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre-wrap max-h-96">
        {estimation.sowMarkdown}
      </pre>

      <button
        type="button"
        onClick={handleCopy}
        className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200 px-4 py-2 text-xs font-semibold transition-colors"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-emerald-500" />
            Technical SOW Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" />
            Copy Technical SOW (Markdown)
          </>
        )}
      </button>
    </section>
  );
};
