import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, TrendingUp, ArrowRight, X } from 'lucide-react';
import { useAppStore, HeatmapDayCell } from '../../store/useAppStore';
import { parseLocalYMD, formatReadableDateWithDay } from '../../lib/dateUtils';

type HeatmapMode = 'journey' | '30d' | number;

function getCellClass(cell: HeatmapDayCell, isSelected: boolean): string {
  if (cell.isPadding) {
    return 'bg-transparent border-transparent pointer-events-none';
  }
  const ring = isSelected ? 'ring-2 ring-navy-900 dark:ring-cream-100 ring-offset-1 dark:ring-offset-navy-900' : '';

  if (cell.isFuture) {
    return `bg-cream-200/35 dark:bg-navy-800/35 border border-dashed border-cream-300/60 dark:border-navy-700/40 opacity-50 ${ring}`;
  }
  if (cell.count === 0) {
    return `bg-cream-200/80 dark:bg-navy-800 border border-cream-300/40 dark:border-navy-700/50 ${ring}`;
  }
  if (cell.isAttemptOnly) {
    return `bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700/60 ${ring}`;
  }
  if (cell.count === 1) {
    return `bg-coral-100 dark:bg-coral-950/70 text-coral-800 dark:text-coral-300 border border-coral-200 dark:border-coral-900 ${ring}`;
  }
  if (cell.count === 2) {
    return `bg-coral-300 dark:bg-coral-800 text-coral-950 border border-coral-400 ${ring}`;
  }
  if (cell.count <= 4) {
    return `bg-coral-400 dark:bg-coral-600 text-white border border-coral-500 ${ring}`;
  }
  return `bg-coral-500 text-white shadow-sm border border-coral-600 ${ring}`;
}

