import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  Search,
  Sparkles,
  Target,
  Table2,
  Play,
  ArrowRight,
  RotateCcw,
  CalendarDays,
  ListOrdered,
  BookOpen,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import {
  comparisonEntries,
  comparisonGaps,
  comparisonOverview,
  comparisonPriorityOrder,
  comparisonPriorityPicks,
  comparisonSchedule,
  comparisonTopics,
  ComparisonAction,
  ComparisonMatch,
} from '../../data/dsaComparison';
import { Item, ItemStatus } from '../../types';
import { launchSidePopup } from './DsaFocusDrawer';

type ComparisonSubTab = 'overview' | 'picks' | 'topics' | 'mapping';

const MATCH_BADGE: Record<ComparisonMatch, string> = {
  Shared: 'bg-emerald-500/10 text-emerald-700 border-emerald-300/80 dark:text-emerald-300 dark:border-emerald-700/50',
  Variant: 'bg-purple-500/10 text-purple-700 border-purple-300/80 dark:text-purple-300 dark:border-purple-700/50',
  Extra: 'bg-amber-500/10 text-amber-700 border-amber-300/80 dark:text-amber-300 dark:border-amber-700/50',
  'Main only': 'bg-sky-500/10 text-sky-700 border-sky-300/80 dark:text-sky-300 dark:border-sky-700/50',
};

const MATCH_DOT: Record<ComparisonMatch, string> = {
  Shared: 'bg-emerald-500',
  Variant: 'bg-purple-500',
  Extra: 'bg-amber-500',
  'Main only': 'bg-sky-500',
};

const ACTION_BADGE: Record<ComparisonAction, string> = {
  Main: 'bg-navy-900/10 text-navy-800 dark:bg-navy-800 dark:text-cream-200',
  Pick: 'bg-coral-500 text-white shadow-xs',
  Later: 'bg-cream-200 text-navy-700 dark:bg-navy-850 dark:text-cream-300',
  Repeat: 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
};

const SEVERITY_BADGE = {
  high: {
    pill: 'bg-coral-100 text-coral-700 dark:bg-coral-950/60 dark:text-coral-300',
    label: 'High Value Depth',
    dot: 'bg-coral-500',
  },
  medium: {
    pill: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    label: 'Valuable Applications',
    dot: 'bg-amber-500',
  },
  covered: {
    pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    label: 'Already Well Covered',
    dot: 'bg-emerald-500',
  },
};

