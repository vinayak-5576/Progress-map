import React from 'react';
import { CalendarDays, PieChart } from 'lucide-react';
import { timelineConfig } from '../data/guidanceAndTimeline';

function renderInlineBold(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-navy-900 dark:text-cream-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

const SHARE_BAR_COLORS = [
  'bg-coral-500',
  'bg-navy-800 dark:bg-coral-400',
  'bg-amber-500',
  'bg-emerald-500',
];

export const TimelinePage: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full bg-coral-100 px-3 py-0.5 text-xs font-semibold text-coral-600 dark:bg-coral-950/60 dark:text-coral-300">
          <CalendarDays className="h-3.5 w-3.5" />
          <span>2026–2027 Preparation Schedule</span>
        </div>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-navy-900 dark:text-cream-100">
          Timeline
        </h1>
      </div>

      {/* Target Headline Banner */}
      <div className="rounded-3xl border border-coral-200/80 bg-coral-50/70 p-5 shadow-soft-sm dark:border-coral-900/50 dark:bg-coral-950/20">
        <p className="text-sm sm:text-base leading-relaxed text-navy-800 dark:text-cream-100">
          {renderInlineBold(timelineConfig.targetHeadline)}
        </p>
      </div>

      {/* Schedule Table Card */}
      <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 sm:p-8 shadow-soft dark:border-navy-800 dark:bg-navy-900 transition-colors space-y-4">
        <div className="pb-3 border-b border-cream-200 dark:border-navy-800">
          <h2 className="font-serif text-xl font-bold text-navy-900 dark:text-cream-100">
            Phase-by-Phase Schedule
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cream-300/80 dark:border-navy-800">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-cream-100 dark:bg-navy-850 border-b border-cream-300/80 dark:border-navy-800">
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-cream-200 whitespace-nowrap">
                  Period
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-cream-200">
                  Focus
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-cream-200">
                  What to do
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 dark:divide-navy-800 bg-white/60 dark:bg-navy-900/50">
              {timelineConfig.schedule.map((row) => (
                <tr
                  key={row.period}
                  className="hover:bg-cream-100/60 dark:hover:bg-navy-850/40 transition-colors"
                >
                  <td className="px-4 py-3.5 align-top font-mono text-xs font-bold text-coral-600 dark:text-coral-400 whitespace-nowrap">
                    {row.period}
                  </td>
                  <td className="px-4 py-3.5 align-top font-semibold text-navy-900 dark:text-cream-100">
                    {row.focus}
                  </td>
                  <td className="px-4 py-3.5 align-top leading-relaxed text-navy-700 dark:text-cream-200/90">
                    {row.whatToDo}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Suggested Weekly Split After Exams */}
      <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 sm:p-8 shadow-soft dark:border-navy-800 dark:bg-navy-900 transition-colors space-y-5">
        <div className="flex items-center gap-2.5 pb-3 border-b border-cream-200 dark:border-navy-800">
          <PieChart className="h-5 w-5 text-coral-500" />
          <h2 className="font-serif text-xl font-bold text-navy-900 dark:text-cream-100">
            {timelineConfig.weeklySplitTitle}
          </h2>
        </div>

        {/* Stacked Proportion Bar */}
        <div className="h-3 w-full overflow-hidden rounded-full bg-cream-200 dark:bg-navy-800 flex">
          {timelineConfig.weeklySplit.map((item, idx) => (
            <div
              key={item.area}
              className={`${SHARE_BAR_COLORS[idx % SHARE_BAR_COLORS.length]} h-full`}
              style={{ width: `${item.share}%` }}
              title={`${item.area}: ${item.share}%`}
            />
          ))}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-cream-300/80 dark:border-navy-800">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-cream-100 dark:bg-navy-850 border-b border-cream-300/80 dark:border-navy-800">
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-cream-200">
                  Area
                </th>
                <th className="px-4 py-3 text-xs font-bold uppercase tracking-wider text-navy-800 dark:text-cream-200 text-right">
                  Share
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 dark:divide-navy-800 bg-white/60 dark:bg-navy-900/50">
              {timelineConfig.weeklySplit.map((item, idx) => (
                <tr
                  key={item.area}
                  className="hover:bg-cream-100/60 dark:hover:bg-navy-850/40 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-navy-900 dark:text-cream-100 flex items-center gap-2.5">
                    <span
                      className={`h-2.5 w-2.5 rounded-full shrink-0 ${
                        SHARE_BAR_COLORS[idx % SHARE_BAR_COLORS.length]
                      }`}
                    />
                    <span>{item.area}</span>
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-coral-600 dark:text-coral-400 text-right">
                    {item.share}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-sm leading-relaxed text-navy-700 dark:text-cream-200/90">
          {timelineConfig.weeklySplitNote}
        </p>
      </section>
    </div>
  );
};
