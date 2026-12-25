import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  CheckCircle2,
  Clock,
  Code2,
  Youtube,
  FileText,
  ExternalLink,
  PanelRight,
  Play,
  Pause,
  RotateCcw,
  StickyNote,
  RefreshCw,
  BookOpen,
} from 'lucide-react';
import { useAppStore, FocusDrawerTab } from '../../store/useAppStore';
import { getYouTubeEmbedUrl } from '../../lib/dateUtils';
import { ItemStatus } from '../../types';

function formatElapsed(totalSecs: number): string {
  const hrs = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (hrs > 0) return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  return `${pad(mins)}:${pad(secs)}`;
}

export function launchSidePopup(url: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const availW = window.screen?.availWidth || 1280;
    const availH = window.screen?.availHeight || 800;
    const width = Math.max(520, Math.round(availW * 0.54));
    const height = Math.max(600, availH - 60);
    const left = Math.max(0, availW - width);
    const top = 20;
    const features = `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`;
    const win = window.open(url, 'prep_practice_window', features);
    if (win) {
      win.focus();
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export const DsaFocusDrawer: React.FC = () => {
  const {
    data,
    focusSession,
    closeFocusSession,
    setDsaItemStatus,
    logDsaRevision,
    updateDsaNotes,
  } = useAppStore();

  const item = focusSession?.item || null;
  const userOverride = item ? data?.dsaItems[item.id] : undefined;
  const currentStatus: ItemStatus = userOverride?.status || item?.status || 'pending';
  const savedNotes = userOverride?.notes || item?.notes || '';
  const priorSeconds = userOverride?.timeSpentSeconds || 0;
  const attemptCount = userOverride?.attemptCount || 0;
  const revisionCount = userOverride?.revisionCount || 0;

  const itemHistoryLogs = item
    ? (data?.dailyLogs || [])
        .filter((l) => l.itemId === item.id || (l.area === 'DSA' && l.title === item.title))
        .slice(0, 6)
    : [];

  const [activeTab, setActiveTab] = useState<FocusDrawerTab>('practice');
  const [notes, setNotes] = useState('');
  const [elapsedSecs, setElapsedSecs] = useState(0);
  const [isStopwatchRunning, setIsStopwatchRunning] = useState(true);
  const [returnedBanner, setReturnedBanner] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const leftTabAtRef = useRef<number | null>(null);
  const accumulatedSecsRef = useRef<number>(0);
  const runStartedAtRef = useRef<number | null>(null);

  const getCurrentElapsedSecs = () => {
    if (runStartedAtRef.current === null) {
      return accumulatedSecsRef.current;
    }
    return accumulatedSecsRef.current + Math.max(0, Math.floor((Date.now() - runStartedAtRef.current) / 1000));
  };

  // Sync local drawer state whenever a new focus session opens
  useEffect(() => {
    if (!focusSession) {
      runStartedAtRef.current = null;
      accumulatedSecsRef.current = 0;
      return;
    }
    const { item: nextItem, initialTab } = focusSession;
    const override = data?.dsaItems[nextItem.id];
    setNotes(override?.notes || nextItem.notes || '');
    accumulatedSecsRef.current = 0;
    runStartedAtRef.current = Date.now();
    setElapsedSecs(0);
    setIsStopwatchRunning(true);
    setReturnedBanner(false);
    leftTabAtRef.current = null;

    if (initialTab === 'video' && nextItem.links.video) {
      setActiveTab('video');
    } else if (initialTab === 'article' && nextItem.links.article) {
      setActiveTab('article');
    } else if (nextItem.links.practice) {
      setActiveTab('practice');
    } else if (nextItem.links.video) {
      setActiveTab('video');
    } else if (nextItem.links.article) {
      setActiveTab('article');
    } else {
      setActiveTab('notes');
    }
  }, [focusSession]);

  // Wall-clock accurate stopwatch: resists Chrome background tab throttling
  useEffect(() => {
    if (!focusSession || !isStopwatchRunning) return;
    if (runStartedAtRef.current === null) {
      runStartedAtRef.current = Date.now();
    }

    const syncElapsed = () => {
      setElapsedSecs(getCurrentElapsedSecs());
    };

    syncElapsed();
    const id = window.setInterval(syncElapsed, 500);
    document.addEventListener('visibilitychange', syncElapsed);
    window.addEventListener('focus', syncElapsed);

    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', syncElapsed);
      window.removeEventListener('focus', syncElapsed);
    };
  }, [focusSession, isStopwatchRunning]);

  const handleToggleStopwatch = () => {
    if (isStopwatchRunning) {
      accumulatedSecsRef.current = getCurrentElapsedSecs();
      runStartedAtRef.current = null;
      setElapsedSecs(accumulatedSecsRef.current);
      setIsStopwatchRunning(false);
    } else {
      runStartedAtRef.current = Date.now();
      setIsStopwatchRunning(true);
    }
  };

  const handleResetStopwatch = () => {
    accumulatedSecsRef.current = 0;
    runStartedAtRef.current = isStopwatchRunning ? Date.now() : null;
    setElapsedSecs(0);
  };

  // Detect returning from LeetCode / external tab to prompt status update
  useEffect(() => {
    if (!focusSession) return;
    const handleVisibilityOrFocus = () => {
      if (document.hidden) {
        leftTabAtRef.current = Date.now();
      } else if (leftTabAtRef.current) {
        const awayMs = Date.now() - leftTabAtRef.current;
        if (awayMs >= 5000) {
          setReturnedBanner(true);
        }
        leftTabAtRef.current = null;
      }
    };
    const handleWindowBlur = () => {
      leftTabAtRef.current = Date.now();
    };
    const handleWindowFocus = () => {
      if (leftTabAtRef.current && Date.now() - leftTabAtRef.current >= 5000) {
        setReturnedBanner(true);
      }
      leftTabAtRef.current = null;
    };

    document.addEventListener('visibilitychange', handleVisibilityOrFocus);
    window.addEventListener('blur', handleWindowBlur);
    window.addEventListener('focus', handleWindowFocus);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
      window.removeEventListener('blur', handleWindowBlur);
      window.removeEventListener('focus', handleWindowFocus);
    };
  }, [focusSession]);

  if (!focusSession || !item) return null;

  const embedUrl = getYouTubeEmbedUrl(item.links.video);
  const actionSource =
    activeTab === 'video'
      ? 'video'
      : activeTab === 'article'
      ? 'article'
      : 'practice';

  const handleMarkCompleted = async () => {
    setIsSaving(true);
    try {
      await setDsaItemStatus(item.id, 'completed', notes, {
        timeSpentSeconds: getCurrentElapsedSecs(),
        actionSource,
      });
      closeFocusSession();
    } finally {
      setIsSaving(false);
    }
  };

  const handleKeepInProgress = async () => {
    setIsSaving(true);
    try {
      await setDsaItemStatus(item.id, 'in_progress', notes, {
        timeSpentSeconds: getCurrentElapsedSecs(),
        actionSource,
      });
      closeFocusSession();
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogRevision = async () => {
    setIsSaving(true);
    try {
      await logDsaRevision(item.id, notes, getCurrentElapsedSecs());
      closeFocusSession();
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveNotesOnly = async () => {
    if (notes !== savedNotes) {
      setIsSaving(true);
      try {
        await updateDsaNotes(item.id, notes);
      } finally {
        setIsSaving(false);
      }
    }
    closeFocusSession();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-xs transition-opacity"
        onClick={closeFocusSession}
      />

      {/* Slide-over Panel */}
      <aside
        aria-label="DSA Focus Companion"
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-cream-300 bg-cream-50 shadow-2xl dark:border-navy-800 dark:bg-navy-900 animate-in slide-in-from-right duration-200"
      >
        {/* Sticky Header */}
        <div className="flex items-start justify-between gap-3 border-b border-cream-200 p-4 sm:p-5 dark:border-navy-800">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                  currentStatus === 'completed'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                    : currentStatus === 'in_progress'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                    : 'bg-cream-200 text-navy-700 dark:bg-navy-800 dark:text-cream-300'
                }`}
              >
                {currentStatus === 'completed'
                  ? 'Completed'
                  : currentStatus === 'in_progress'
                  ? 'In Progress'
                  : 'Pending'}
              </span>

              {item.difficulty && (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                    item.difficulty === 'Easy'
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300'
                      : item.difficulty === 'Hard'
                      ? 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300'
                      : 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                  }`}
                >
                  {item.difficulty}
                </span>
              )}

              {item.links.isTheory && (
                <span className="inline-flex items-center gap-1 rounded-md bg-navy-100 px-1.5 py-0.5 text-[10px] font-bold text-navy-800 dark:bg-navy-800 dark:text-cream-200">
                  <BookOpen className="h-2.5 w-2.5" />
                  Theory
                </span>
              )}

              {attemptCount > 0 && (
                <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  {currentStatus === 'completed'
                    ? `Solved in ${attemptCount} ${attemptCount === 1 ? 'try' : 'tries'}`
                    : `${attemptCount} ${attemptCount === 1 ? 'attempt' : 'attempts'} logged`}
                </span>
              )}

              {revisionCount > 0 && (
                <span className="rounded-md bg-coral-100 px-1.5 py-0.5 text-[10px] font-bold text-coral-700 dark:bg-coral-950/60 dark:text-coral-300">
                  Revised {revisionCount}×
                </span>
              )}
            </div>

            <h2 className="font-serif text-lg sm:text-xl font-bold text-navy-900 dark:text-cream-100 break-words">
              {item.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeFocusSession}
            className="rounded-xl p-1.5 text-navy-500 hover:bg-cream-200 dark:text-cream-300 dark:hover:bg-navy-800 transition shrink-0"
            title="Close without saving status"
            aria-label="Close Focus Drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Session Stopwatch + Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-200/80 bg-cream-100/70 px-4 py-2.5 sm:px-5 dark:border-navy-800 dark:bg-navy-950/50">
          {/* Resource Tabs */}
          <div className="flex items-center gap-1.5">
            {item.links.practice && (
              <button
                type="button"
                onClick={() => setActiveTab('practice')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeTab === 'practice'
                    ? 'bg-navy-900 text-cream-100 dark:bg-coral-500 dark:text-navy-950 shadow-xs'
                    : 'bg-white/80 text-navy-700 hover:bg-white dark:bg-navy-800 dark:text-cream-300'
                }`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>Practice</span>
              </button>
            )}

            {item.links.video && (
              <button
                type="button"
                onClick={() => setActiveTab('video')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeTab === 'video'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-white/80 text-navy-700 hover:bg-white dark:bg-navy-800 dark:text-cream-300'
                }`}
              >
                <Youtube className="h-3.5 w-3.5" />
                <span>Video Player</span>
              </button>
            )}

            {item.links.article && (
              <button
                type="button"
                onClick={() => setActiveTab('article')}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  activeTab === 'article'
                    ? 'bg-navy-900 text-cream-100 dark:bg-coral-500 dark:text-navy-950 shadow-xs'
                    : 'bg-white/80 text-navy-700 hover:bg-white dark:bg-navy-800 dark:text-cream-300'
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Article</span>
              </button>
            )}
          </div>

          {/* Attempt Stopwatch */}
          <div className="flex items-center gap-2 rounded-xl border border-cream-300 bg-white px-2.5 py-1 text-xs dark:border-navy-700 dark:bg-navy-900">
            <Clock className="h-3.5 w-3.5 text-coral-500" />
            <span className="font-mono font-bold text-navy-900 dark:text-cream-100">
              {formatElapsed(elapsedSecs)}
            </span>
            {priorSeconds >= 30 && (
              <span
                className="text-[10px] font-semibold text-navy-600 dark:text-cream-300"
                title="Previous attempts + current session total"
              >
                ({Math.max(1, Math.round(priorSeconds / 60))}m prev • Total{' '}
                {Math.max(1, Math.round((priorSeconds + elapsedSecs) / 60))}m)
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleStopwatch}
              className="rounded-lg p-1 text-navy-600 hover:bg-cream-100 dark:text-cream-300 dark:hover:bg-navy-800"
              title={isStopwatchRunning ? 'Pause timer' : 'Resume timer'}
            >
              {isStopwatchRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            </button>
            <button
              type="button"
              onClick={handleResetStopwatch}
              className="rounded-lg p-1 text-navy-500 hover:bg-cream-100 dark:text-cream-400 dark:hover:bg-navy-800"
              title="Reset session timer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Return Check-In Banner */}
          {returnedBanner && currentStatus !== 'completed' && (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-2xl border border-coral-300 bg-coral-50/90 p-3.5 text-xs dark:border-coral-800 dark:bg-coral-950/40 animate-in fade-in duration-150">
              <div>
                <span className="font-bold text-coral-700 dark:text-coral-300">
                  Back from external practice?
                </span>
                <p className="text-navy-700 dark:text-cream-200 mt-0.5">
                  Did you solve it cleanly, or want to save it as <strong>In Progress</strong> to revisit later?
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleMarkCompleted}
                  disabled={isSaving}
                  className="rounded-xl bg-coral-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-coral-600 transition"
                >
                  Solved!
                </button>
                <button
                  type="button"
                  onClick={handleKeepInProgress}
                  disabled={isSaving}
                  className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300 transition"
                >
                  Still Trying
                </button>
              </div>
            </div>
          )}

          {/* Tab 1: Practice Workspace */}
          {activeTab === 'practice' && item.links.practice && (
            <div className="rounded-2xl border border-cream-300/80 bg-cream-100/80 p-4 sm:p-5 space-y-3 dark:border-navy-800 dark:bg-navy-850/70">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-base font-bold text-navy-900 dark:text-cream-100">
                    Solve on {item.links.practiceTitle || 'Coding Platform'}
                  </h3>
                  <p className="text-xs text-navy-600/80 dark:text-cream-300/70 mt-1 leading-relaxed">
                    Coding judges (LeetCode / GFG / Code360) block embedded frames, so use a{' '}
                    <strong>Side-by-Side Window</strong> or <strong>New Tab</strong>. Your heatmap only updates when you mark it <strong>Completed</strong> below.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => launchSidePopup(item.links.practice!)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-cream-100 shadow-soft hover:bg-navy-800 dark:bg-coral-500 dark:text-navy-950 dark:hover:bg-coral-600 transition"
                >
                  <PanelRight className="h-3.5 w-3.5" />
                  <span>Open Side-by-Side Window</span>
                </button>

                <a
                  href={item.links.practice}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-4 py-2 text-xs font-semibold text-navy-800 hover:border-coral-400 dark:border-navy-700 dark:bg-navy-900 dark:text-cream-200 transition"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>

                {item.links.video && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('video')}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300 transition"
                  >
                    <Youtube className="h-3.5 w-3.5" />
                    <span>Need Hint? Watch Video</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Tab 2: Embedded YouTube Video Player */}
          {activeTab === 'video' && item.links.video && (
            <div className="space-y-2.5">
              {embedUrl ? (
                <div className="overflow-hidden rounded-2xl border border-cream-300 bg-black shadow-soft dark:border-navy-800 aspect-video">
                  <iframe
                    src={embedUrl}
                    title={`Video explanation for ${item.title}`}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="rounded-2xl border border-cream-300 bg-cream-100 p-5 text-center dark:border-navy-800 dark:bg-navy-850">
                  <p className="text-xs text-navy-700 dark:text-cream-300 mb-3">
                    This video URL cannot be embedded inline.
                  </p>
                  <a
                    href={item.links.video}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700"
                  >
                    <Youtube className="h-4 w-4" />
                    <span>Watch on YouTube</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] text-navy-600/80 dark:text-cream-300/60 px-1">
                <span>
                  Watching here won't fake your heatmap until you click <strong>Mark Completed</strong>.
                </span>
                <a
                  href={item.links.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-red-600 hover:underline dark:text-red-400 shrink-0"
                >
                  <span>Open on YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          )}

          {/* Tab 3: Article / Editorial */}
          {activeTab === 'article' && item.links.article && (
            <div className="rounded-2xl border border-cream-300/80 bg-cream-100/80 p-4 sm:p-5 space-y-3 dark:border-navy-800 dark:bg-navy-850/70">
              <h3 className="font-serif text-base font-bold text-navy-900 dark:text-cream-100">
                {item.links.articleTitle || 'Editorial & Written Notes'}
              </h3>
              <p className="text-xs text-navy-600/80 dark:text-cream-300/70">
                Read the article alongside your notes, then mark the topic <strong>In Progress</strong> or <strong>Completed</strong> once you truly understand it.
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => launchSidePopup(item.links.article!)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-bold text-cream-100 hover:bg-navy-800 dark:bg-coral-500 dark:text-navy-950 transition"
                >
                  <PanelRight className="h-3.5 w-3.5" />
                  <span>Open Side-by-Side Window</span>
                </button>
                <a
                  href={item.links.article}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cream-300 bg-white px-4 py-2 text-xs font-semibold text-navy-800 hover:border-coral-400 dark:border-navy-700 dark:bg-navy-900 dark:text-cream-200 transition"
                >
                  <span>Open in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-70" />
                </a>
              </div>
            </div>
          )}

          {/* Always-visible Approach Notes & Edge Cases */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-1.5 text-xs font-bold text-navy-800 dark:text-cream-200">
                <StickyNote className="h-3.5 w-3.5 text-coral-500" />
                <span>Approach, Complexity & Edge Cases</span>
              </label>
              <span className="text-[11px] text-navy-500 dark:text-cream-400">
                Saved with your status update
              </span>
            </div>
            <textarea
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write your brute-force vs optimal intuition, time/space complexity, or mistakes to remember when revisiting..."
              className="w-full rounded-2xl border border-cream-300 bg-white p-3 text-xs leading-relaxed text-navy-900 placeholder:text-navy-400 focus:border-coral-500 focus:outline-none focus:ring-1 focus:ring-coral-500 dark:border-navy-700 dark:bg-navy-950 dark:text-cream-100"
            />
          </div>

          {/* Connected Attempt & Session Timeline for this Question */}
          {itemHistoryLogs.length > 0 && (
            <div className="rounded-2xl border border-cream-300/70 bg-cream-100/60 p-3.5 space-y-2 dark:border-navy-800 dark:bg-navy-950/40">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-navy-800 dark:text-cream-200">
                  Attempt & Progress History
                </span>
                {priorSeconds >= 30 && (
                  <span className="font-mono text-[11px] font-bold text-coral-600 dark:text-coral-400">
                    Total logged: {Math.max(1, Math.round(priorSeconds / 60))}m
                  </span>
                )}
              </div>
              <div className="space-y-1.5">
                {itemHistoryLogs.map((log) => (
                  <div
                    key={log.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white/80 px-2.5 py-1.5 text-[11px] border border-cream-200/80 dark:bg-navy-900/70 dark:border-navy-800"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-navy-500 dark:text-cream-400 shrink-0">
                        {log.date} · {log.time}
                      </span>
                      <span className="font-semibold text-navy-800 dark:text-cream-200 truncate">
                        {log.action}
                      </span>
                    </div>
                    {(log.durationMinutes || log.totalMinutes) && (
                      <span className="font-mono text-[10px] font-bold text-coral-600 dark:text-coral-400 shrink-0">
                        {log.durationMinutes ? `${log.durationMinutes}m` : ''}
                        {log.totalMinutes && log.totalMinutes !== log.durationMinutes
                          ? ` (${log.totalMinutes}m total)`
                          : ''}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer: Explicit Honesty-First Completion Controls */}
        <div className="border-t border-cream-200 bg-cream-100/90 p-4 sm:px-5 dark:border-navy-800 dark:bg-navy-950/90">
          {currentStatus === 'completed' ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleKeepInProgress}
                disabled={isSaving}
                className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300 transition"
              >
                Reopen as In Progress
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveNotesOnly}
                  disabled={isSaving}
                  className="rounded-xl border border-cream-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-800 hover:bg-cream-200 dark:border-navy-700 dark:bg-navy-800 dark:text-cream-200 transition"
                >
                  Save Notes & Close
                </button>
                <button
                  type="button"
                  onClick={handleLogRevision}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-coral-500 px-4 py-2 text-xs font-bold text-white shadow-soft hover:bg-coral-600 transition"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  <span>Log Revision</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={closeFocusSession}
                disabled={isSaving}
                className="rounded-xl px-3 py-2 text-xs font-semibold text-navy-600 hover:bg-cream-200 dark:text-cream-300 dark:hover:bg-navy-800 transition"
              >
                Just Looking (Cancel)
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleKeepInProgress}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300 transition"
                  title="Logs attempt effort & protects your Streak/Heatmap without marking the problem solved"
                >
                  <Clock className="h-3.5 w-3.5" />
                  <span>Save In Progress (+Effort)</span>
                </button>

                <button
                  type="button"
                  onClick={handleMarkCompleted}
                  disabled={isSaving}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-coral-500 px-4 py-2 text-xs font-bold text-white shadow-soft hover:bg-coral-600 hover:shadow-glow-coral transition"
                  title="Marks problem completed, logs duration & updates Heatmap + Streak"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Mark Completed</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