export const DsaCourseComparisonView: React.FC = () => {
  const { dsaTracks, data, toggleDsaItem, openFocusSession } = useAppStore();

  const [subTab, setSubTab] = useState<ComparisonSubTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [matchFilter, setMatchFilter] = useState<'all' | ComparisonMatch>('all');
  const [actionFilter, setActionFilter] = useState<'all' | ComparisonAction>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');

  // Index all DSA items from Main and Advance by ID for instant status & focus-drawer resolution
  const itemById = useMemo(() => {
    const map = new Map<string, Item>();
    dsaTracks.forEach((track) => {
      track.sections.forEach((sec) => {
        sec.subsections.forEach((sub) => {
          sub.items.forEach((item) => {
            map.set(item.id, item);
          });
        });
      });
    });
    return map;
  }, [dsaTracks]);

  const getItemStatus = (itemId?: string): ItemStatus => {
    if (!itemId) return 'pending';
    const base = itemById.get(itemId);
    const override = data?.dsaItems[itemId];
    return override?.status || base?.status || 'pending';
  };

  const resolveEntryStatus = (mainItemIds?: string[], advItemId?: string) => {
    const mainStatuses = (mainItemIds || []).map((id) => getItemStatus(id));
    const advStatus = advItemId ? getItemStatus(advItemId) : undefined;

    const mainDone = mainStatuses.length > 0 && mainStatuses.every((s) => s === 'completed');
    const advDone = advStatus === 'completed';
    const anyCompleted = mainDone || advDone;
    const anyInProgress =
      mainStatuses.some((s) => s === 'in_progress') || advStatus === 'in_progress';

    const overall: ItemStatus = anyCompleted
      ? 'completed'
      : anyInProgress
      ? 'in_progress'
      : 'pending';

    return { overall, mainDone, advDone };
  };

  const getPrimaryItemForEntry = (
    mainItemIds?: string[],
    advItemId?: string,
    preferMain = false
  ): Item | undefined => {
    if (preferMain && mainItemIds?.length) {
      return itemById.get(mainItemIds[0]);
    }
    if (advItemId) return itemById.get(advItemId);
    if (mainItemIds?.length) return itemById.get(mainItemIds[0]);
    return undefined;
  };

  const handleOpenItem = (item?: Item) => {
    if (!item) return;
    let launched = false;
    if (item.links.practice && typeof window !== 'undefined') {
      if (window.innerWidth >= 768) {
        launched = launchSidePopup(item.links.practice);
      } else {
        const w = window.open(item.links.practice, '_blank', 'noopener,noreferrer');
        launched = Boolean(w);
      }
    }
    const defaultTab = item.links.practice
      ? 'practice'
      : item.links.video
      ? 'video'
      : item.links.article
      ? 'article'
      : 'notes';
    openFocusSession(item, defaultTab, launched);
  };

  const picksProgress = useMemo(() => {
    let completed = 0;
    let inProgress = 0;
    comparisonPriorityPicks.forEach((p) => {
      const st = getItemStatus(p.advItemId);
      if (st === 'completed') completed++;
      else if (st === 'in_progress') inProgress++;
    });
    return {
      completed,
      inProgress,
      total: comparisonPriorityPicks.length,
      pct: Math.round((completed / comparisonPriorityPicks.length) * 100),
    };
  }, [data, itemById]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return comparisonEntries.filter((entry) => {
      if (matchFilter !== 'all' && entry.match !== matchFilter) return false;
      if (actionFilter !== 'all' && entry.action !== actionFilter) return false;
      if (topicFilter !== 'all' && entry.topic !== topicFilter) return false;
      if (q) {
        const hay = `${entry.title} ${entry.topic} ${entry.notes || ''} ${entry.mainRow || ''} ${entry.advRow || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, matchFilter, actionFilter, topicFilter]);

  const openPickFilterInMapping = () => {
    setMatchFilter('all');
    setActionFilter('Pick');
    setTopicFilter('all');
    setSearchQuery('');
    setSubTab('mapping');
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. Recommendation & Overlap Hero Card */}
      <div className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 transition-colors">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-coral-100 px-3 py-0.5 text-xs font-semibold text-coral-600 dark:bg-coral-950/60 dark:text-coral-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Main DSA vs Advanced Zero to Hero · 680 Entries Audited</span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl font-bold text-navy-900 dark:text-cream-100">
              {comparisonOverview.recommendation}
            </h2>
            <p className="text-xs sm:text-sm text-navy-600/80 dark:text-cream-300/70 max-w-3xl">
              {comparisonOverview.summaryNote}
            </p>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 shrink-0 rounded-2xl border border-cream-200 bg-cream-100/80 px-4 py-3 dark:border-navy-800 dark:bg-navy-950/50">
            <div className="text-center">
              <div className="font-serif text-xl font-bold text-navy-900 dark:text-cream-100">
                {comparisonOverview.mainTotal}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-navy-500 dark:text-cream-400">
                Main DSA
              </div>
            </div>
            <div className="h-8 w-px bg-cream-300 dark:bg-navy-800" />
            <div className="text-center">
              <div className="font-serif text-xl font-bold text-coral-500">
                {comparisonOverview.advTotal}
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-navy-500 dark:text-cream-400">
                Advanced
              </div>
            </div>
            <div className="h-8 w-px bg-cream-300 dark:bg-navy-800" />
            <div className="text-center">
              <div className="font-serif text-xl font-bold text-emerald-600 dark:text-emerald-400">
                ~63%
              </div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-navy-500 dark:text-cream-400">
                Overlap
              </div>
            </div>
          </div>
        </div>

        {/* Stacked Overlap Bar */}
        <div className="mt-5">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-cream-200 dark:bg-navy-800">
            <div
              className="bg-emerald-500 transition-all duration-500"
              style={{ width: '61.3%' }}
              title="Shared: 253 (61.3%)"
            />
            <div
              className="bg-purple-500 transition-all duration-500"
              style={{ width: '1.9%' }}
              title="Variant: 8 (1.9%)"
            />
            <div
              className="bg-amber-500 transition-all duration-500"
              style={{ width: '36.8%' }}
              title="Extra: 152 (36.8%)"
            />
          </div>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {comparisonOverview.overlapBreakdown.map((item) => (
              <button
                key={item.match}
                type="button"
                onClick={() => {
                  setMatchFilter(item.match);
                  setActionFilter('all');
                  setSubTab('mapping');
                }}
                className="text-left rounded-xl border border-cream-200/90 bg-cream-100/70 px-3 py-2 hover:border-coral-300 dark:border-navy-800 dark:bg-navy-950/40 dark:hover:border-navy-700 transition"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-navy-800 dark:text-cream-200">
                    <span className={`h-2 w-2 rounded-full ${MATCH_DOT[item.match]}`} />
                    {item.match}
                  </span>
                  <span className="font-bold tabular-nums text-navy-900 dark:text-cream-100">
                    {item.count}{' '}
                    <span className="text-[11px] font-medium text-navy-500 dark:text-cream-400">
                      ({item.pct})
                    </span>
                  </span>
                </div>
                <div className="mt-0.5 text-[11px] text-navy-600/75 dark:text-cream-300/60 truncate">
                  {item.label}
                </div>
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMatchFilter('Main only');
                setActionFilter('all');
                setSubTab('mapping');
              }}
              className="text-left rounded-xl border border-cream-200/90 bg-cream-100/70 px-3 py-2 hover:border-coral-300 dark:border-navy-800 dark:bg-navy-950/40 dark:hover:border-navy-700 transition"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold text-navy-800 dark:text-cream-200">
                  <span className={`h-2 w-2 rounded-full ${MATCH_DOT['Main only']}`} />
                  Main only
                </span>
                <span className="font-bold tabular-nums text-navy-900 dark:text-cream-100">
                  {comparisonOverview.mainOnlyCount}
                </span>
              </div>
              <div className="mt-0.5 text-[11px] text-navy-600/75 dark:text-cream-300/60 truncate">
                Separate lessons in Main
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Sub-view Switcher Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap rounded-2xl border border-cream-300 bg-cream-50 p-1 dark:border-navy-800 dark:bg-navy-900 shadow-soft-sm">
          {(
            [
              { id: 'overview', label: 'Analysis & Strategy', icon: BookOpen },
              { id: 'picks', label: `12 Priority Picks (${picksProgress.completed}/12)`, icon: Target },
              { id: 'topics', label: 'Topic Breakdown (17)', icon: Layers },
              { id: 'mapping', label: 'Full Mapping (425)', icon: Table2 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  subTab === tab.id
                    ? 'bg-navy-900 text-cream-100 shadow-sm dark:bg-coral-500 dark:text-navy-950'
                    : 'text-navy-700 hover:text-navy-950 dark:text-cream-300 dark:hover:text-cream-100'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={openPickFilterInMapping}
          className="inline-flex items-center gap-1.5 rounded-xl border border-coral-300/80 bg-coral-50 px-3 py-2 text-xs font-semibold text-coral-700 hover:bg-coral-100 dark:border-coral-800 dark:bg-coral-950/40 dark:text-coral-300 transition"
        >
          <span>Filter Action → Pick in Sheet</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 3A. Overview & Strategy Tab */}
      {subTab === 'overview' && (
        <div className="space-y-6">
          {/* Where Advanced Actually Makes a Major Difference */}
          <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-cream-200 dark:border-navy-800">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 dark:text-cream-100">
                  Where Advanced Actually Makes a Major Difference
                </h3>
                <p className="text-xs text-navy-600/75 dark:text-cream-300/60 mt-0.5">
                  Key sections worth supplementing after completing Main DSA topics
                </p>
              </div>
              <span className="text-xs font-semibold text-coral-600 dark:text-coral-400">
                +54.7% additional workload overall
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comparisonGaps.map((gap) => {
                const badge = SEVERITY_BADGE[gap.severity];
                return (
                  <div
                    key={gap.title}
                    className="rounded-2xl border border-cream-200 bg-cream-100/60 p-4 dark:border-navy-800 dark:bg-navy-950/40 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-serif text-base font-bold text-navy-900 dark:text-cream-100">
                        {gap.title}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge.pill}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${badge.dot}`} />
                        {badge.label}
                      </span>
                    </div>
                    <p className="text-xs text-navy-700/90 dark:text-cream-200/80 leading-relaxed">
                      {gap.summary}
                    </p>
                    <ul className="space-y-1 text-xs text-navy-700 dark:text-cream-200/90">
                      {gap.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-coral-500 shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    {gap.verdict && (
                      <div className="pt-1 text-xs font-semibold text-navy-900 dark:text-cream-100">
                        → {gap.verdict}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Timeline Alignment + Priority Order */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-cream-200 dark:border-navy-800">
                <CalendarDays className="h-4 w-4 text-coral-500" />
                <h3 className="font-serif text-lg font-bold text-navy-900 dark:text-cream-100">
                  Internship Timeline Alignment
                </h3>
              </div>

              <div className="overflow-hidden rounded-2xl border border-cream-200 dark:border-navy-800">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-cream-100 dark:bg-navy-850 border-b border-cream-200 dark:border-navy-800">
                      <th className="px-3.5 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                        Period
                      </th>
                      <th className="px-3.5 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                        Focus
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-200 dark:divide-navy-800 bg-white/60 dark:bg-navy-900/40">
                    {comparisonSchedule.map((row) => (
                      <tr key={row.period}>
                        <td className="px-3.5 py-2.5 font-semibold text-coral-600 dark:text-coral-400 whitespace-nowrap">
                          {row.period}
                        </td>
                        <td className="px-3.5 py-2.5 text-navy-800 dark:text-cream-200">
                          {row.focus}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 space-y-4">
              <div className="flex items-center gap-2 pb-3 border-b border-cream-200 dark:border-navy-800">
                <ListOrdered className="h-4 w-4 text-coral-500" />
                <h3 className="font-serif text-lg font-bold text-navy-900 dark:text-cream-100">
                  Preparation Priority Order
                </h3>
              </div>

              <p className="text-xs text-navy-700 dark:text-cream-300/80 leading-relaxed">
                Don’t make completing all 267 Main entries a prerequisite for attempting coding assessments or applying for internships.
              </p>

              <ol className="space-y-2.5">
                {comparisonPriorityOrder.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-3 rounded-xl border border-cream-200/90 bg-cream-100/70 px-3.5 py-2.5 text-xs font-semibold text-navy-900 dark:border-navy-800 dark:bg-navy-950/40 dark:text-cream-100"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-coral-500 text-[11px] font-bold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </div>
      )}

      {/* 3B. 12 Priority Picks Tab */}
      {subTab === 'picks' && (
        <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-cream-200 dark:border-navy-800">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 dark:text-cream-100">
                The 12 Additional Problems to Prioritise
              </h3>
              <p className="text-xs text-navy-600/80 dark:text-cream-300/60 mt-1">
                High-ROI gap problems from Advanced Zero to Hero once you finish the corresponding Main topic. Connected directly to your live progress!
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-cream-200 bg-cream-100/80 px-4 py-2 dark:border-navy-800 dark:bg-navy-950/40 shrink-0">
              <div className="text-right">
                <div className="text-sm font-bold text-navy-900 dark:text-cream-100">
                  {picksProgress.completed} / {picksProgress.total} Solved
                </div>
                <div className="text-[11px] text-navy-500 dark:text-cream-400">
                  {picksProgress.pct}% complete
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {comparisonPriorityPicks.map((pick) => {
              const linkedItem = itemById.get(pick.advItemId);
              const status = getItemStatus(pick.advItemId);
              const isDone = status === 'completed';
              const isProgress = status === 'in_progress';

              return (
                <div
                  key={pick.pickNumber}
                  className={`rounded-2xl border p-4 transition ${
                    isDone
                      ? 'border-emerald-300/70 bg-emerald-50/40 dark:border-emerald-800/60 dark:bg-emerald-950/15'
                      : isProgress
                      ? 'border-coral-300/80 bg-coral-50/40 dark:border-coral-800/60 dark:bg-coral-950/15'
                      : 'border-cream-200 bg-cream-100/70 dark:border-navy-800 dark:bg-navy-950/40'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => linkedItem && toggleDsaItem(linkedItem.id, status)}
                        title="Toggle problem status"
                        className="mt-0.5 shrink-0 text-navy-400 hover:text-coral-500 transition"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                        ) : isProgress ? (
                          <Clock className="h-5 w-5 text-coral-500" />
                        ) : (
                          <Circle className="h-5 w-5" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-coral-500 px-1.5 py-0.5 text-[10px] font-bold text-white">
                            Pick #{pick.pickNumber}
                          </span>
                          <span className="rounded-md bg-cream-200 px-2 py-0.5 text-[10px] font-semibold text-navy-700 dark:bg-navy-800 dark:text-cream-300">
                            {pick.topic}
                          </span>
                          <span className="text-[10px] font-mono text-navy-500 dark:text-cream-400">
                            Adv #{pick.advRow}
                          </span>
                        </div>
                        <h4
                          className={`mt-1.5 text-sm font-bold text-navy-900 dark:text-cream-100 ${
                            isDone ? 'line-through opacity-75' : ''
                          }`}
                        >
                          {pick.title}
                        </h4>
                        <p className="mt-0.5 text-xs font-medium text-coral-600 dark:text-coral-400">
                          {pick.concept}
                        </p>
                        {pick.notes && (
                          <p className="mt-1 text-[11px] text-navy-600/80 dark:text-cream-300/65">
                            {pick.notes}
                          </p>
                        )}
                      </div>
                    </div>

                    {linkedItem && (
                      <button
                        type="button"
                        onClick={() => handleOpenItem(linkedItem)}
                        className="inline-flex items-center gap-1 rounded-xl border border-cream-300 bg-cream-50 px-2.5 py-1.5 text-[11px] font-semibold text-navy-800 hover:border-coral-400 hover:text-coral-600 dark:border-navy-700 dark:bg-navy-900 dark:text-cream-200 shrink-0 transition"
                      >
                        <Play className="h-3 w-3 text-coral-500" />
                        <span>Solve</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3C. Detailed Topic-Wise Comparison Table (17 Topics) */}
      {subTab === 'topics' && (
        <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-cream-200 dark:border-navy-800">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-navy-900 dark:text-cream-100">
                Topic-by-Topic Comparison (All 17 Sections)
              </h3>
              <p className="text-xs text-navy-600/75 dark:text-cream-300/60 mt-0.5">
                Click any topic row to filter the Full Mapping sheet to that section.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-cream-200 dark:border-navy-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-cream-100 dark:bg-navy-850 border-b border-cream-200 dark:border-navy-800">
                  <th className="px-3.5 py-3 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Topic
                  </th>
                  <th className="px-3 py-3 text-right font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Main
                  </th>
                  <th className="px-3 py-3 text-right font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Adv
                  </th>
                  <th className="px-3 py-3 text-right font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Shared
                  </th>
                  <th className="px-3 py-3 text-right font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
                    Variant
                  </th>
                  <th className="px-3 py-3 text-right font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Extra
                  </th>
                  <th className="px-3.5 py-3 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    What changes in Advanced
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200 dark:divide-navy-800 bg-white/60 dark:bg-navy-900/40">
                {comparisonTopics.map((row) => (
                  <tr
                    key={row.topic}
                    onClick={() => {
                      setTopicFilter(row.topic);
                      setMatchFilter('all');
                      setActionFilter('all');
                      setSubTab('mapping');
                    }}
                    className="cursor-pointer hover:bg-cream-100/80 dark:hover:bg-navy-850/60 transition-colors"
                  >
                    <td className="px-3.5 py-3 font-bold text-navy-900 dark:text-cream-100 whitespace-nowrap">
                      {row.topic}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums text-navy-700 dark:text-cream-300">
                      {row.main}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums font-semibold text-navy-900 dark:text-cream-100">
                      {row.adv}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">
                      {row.shared}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums font-semibold text-purple-600 dark:text-purple-400">
                      {row.variant}
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums font-bold text-amber-600 dark:text-amber-400">
                      {row.extra}
                    </td>
                    <td className="px-3.5 py-3 text-navy-700/90 dark:text-cream-200/80 min-w-[260px]">
                      {row.whatChanges}
                    </td>
                  </tr>
                ))}
                <tr className="bg-cream-100/90 dark:bg-navy-850/90 font-bold text-navy-900 dark:text-cream-100">
                  <td className="px-3.5 py-3">Total entries</td>
                  <td className="px-3 py-3 text-right tabular-nums">267</td>
                  <td className="px-3 py-3 text-right tabular-nums">413</td>
                  <td className="px-3 py-3 text-right tabular-nums text-emerald-600 dark:text-emerald-400">
                    253
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-purple-600 dark:text-purple-400">
                    8
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums text-amber-600 dark:text-amber-400">
                    152
                  </td>
                  <td className="px-3.5 py-3 font-medium text-navy-600 dark:text-cream-300/75">
                    Extra counts listings, including three repeat exercises.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* 3D. Full Mapped Comparison Sheet (425 Rows) */}
      {subTab === 'mapping' && (
        <section className="rounded-3xl border border-cream-300/80 bg-cream-50 p-5 sm:p-6 shadow-soft dark:border-navy-800 dark:bg-navy-900 space-y-4">
          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-navy-400 dark:text-cream-400" />
              <input
                type="text"
                placeholder="Search problems, notes, topic, or row number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-cream-300 bg-cream-100 pl-9 pr-3 py-2 text-xs text-navy-900 placeholder:text-navy-400 focus:border-coral-500 focus:outline-none focus:ring-1 focus:ring-coral-500 dark:border-navy-700 dark:bg-navy-850 dark:text-cream-100"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                className="rounded-xl border border-cream-300 bg-cream-100 px-3 py-1.5 text-xs font-semibold text-navy-800 dark:border-navy-700 dark:bg-navy-850 dark:text-cream-200 focus:outline-none focus:border-coral-500"
              >
                <option value="all">All Topics (17)</option>
                {comparisonTopics.map((t) => (
                  <option key={t.topic} value={t.topic}>
                    {t.topic}
                  </option>
                ))}
              </select>

              <select
                value={matchFilter}
                onChange={(e) => setMatchFilter(e.target.value as 'all' | ComparisonMatch)}
                className="rounded-xl border border-cream-300 bg-cream-100 px-3 py-1.5 text-xs font-semibold text-navy-800 dark:border-navy-700 dark:bg-navy-850 dark:text-cream-200 focus:outline-none focus:border-coral-500"
              >
                <option value="all">All Match Types</option>
                <option value="Shared">Shared (253)</option>
                <option value="Variant">Variant (8)</option>
                <option value="Extra">Extra (152)</option>
                <option value="Main only">Main only (12)</option>
              </select>

              <select
                value={actionFilter}
                onChange={(e) => setActionFilter(e.target.value as 'all' | ComparisonAction)}
                className="rounded-xl border border-cream-300 bg-cream-100 px-3 py-1.5 text-xs font-semibold text-navy-800 dark:border-navy-700 dark:bg-navy-850 dark:text-cream-200 focus:outline-none focus:border-coral-500"
              >
                <option value="all">All Actions</option>
                <option value="Pick">Pick (12)</option>
                <option value="Main">Main</option>
                <option value="Later">Later</option>
                <option value="Repeat">Repeat</option>
              </select>

              {(searchQuery || matchFilter !== 'all' || actionFilter !== 'all' || topicFilter !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setMatchFilter('all');
                    setActionFilter('all');
                    setTopicFilter('all');
                  }}
                  className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-coral-500 hover:bg-coral-50 dark:hover:bg-coral-950/30 transition"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-navy-600/80 dark:text-cream-300/60 px-1">
            <span>
              Showing <strong className="text-navy-900 dark:text-cream-100">{filteredEntries.length}</strong> of{' '}
              {comparisonEntries.length} entries
            </span>
            <span className="hidden sm:inline">
              Status syncs automatically with your Main & Advanced progress
            </span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto rounded-2xl border border-cream-200 dark:border-navy-800 max-h-[680px] overflow-y-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead className="sticky top-0 z-10 bg-cream-100 dark:bg-navy-850 border-b border-cream-200 dark:border-navy-800">
                <tr>
                  <th className="px-3 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Done
                  </th>
                  <th className="px-3 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Topic
                  </th>
                  <th className="px-2.5 py-2.5 text-center font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Main
                  </th>
                  <th className="px-2.5 py-2.5 text-center font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Adv
                  </th>
                  <th className="px-3 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Match
                  </th>
                  <th className="px-3 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Action
                  </th>
                  <th className="px-3 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300">
                    Lesson or Exercise
                  </th>
                  <th className="px-3 py-2.5 font-bold uppercase tracking-wider text-navy-700 dark:text-cream-300 text-right">
                    Open
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-200 dark:divide-navy-800 bg-white/70 dark:bg-navy-900/50">
                {filteredEntries.map((entry) => {
                  const statusInfo = resolveEntryStatus(entry.mainItemIds, entry.advItemId);
                  const targetItem = getPrimaryItemForEntry(
                    entry.mainItemIds,
                    entry.advItemId,
                    entry.action === 'Main'
                  );

                  return (
                    <tr
                      key={entry.id}
                      className={`hover:bg-cream-100/70 dark:hover:bg-navy-850/50 transition-colors ${
                        statusInfo.overall === 'completed' ? 'opacity-75' : ''
                      }`}
                    >
                      <td className="px-3 py-2.5">
                        <button
                          type="button"
                          onClick={() => targetItem && toggleDsaItem(targetItem.id, getItemStatus(targetItem.id))}
                          title={
                            statusInfo.mainDone && statusInfo.advDone
                              ? 'Completed in both Main & Advanced'
                              : statusInfo.mainDone
                              ? 'Completed in Main DSA'
                              : statusInfo.advDone
                              ? 'Completed in Advanced DSA'
                              : 'Mark as completed'
                          }
                          className="text-navy-400 hover:text-coral-500 transition"
                        >
                          {statusInfo.overall === 'completed' ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                          ) : statusInfo.overall === 'in_progress' ? (
                            <Clock className="h-4 w-4 text-coral-500" />
                          ) : (
                            <Circle className="h-4 w-4" />
                          )}
                        </button>
                      </td>
                      <td className="px-3 py-2.5 font-medium text-navy-700 dark:text-cream-300 whitespace-nowrap">
                        {entry.topic}
                      </td>
                      <td className="px-2.5 py-2.5 text-center font-mono text-[11px] text-navy-600 dark:text-cream-300/70 whitespace-nowrap">
                        {entry.mainRow || '—'}
                      </td>
                      <td className="px-2.5 py-2.5 text-center font-mono text-[11px] text-navy-600 dark:text-cream-300/70 whitespace-nowrap">
                        {entry.advRow || '—'}
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${MATCH_BADGE[entry.match]}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${MATCH_DOT[entry.match]}`} />
                          {entry.match}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold ${ACTION_BADGE[entry.action]}`}
                        >
                          {entry.action}
                          {entry.pickNumber ? ` #${entry.pickNumber}` : ''}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 min-w-[240px]">
                        <div className="font-semibold text-navy-900 dark:text-cream-100">
                          {entry.title}
                        </div>
                        {entry.notes && (
                          <div className="mt-0.5 text-[11px] text-navy-600/80 dark:text-cream-300/65">
                            {entry.notes}
                          </div>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right whitespace-nowrap">
                        {targetItem && (
                          <button
                            type="button"
                            onClick={() => handleOpenItem(targetItem)}
                            className="inline-flex items-center gap-1 rounded-lg border border-cream-300 bg-cream-50 px-2 py-1 text-[11px] font-semibold text-navy-800 hover:border-coral-400 hover:text-coral-600 dark:border-navy-700 dark:bg-navy-850 dark:text-cream-200 transition"
                          >
                            <Play className="h-2.5 w-2.5 text-coral-500" />
                            <span>Focus</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