export const ActivityHeatmap: React.FC = () => {
  const { get30DayActivity, getGitHubHeatmap } = useAppStore();
  const [mode, setMode] = useState<HeatmapMode>('journey');
  const [selectedCell, setSelectedCell] = useState<HeatmapDayCell | null>(null);

  const activity30 = get30DayActivity();
  const githubData = useMemo(
    () => getGitHubHeatmap(mode === '30d' ? 'journey' : mode),
    [getGitHubHeatmap, mode, activity30]
  );

  const totalEfforts =
    mode === '30d'
      ? activity30.reduce((acc, curr) => acc + curr.count, 0)
      : githubData.totalEfforts;
  const activeDays =
    mode === '30d'
      ? activity30.filter((d) => d.count > 0).length
      : githubData.activeDays;

  const weekdayLabels = ['', 'Mon', '', 'Wed', '', 'Fri', ''];

  return (
    <div className="flex flex-col justify-between rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 transition-colors h-full">
      <div>
        {/* Header + View Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-cream-200 dark:border-navy-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-coral-500/10 text-coral-500 dark:bg-coral-500/20">
              <Calendar className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-serif text-lg font-bold text-navy-900 dark:text-cream-100">
                {mode === '30d'
                  ? '30-Day Activity Heatmap'
                  : mode === 'journey'
                  ? "Prep Activity Map (Since Nov '26)"
                  : `${mode} Activity Map`}
              </h2>
              <p className="text-xs text-navy-600/70 dark:text-cream-300/50">
                <span className="font-semibold text-coral-500">{activeDays}</span> active days • Click any day to inspect
              </p>
            </div>
          </div>

          {/* Mode Tabs: Since Nov '26 | Years | 30 Days */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-cream-300 bg-cream-100 p-1 dark:border-navy-700 dark:bg-navy-850 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setMode('journey');
                setSelectedCell(null);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                mode === 'journey'
                  ? 'bg-navy-900 text-cream-100 shadow-xs dark:bg-coral-500 dark:text-navy-950'
                  : 'text-navy-700 hover:text-navy-950 dark:text-cream-300'
              }`}
            >
              Since Nov '26
            </button>

            {githubData.availableYears.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => {
                  setMode(yr);
                  setSelectedCell(null);
                }}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold transition ${
                  mode === yr
                    ? 'bg-navy-900 text-cream-100 shadow-xs dark:bg-coral-500 dark:text-navy-950'
                    : 'text-navy-700 hover:text-navy-950 dark:text-cream-300'
                }`}
              >
                {yr}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMode('30d');
                setSelectedCell(null);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                mode === '30d'
                  ? 'bg-navy-900 text-cream-100 shadow-xs dark:bg-coral-500 dark:text-navy-950'
                  : 'text-navy-700 hover:text-navy-950 dark:text-cream-300'
              }`}
            >
              30 Days
            </button>
          </div>
        </div>

        {/* Heatmap Body */}
        {mode === '30d' ? (
          <div className="mt-5">
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-2">
              {activity30.map((item) => (
                <button
                  key={item.date}
                  type="button"
                  onClick={() => setSelectedCell(item)}
                  className={`group relative flex flex-col items-center justify-center h-9 rounded-xl transition-all hover:scale-110 cursor-pointer ${getCellClass(
                    item,
                    selectedCell?.date === item.date
                  )}`}
                >
                  <span className="text-[10px] font-semibold opacity-70 group-hover:opacity-100">
                    {parseLocalYMD(item.date).getDate()}
                  </span>

                  {/* Tooltip on hover */}
                  <div className="pointer-events-none absolute bottom-full mb-2 hidden -translate-x-1/2 left-1/2 whitespace-nowrap rounded-lg bg-navy-900 px-2.5 py-1 text-[11px] font-medium text-cream-100 shadow-xl group-hover:block z-30 dark:bg-cream-100 dark:text-navy-950">
                    <span className="font-bold">{item.date}</span>: {item.count} {item.isAttemptOnly ? 'attempt effort' : 'total effort'}
                    {item.attempts > 0 ? ` • ${item.attempts} attempted` : ''}
                    {item.revisions > 0 ? ` • ${item.revisions} revised` : ''}
                    {item.studyMinutes > 0 ? ` • ${item.studyMinutes}m focus` : ''}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* GitHub-Style Full Year / Journey Matrix */
          <div className="mt-4 overflow-x-auto pb-2">
            <div className="inline-block min-w-full">
              {/* Month Labels Row */}
              <div className="flex items-end mb-1.5 pl-8">
                <div className="relative h-4 flex gap-[3px]">
                  {githubData.weeks.map((week) => {
                    const labelObj = githubData.monthLabels.find(
                      (m) => m.weekIndex === week.weekIndex
                    );
                    return (
                      <div key={week.weekIndex} className="w-[11px] shrink-0 relative">
                        {labelObj && (
                          <span className="absolute left-0 top-0 whitespace-nowrap text-[10px] font-semibold text-navy-600/80 dark:text-cream-300/70">
                            {labelObj.label}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Weekday Labels + Week Columns */}
              <div className="flex gap-1.5">
                {/* Weekday column */}
                <div className="grid grid-rows-7 gap-[3px] pr-1 shrink-0 w-7">
                  {weekdayLabels.map((lbl, idx) => (
                    <div
                      key={idx}
                      className="h-[11px] flex items-center justify-end text-[9px] font-medium text-navy-500/80 dark:text-cream-300/50 leading-none"
                    >
                      {lbl}
                    </div>
                  ))}
                </div>

                {/* Weeks grid */}
                <div className="flex gap-[3px]">
                  {githubData.weeks.map((week) => (
                    <div key={week.weekIndex} className="grid grid-rows-7 gap-[3px] shrink-0">
                      {week.days.map((cell) => (
                        <button
                          key={cell.date}
                          type="button"
                          disabled={cell.isPadding}
                          onClick={() => !cell.isPadding && setSelectedCell(cell)}
                          title={
                            cell.isPadding
                              ? undefined
                              : `${cell.date} (${cell.dayName})${
                                  cell.isFuture
                                    ? ' — Upcoming'
                                    : `: ${cell.count} efforts${
                                        cell.attempts > 0 ? `, ${cell.attempts} attempted` : ''
                                      }${cell.revisions > 0 ? `, ${cell.revisions} revised` : ''}${
                                        cell.studyMinutes > 0 ? `, ${cell.studyMinutes}m focus` : ''
                                      }`
                                }`
                          }
                          className={`h-[11px] w-[11px] rounded-[2.5px] transition-transform hover:scale-125 focus:outline-none ${getCellClass(
                            cell,
                            selectedCell?.date === cell.date
                          )}`}
                          aria-label={cell.isPadding ? undefined : `${cell.date}: ${cell.count} efforts`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Selected Day Inspector */}
      {selectedCell && !selectedCell.isPadding && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-coral-200/80 bg-coral-50/70 px-3.5 py-2 text-xs dark:border-coral-900/50 dark:bg-coral-950/30 animate-in fade-in duration-150">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-navy-900 dark:text-cream-100">
              {formatReadableDateWithDay(selectedCell.date)}
            </span>
            {selectedCell.isFuture ? (
              <span className="text-navy-500 dark:text-cream-400">Upcoming date</span>
            ) : (
              <span className="text-navy-700 dark:text-cream-200">
                <strong>{selectedCell.count}</strong> {selectedCell.isAttemptOnly ? 'attempt effort' : 'efforts'}
                {selectedCell.attempts > 0 ? ` • ${selectedCell.attempts} attempted` : ''}
                {selectedCell.revisions > 0 ? ` • ${selectedCell.revisions} revised` : ''}
                {selectedCell.studyMinutes > 0 ? ` • ${selectedCell.studyMinutes}m focus` : ''}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {!selectedCell.isFuture && (
              <Link
                to={`/activity?date=${selectedCell.date}`}
                className="inline-flex items-center gap-1 font-bold text-coral-600 hover:underline dark:text-coral-400"
              >
                <span>View Day Log</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            )}
            <button
              type="button"
              onClick={() => setSelectedCell(null)}
              className="rounded-lg p-0.5 text-navy-500 hover:bg-cream-200 dark:text-cream-300 dark:hover:bg-navy-800"
              aria-label="Close selected day"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Heatmap Footer & Legend */}
      <div className="mt-4 pt-3 border-t border-cream-200/70 dark:border-navy-800 flex flex-wrap items-center justify-between gap-3 text-xs text-navy-600/70 dark:text-cream-300/50">
        <div className="flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5 text-coral-500" />
          <span>
            Total: <strong className="text-navy-900 dark:text-cream-100">{totalEfforts}</strong> tracked efforts{' '}
            {mode === 'journey' ? '(Nov 2026 onward)' : mode === '30d' ? '(Last 30 days)' : `(${mode})`}
          </span>
        </div>

        {/* Intensity Legend */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1 pr-2 border-r border-cream-300/60 dark:border-navy-700/60">
            <span className="h-2.5 w-2.5 rounded bg-amber-100 border border-amber-300 dark:bg-amber-950/60 dark:border-amber-700" />
            <span className="text-[10px]">Attempted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[10px]">Less</span>
            <span className="h-2.5 w-2.5 rounded bg-cream-200 border border-cream-300 dark:bg-navy-800" />
            <span className="h-2.5 w-2.5 rounded bg-coral-100 dark:bg-coral-950/70" />
            <span className="h-2.5 w-2.5 rounded bg-coral-300 dark:bg-coral-800" />
            <span className="h-2.5 w-2.5 rounded bg-coral-400 dark:bg-coral-600" />
            <span className="h-2.5 w-2.5 rounded bg-coral-500" />
            <span className="text-[10px]">More</span>
          </div>
        </div>
      </div>
    </div>
  );
};
