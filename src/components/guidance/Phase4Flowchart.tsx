import React from 'react';
import {
  ArrowDown,
  CornerUpLeft,
  CheckCircle2,
  XCircle,
  GitBranch,
  RotateCcw,
} from 'lucide-react';

export const Phase4Flowchart: React.FC = () => {
  const initialSteps = [
    'Choose one feature',
    'Define expected behaviour',
    'Plan the change',
    'Implement with AI where useful',
  ];

  return (
    <div className="my-4 rounded-2xl border border-cream-300/80 bg-cream-100/70 p-4 sm:p-6 dark:border-navy-700/80 dark:bg-navy-950/50">
      <div className="flex items-center gap-2 mb-4 pb-2.5 border-b border-cream-200 dark:border-navy-800">
        <GitBranch className="h-4 w-4 text-coral-500" />
        <span className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-cream-200">
          Feature Build & Verification Flow
        </span>
      </div>

      <div className="flex flex-col items-center">
        {/* Steps A -> B -> C -> D */}
        {initialSteps.map((step) => (
          <React.Fragment key={step}>
            <div className="w-full max-w-sm rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-navy-900 shadow-xs dark:border-navy-700 dark:bg-navy-900 dark:text-cream-100">
              {step}
            </div>
            <div className="my-1.5 flex justify-center text-navy-400 dark:text-cream-400">
              <ArrowDown className="h-4 w-4" />
            </div>
          </React.Fragment>
        ))}

        {/* Retry Loop Region: E -> F -> G -> (No -> H -> loops back to E) */}
        <div className="w-full max-w-xl rounded-2xl border-2 border-dashed border-coral-300/80 bg-cream-50/80 p-3.5 sm:p-5 dark:border-coral-800/60 dark:bg-navy-900/60">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-stretch">
            {/* Main vertical path inside loop: E -> F -> G */}
            <div className="flex flex-col items-center">
              {/* E: Loop Target */}
              <div className="w-full rounded-xl border-2 border-coral-400 bg-white px-4 py-2.5 text-center shadow-xs dark:border-coral-500/80 dark:bg-navy-900">
                <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-coral-500 mb-0.5">
                  <RotateCcw className="h-3 w-3" />
                  <span>Inspect & Retry Target</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-navy-900 dark:text-cream-100">
                  Read the important changes
                </div>
              </div>

              <div className="my-1.5 flex justify-center text-navy-400 dark:text-cream-400">
                <ArrowDown className="h-4 w-4" />
              </div>

              {/* F */}
              <div className="w-full rounded-xl border border-cream-300 bg-white px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-navy-900 shadow-xs dark:border-navy-700 dark:bg-navy-900 dark:text-cream-100">
                Run your own tests
              </div>

              <div className="my-1.5 flex justify-center text-navy-400 dark:text-cream-400">
                <ArrowDown className="h-4 w-4" />
              </div>

              {/* G: Decision */}
              <div className="w-full rounded-2xl border-2 border-navy-800 bg-navy-900 px-4 py-2.5 text-center text-xs sm:text-sm font-bold text-cream-100 shadow-soft dark:border-cream-200/30 dark:bg-navy-800">
                Does it work as expected?
              </div>
            </div>

            {/* Right Loopback Rail: H -> back up to E */}
            <div className="flex sm:flex-col items-center justify-center gap-2 sm:w-44 rounded-xl border border-amber-300/80 bg-amber-50/80 p-3 dark:border-amber-800/70 dark:bg-amber-950/30">
              <div className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950/70 dark:text-red-300 shrink-0">
                <XCircle className="h-3 w-3" />
                <span>No</span>
              </div>

              <div className="rounded-xl border border-amber-300 bg-white px-3 py-2 text-center text-xs font-bold text-navy-900 shadow-xs dark:border-amber-700/70 dark:bg-navy-900 dark:text-cream-100">
                Isolate the failure and fix it
              </div>

              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-coral-600 dark:text-coral-400 text-center">
                <CornerUpLeft className="h-3.5 w-3.5 shrink-0" />
                <span>Back to “Read the important changes”</span>
              </div>
            </div>
          </div>
        </div>

        {/* Yes Branch: G -> I -> J */}
        <div className="my-1.5 flex flex-col items-center">
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 mb-1">
            <CheckCircle2 className="h-3 w-3" />
            <span>Yes</span>
          </div>
          <ArrowDown className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
        </div>

        {/* I */}
        <div className="w-full max-w-sm rounded-xl border border-emerald-300 bg-emerald-50/70 px-4 py-2.5 text-center text-xs sm:text-sm font-bold text-navy-900 shadow-xs dark:border-emerald-800/70 dark:bg-emerald-950/30 dark:text-cream-100">
          Commit the verified change
        </div>

        <div className="my-1.5 flex justify-center text-navy-400 dark:text-cream-400">
          <ArrowDown className="h-4 w-4" />
        </div>

        {/* J */}
        <div className="w-full max-w-sm rounded-xl border border-coral-300 bg-coral-50 px-4 py-2.5 text-center text-xs sm:text-sm font-bold text-coral-700 shadow-xs dark:border-coral-800/70 dark:bg-coral-950/40 dark:text-coral-300">
          Choose the next feature
        </div>
      </div>
    </div>
  );
};
