import React from 'react';
import { ArrowDown, CornerUpLeft, GitBranch, RotateCcw } from 'lucide-react';

const LOOP_STEPS = [
  '1. Decide what feature needs to be implemented',
  '2. Let AI generate the implementation',
  '3. Inspect the generated code',
  '4. Ask AI to explain unfamiliar sections',
  '5. Identify remaining knowledge gaps',
  '6. Ask targeted follow-up questions',
  '7. Experiment by modifying inputs or implementation',
  '8. Verify your understanding independently',
  '9. Proceed to the next feature',
];

export const ContinuousLearningFlowchart: React.FC = () => {
  return (
    <div className="my-4 rounded-2xl border border-cream-300/80 bg-cream-100/70 p-4 sm:p-6 dark:border-navy-700/80 dark:bg-navy-950/50">
      <div className="flex items-center gap-2 mb-4 pb-2.5 border-b border-cream-200 dark:border-navy-800">
        <GitBranch className="h-4 w-4 text-coral-500" />
        <span className="text-xs font-bold uppercase tracking-wider text-navy-700 dark:text-cream-200">
          The Continuous Learning Loop
        </span>
      </div>

      <div className="w-full max-w-2xl mx-auto rounded-2xl border-2 border-dashed border-coral-300/80 bg-cream-50/80 p-3.5 sm:p-5 dark:border-coral-800/60 dark:bg-navy-900/60">
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3 items-stretch">
          {/* Vertical 9-step sequence */}
          <div className="flex flex-col items-center">
            {LOOP_STEPS.map((step, idx) => {
              const isStart = idx === 0;
              const isEnd = idx === LOOP_STEPS.length - 1;

              return (
                <React.Fragment key={step}>
                  <div
                    className={`w-full rounded-xl px-4 py-2 text-center text-xs sm:text-sm shadow-xs ${
                      isStart
                        ? 'border-2 border-coral-400 bg-white font-bold text-navy-900 dark:border-coral-500/80 dark:bg-navy-900 dark:text-cream-100'
                        : isEnd
                        ? 'border border-coral-300 bg-coral-50 font-bold text-coral-700 dark:border-coral-800/70 dark:bg-coral-950/40 dark:text-coral-300'
                        : 'border border-cream-300 bg-white font-semibold text-navy-900 dark:border-navy-700 dark:bg-navy-900 dark:text-cream-100'
                    }`}
                  >
                    {isStart && (
                      <div className="flex items-center justify-center gap-1 text-[10px] font-bold uppercase tracking-wider text-coral-500 mb-0.5">
                        <RotateCcw className="h-3 w-3" />
                        <span>Loop Start</span>
                      </div>
                    )}
                    <span>{step}</span>
                  </div>

                  {!isEnd && (
                    <div className="my-1 flex justify-center text-navy-400 dark:text-cream-400">
                      <ArrowDown className="h-3.5 w-3.5" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Right Loopback Rail */}
          <div className="flex sm:flex-col items-center justify-center gap-2 sm:w-40 rounded-xl border border-coral-200/80 bg-coral-50/70 p-3 dark:border-coral-900/50 dark:bg-coral-950/25">
            <CornerUpLeft className="h-4 w-4 text-coral-500 shrink-0" />
            <span className="text-[11px] font-bold text-coral-700 dark:text-coral-300 text-center leading-snug">
              Repeat loop for every significant feature
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
