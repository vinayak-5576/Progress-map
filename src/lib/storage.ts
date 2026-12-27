import {
  AppStateData,
  ItemStatus,
  Milestone,
  ProjectItem,
  JobApplication,
  DsaTrack,
  StudySession,
  DailyLogEntry,
  ActivityArea,
  ActivityType,
} from '../types';
import dsaData from '../data/dsa.json';
import { initialDevelopmentMilestones } from '../data/development';
import { initialAiToolsMilestones } from '../data/aiTools';
import { initialCsFundTopics } from '../data/csFundamentals';
import { initialProjects, initialApplications } from '../data/projectsAndApps';
import { getFirebaseDb } from './firebase';
import { doc, onSnapshot, setDoc, getDoc, Unsubscribe } from 'firebase/firestore';
import {
  getLocalDateString,
  getDayName,
  getDayNameFromYMD,
  getFormattedTime,
} from './dateUtils';
import {
  backfillSharedDsaItems,
  syncSharedSiblingsOnUpdate,
} from './dsaOverlapSync';

export interface NewDailyLogInput {
  itemId?: string;
  area: ActivityArea;
  type: ActivityType;
  action: string;
  title: string;
  subtitle?: string;
  link?: string;
  notes?: string;
  durationMinutes?: number;
  totalMinutes?: number;
  attemptNumber?: number;
  isManual?: boolean;
  date?: string; // Optional YYYY-MM-DD override for manual logs
  incrementActivity?: boolean;
}

export interface UpdateDsaItemOptions {
  timeSpentSeconds?: number;
  actionSource?: 'video' | 'practice' | 'article' | 'manual';
}

export interface ProgressRepo {
  getAll(): Promise<AppStateData>;
  updateItem(
    itemId: string,
    status: ItemStatus,
    notes?: string,
    options?: UpdateDsaItemOptions
  ): Promise<void>;
  logDsaRevision(itemId: string, notes?: string, timeSpentSeconds?: number): Promise<void>;
  updateMilestoneConcept(milestoneId: string, conceptId: string, done: boolean): Promise<void>;
  updateMilestoneProof(
    milestoneId: string,
    proof: { done: boolean; repoUrl?: string; liveUrl?: string }
  ): Promise<void>;
  updateCsTopic(topicId: string, completed: boolean, notes?: string): Promise<void>;
  addProject(project: Omit<ProjectItem, 'id'>): Promise<ProjectItem>;
  updateProject(id: string, updates: Partial<ProjectItem>): Promise<void>;
  deleteProject(id: string): Promise<void>;
  addApplication(app: Omit<JobApplication, 'id'>): Promise<JobApplication>;
  updateApplication(id: string, updates: Partial<JobApplication>): Promise<void>;
  deleteApplication(id: string): Promise<void>;
  recordActivity(date?: string, countIncrement?: number): Promise<void>;
  addStudySession(session: Omit<StudySession, 'id' | 'createdAt'>): Promise<StudySession>;
  deleteStudySession(id: string): Promise<void>;
  addDailyLog(entry: NewDailyLogInput): Promise<DailyLogEntry | null>;
  deleteDailyLog(id: string): Promise<void>;
  exportData(): Promise<string>;
  importData(jsonString: string): Promise<boolean>;
  resetAll(): Promise<void>;
  setTheme(theme: 'light' | 'dark'): Promise<void>;
  subscribe(callback: (data: AppStateData) => void): () => void;
  isCloudSyncActive(): boolean;
  reconnectCloud(): void;
}

const STORAGE_KEY = 'placement_prep_tracker_v4_tracked';
const FIRESTORE_COLLECTION = 'placement_tracker';
const FIRESTORE_DOC_ID = 'user_progress';

// Fast lookup map for DSA items so automatic logs carry rich human-readable titles & links
interface DsaItemMeta {
  title: string;
  sectionTitle: string;
  subsectionTitle: string;
  isTheory?: boolean;
  practice?: string;
  video?: string;
  article?: string;
}

const DSA_ITEM_META_MAP: Record<string, DsaItemMeta> = {};
(dsaData as unknown as DsaTrack[]).forEach((track) => {
  track.sections.forEach((sec) => {
    sec.subsections.forEach((sub) => {
      sub.items.forEach((item) => {
        DSA_ITEM_META_MAP[item.id] = {
          title: item.title,
          sectionTitle: sec.title,
          subsectionTitle: sub.title,
          isTheory: item.links?.isTheory,
          practice: item.links?.practice,
          video: item.links?.video,
          article: item.links?.article,
        };
      });
    });
  });
});

function buildDailyLogEntry(input: NewDailyLogInput): DailyLogEntry {
  const now = new Date();
  const todayLocal = getLocalDateString(now);
  const targetDate = input.date || todayLocal;

  let timestampIso = now.toISOString();
  let formattedTime = getFormattedTime(now);
  let dayName = getDayName(now);

  if (targetDate !== todayLocal) {
    const parts = targetDate.split('-').map((n) => parseInt(n, 10));
    if (parts.length === 3 && !parts.some(isNaN)) {
      const customDate = new Date(
        parts[0],
        parts[1] - 1,
        parts[2],
        now.getHours(),
        now.getMinutes(),
        now.getSeconds()
      );
      timestampIso = customDate.toISOString();
      dayName = getDayNameFromYMD(targetDate);
      formattedTime = getFormattedTime(customDate);
    }
  }

  return {
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    ...(input.itemId ? { itemId: input.itemId } : {}),
    timestamp: timestampIso,
    date: targetDate,
    day: dayName,
    time: formattedTime,
    area: input.area,
    type: input.type,
    action: input.action,
    title: input.title,
    ...(input.subtitle ? { subtitle: input.subtitle } : {}),
    ...(input.link ? { link: input.link } : {}),
    ...(input.notes ? { notes: input.notes } : {}),
    ...(input.durationMinutes && input.durationMinutes > 0
      ? { durationMinutes: input.durationMinutes }
      : {}),
    ...(input.totalMinutes && input.totalMinutes > 0
      ? { totalMinutes: input.totalMinutes }
      : {}),
    ...(input.attemptNumber && input.attemptNumber > 0
      ? { attemptNumber: input.attemptNumber }
      : {}),
    ...(input.isManual ? { isManual: true } : {}),
  };
}

/** Extract local YYYY-MM-DD from an ISO or YYYY-MM-DD completion string; null for placeholder strings. */
function extractLocalYMD(dateStr?: string): string | null {
  if (!dateStr || dateStr.toLowerCase().includes('excel')) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return dateStr;
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return null;
  return getLocalDateString(parsed);
}

function decrementActivityForDate(
  activityLogs: Record<string, number>,
  dateStr?: string
): Record<string, number> {
  const day = extractLocalYMD(dateStr);
  if (!day || !activityLogs[day]) return activityLogs;
  return {
    ...activityLogs,
    [day]: Math.max(0, activityLogs[day] - 1),
  };
}

function isDuplicateRecentLog(existingLogs: DailyLogEntry[], input: NewDailyLogInput): boolean {
  if (input.isManual) return false;
  const nowMs = Date.now();
  return existingLogs.slice(0, 8).some((log) => {
    const ageMs = nowMs - new Date(log.timestamp).getTime();
    return (
      ageMs >= 0 &&
      ageMs < 60_000 &&
      log.type === input.type &&
      log.title === input.title &&
      log.action === input.action
    );
  });
}

export function getDefaultInitialState(): AppStateData {
  const milestonesRecord: Record<string, Milestone> = {};
  [...initialDevelopmentMilestones, ...initialAiToolsMilestones].forEach((m) => {
    milestonesRecord[m.id] = m;
  });

  // Preserve initial completed items from the Excel syllabus
  const dsaItemsRecord: Record<
    string,
    { status: ItemStatus; notes?: string; startedAt?: string; completedAt?: string }
  > = {};

  (dsaData as unknown as DsaTrack[]).forEach((track) => {
    track.sections.forEach((sec) => {
      sec.subsections.forEach((sub) => {
        sub.items.forEach((item) => {
          if (item.status === 'completed') {
            dsaItemsRecord[item.id] = {
              status: 'completed',
              completedAt: item.completedAt || 'Excel Progress',
            };
          }
        });
      });
    });
  });

  const synced = backfillSharedDsaItems(dsaItemsRecord);

  return {
    dsaItems: synced.dsaItems,
    milestones: milestonesRecord,
    csFundTopics: initialCsFundTopics,
    projects: initialProjects,
    applications: initialApplications,
    activityLogs: {},
    studySessions: [],
    dailyLogs: [],
    theme: 'light',
  };
}

export class HybridProgressRepo implements ProgressRepo {
  private subscribers: Set<(data: AppStateData) => void> = new Set();
  private cachedState: AppStateData = getDefaultInitialState();
  private isCloudActive = false;
  private firestoreUnsubscribe: Unsubscribe | null = null;

  constructor() {
    this.cachedState = this.readLocalState();
    this.initFirebaseSync();
  }

  isCloudSyncActive(): boolean {
    return this.isCloudActive;
  }

  private readLocalState(): AppStateData {
    if (typeof window === 'undefined' || !window.localStorage) {
      return this.cachedState;
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cachedState));
        return this.cachedState;
      }
      const parsed = JSON.parse(raw);
      const defaults = getDefaultInitialState();
      const mergedDsa = {
        ...defaults.dsaItems,
        ...(parsed.dsaItems || {}),
      };
      const synced = backfillSharedDsaItems(mergedDsa);
      const state: AppStateData = {
        ...defaults,
        ...parsed,
        dsaItems: synced.dsaItems,
        milestones: {
          ...defaults.milestones,
          ...(parsed.milestones || {}),
        },
        studySessions: parsed.studySessions || [],
        dailyLogs: parsed.dailyLogs || [],
      };
      if (synced.changed) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
      return state;
    } catch (e) {
      console.error('Failed reading from LocalStorage:', e);
      return this.cachedState;
    }
  }

  private writeLocalState(state: AppStateData): void {
    this.cachedState = state;
    if (typeof window !== 'undefined' && window.localStorage) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (err) {
        console.error('Failed saving to LocalStorage:', err);
      }
    }
    this.notifySubscribers(state);
  }

  private initFirebaseSync(): void {
    const db = getFirebaseDb();
    if (!db) {
      this.isCloudActive = false;
      return;
    }

    if (this.firestoreUnsubscribe) {
      this.firestoreUnsubscribe();
      this.firestoreUnsubscribe = null;
    }

    try {
      const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);

      // Check if doc exists; if not, upload current local state
      getDoc(docRef)
        .then((snapshot) => {
          if (!snapshot.exists()) {
            this.pushToFirestore(this.cachedState);
          }
        })
        .catch((err) => {
          console.warn('Initial Firestore read error:', err);
        });

      // Listen in real-time
      this.firestoreUnsubscribe = onSnapshot(
        docRef,
        (snapshot) => {
          if (snapshot.exists()) {
            this.isCloudActive = true;
            const remoteData = snapshot.data() as Partial<AppStateData>;
            const currentLocal = this.readLocalState();
            const combinedDsaItems = {
              ...currentLocal.dsaItems,
              ...(remoteData.dsaItems || {}),
            };
            const synced = backfillSharedDsaItems(combinedDsaItems);
            const merged: AppStateData = {
              ...getDefaultInitialState(),
              ...currentLocal,
              ...remoteData,
              dsaItems: synced.dsaItems,
              milestones: {
                ...getDefaultInitialState().milestones,
                ...(currentLocal.milestones || {}),
                ...(remoteData.milestones || {}),
              },
              studySessions: remoteData.studySessions || currentLocal.studySessions || [],
              dailyLogs: remoteData.dailyLogs || currentLocal.dailyLogs || [],
              activityLogs: {
                ...(currentLocal.activityLogs || {}),
                ...(remoteData.activityLogs || {}),
              },
            };
            this.writeLocalState(merged);
            if (synced.changed) {
              this.pushToFirestore(merged);
            }
          } else {
            this.pushToFirestore(this.cachedState);
          }
        },
        (err) => {
          console.warn('Firestore snapshot listener error:', err);
          this.isCloudActive = false;
        }
      );

      this.isCloudActive = true;
    } catch (err) {
      console.error('Error starting Firebase sync:', err);
      this.isCloudActive = false;
    }
  }

  reconnectCloud(): void {
    this.initFirebaseSync();
  }

  private async pushToFirestore(state: AppStateData): Promise<void> {
    const db = getFirebaseDb();
    if (!db) return;

    try {
      const docRef = doc(db, FIRESTORE_COLLECTION, FIRESTORE_DOC_ID);
      // Remove any undefined values by serializing cleanly
      const cleanData = JSON.parse(JSON.stringify(state));
      await setDoc(docRef, cleanData, { merge: true });
      this.isCloudActive = true;
    } catch (err) {
      console.warn('Failed pushing to Firestore:', err);
    }
  }

  private saveState(state: AppStateData): void {
    this.writeLocalState(state);
    if (this.isCloudActive) {
      this.pushToFirestore(state);
    }
  }

  private notifySubscribers(state: AppStateData): void {
    this.subscribers.forEach((cb) => {
      try {
        cb(state);
      } catch (e) {
        console.error('Subscriber callback error:', e);
      }
    });
  }

  async getAll(): Promise<AppStateData> {
    return this.cachedState;
  }

  private withAppendedLog(
    state: AppStateData,
    logInput: NewDailyLogInput | null,
    activityDelta = 0
  ): { dailyLogs: DailyLogEntry[]; activityLogs: Record<string, number> } {
    const currentLogs = state.dailyLogs || [];
    const nextActivity = { ...state.activityLogs };

    if (!logInput) {
      return { dailyLogs: currentLogs, activityLogs: nextActivity };
    }

    if (isDuplicateRecentLog(currentLogs, logInput)) {
      return { dailyLogs: currentLogs, activityLogs: nextActivity };
    }

    const entry = buildDailyLogEntry(logInput);
    const nextLogs = [entry, ...currentLogs];

    if (activityDelta > 0) {
      nextActivity[entry.date] = (nextActivity[entry.date] || 0) + activityDelta;
    }

    return { dailyLogs: nextLogs, activityLogs: nextActivity };
  }

  async addDailyLog(input: NewDailyLogInput): Promise<DailyLogEntry | null> {
    const state = this.cachedState;
    const currentLogs = state.dailyLogs || [];
    if (isDuplicateRecentLog(currentLogs, input)) {
      return null;
    }

    const entry = buildDailyLogEntry(input);
    const nextLogs = [entry, ...currentLogs];
    const nextActivity = { ...state.activityLogs };
    if (input.incrementActivity !== false) {
      nextActivity[entry.date] = (nextActivity[entry.date] || 0) + 1;
    }

    this.saveState({
      ...state,
      dailyLogs: nextLogs,
      activityLogs: nextActivity,
    });
    return entry;
  }

  async deleteDailyLog(id: string): Promise<void> {
    const state = this.cachedState;
    const nextLogs = (state.dailyLogs || []).filter((l) => l.id !== id);
    this.saveState({
      ...state,
      dailyLogs: nextLogs,
    });
  }

  async updateItem(
    itemId: string,
    status: ItemStatus,
    notes?: string,
    options?: UpdateDsaItemOptions
  ): Promise<void> {
    const state = this.cachedState;
    const existing = state.dsaItems[itemId] || { status: 'pending' as ItemStatus };
    const nowDate = new Date();
    const now = nowDate.toISOString();
    const today = getLocalDateString(nowDate);
    const addedSeconds = Math.max(0, Math.round(options?.timeSpentSeconds || 0));
    const totalSeconds = (existing.timeSpentSeconds || 0) + addedSeconds;
    const durationMinutes = addedSeconds >= 30 ? Math.max(1, Math.round(addedSeconds / 60)) : undefined;
    const totalMinutes = totalSeconds >= 30 ? Math.max(1, Math.round(totalSeconds / 60)) : undefined;

    let startedAt = existing.startedAt;
    let completedAt = existing.completedAt;
    let creditedAttemptDate = existing.creditedAttemptDate;
    let creditedCompletionDate = existing.creditedCompletionDate;
    let attemptCount = existing.attemptCount || 0;

    const meta = DSA_ITEM_META_MAP[itemId];
    let logInput: NewDailyLogInput | null = null;
    let activityDelta = 0;
    let studySessionNote: string | null = null;

    if (status === 'in_progress') {
      if (!startedAt) startedAt = now;
      completedAt = undefined;

      // Award +1 Heatmap & Streak credit once per item per day for genuine attempt effort
      if (creditedAttemptDate !== today) {
        creditedAttemptDate = today;
        if (creditedCompletionDate !== today) {
          activityDelta = 1;
        }
      }

      if (existing.status !== 'in_progress' || addedSeconds >= 10) {
        attemptCount = attemptCount + 1;
        logInput = {
          itemId,
          area: 'DSA',
          type: 'dsa_started',
          action:
            existing.status === 'completed'
              ? `Reopened DSA Problem (Attempt #${attemptCount})`
              : `Attempt #${attemptCount} • In Progress`,
          title: meta?.title || itemId,
          subtitle: meta ? `${meta.sectionTitle} • ${meta.subsectionTitle}` : undefined,
          link: meta?.practice || meta?.video || meta?.article,
          notes: notes !== undefined ? notes : existing.notes,
          durationMinutes,
          totalMinutes,
          attemptNumber: attemptCount,
        };
        if (durationMinutes) {
          studySessionNote = `DSA Attempt #${attemptCount}: ${meta?.title || itemId}`;
        }
      }
    } else if (status === 'completed') {
      if (!startedAt) startedAt = now;
      completedAt = existing.status === 'completed' && existing.completedAt ? existing.completedAt : now;

      if (existing.status !== 'completed') {
        // Avoid double-counting if the same item already earned an attempt credit today
        if (creditedCompletionDate !== today && creditedAttemptDate !== today) {
          activityDelta = 1;
        }
        creditedCompletionDate = today;

        if (addedSeconds >= 10 || attemptCount > 0) {
          attemptCount = attemptCount + 1;
        }

        const isVideoFocus = options?.actionSource === 'video' || meta?.isTheory;
        const attemptSuffix = attemptCount > 1 ? ` (Attempt #${attemptCount})` : '';
        logInput = {
          itemId,
          area: 'DSA',
          type: isVideoFocus ? 'video_watched' : 'dsa_solved',
          action: `${isVideoFocus ? 'Completed DSA Topic' : 'Solved DSA Problem'}${attemptSuffix}`,
          title: meta?.title || itemId,
          subtitle: meta ? `${meta.sectionTitle} • ${meta.subsectionTitle}` : undefined,
          link: meta?.practice || meta?.video || meta?.article,
          notes: notes !== undefined ? notes : existing.notes,
          durationMinutes,
          totalMinutes,
          ...(attemptCount > 0 ? { attemptNumber: attemptCount } : {}),
        };
        if (durationMinutes) {
          const totalTag = totalMinutes && totalMinutes > durationMinutes ? `, Total: ${totalMinutes}m` : '';
          studySessionNote = `Solved DSA: ${meta?.title || itemId}${attemptSuffix}${totalTag}`;
        }
      }
    } else if (status === 'pending') {
      startedAt = undefined;
      completedAt = undefined;
    }

    if (!logInput && notes !== undefined && notes.trim() && notes !== existing.notes) {
      logInput = {
        itemId,
        area: 'DSA',
        type: 'other',
        action: 'Updated DSA Note',
        title: meta?.title || itemId,
        subtitle: meta ? `${meta.sectionTitle} • ${meta.subsectionTitle}` : undefined,
        notes: notes.trim(),
      };
    }

    let { dailyLogs, activityLogs } = this.withAppendedLog(state, logInput, activityDelta);

    // Connect Focus Drawer time spent (>= 1 min) directly into Study Hours Breakdown & Recent Study Sessions
    let nextStudySessions = state.studySessions || [];
    if (studySessionNote && durationMinutes && addedSeconds >= 60) {
      const linkedSession: StudySession = {
        id: `study-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
        date: today,
        minutes: durationMinutes,
        category: 'DSA',
        note: studySessionNote,
        createdAt: now,
      };
      nextStudySessions = [linkedSession, ...nextStudySessions];
    }

    // Revert heatmap credit cleanly if user unchecked a completed or attempted item
    if (existing.status === 'completed' && status === 'in_progress') {
      if (creditedAttemptDate !== today) {
        const compDay = creditedCompletionDate || extractLocalYMD(existing.completedAt);
        if (compDay) {
          activityLogs = decrementActivityForDate(activityLogs, compDay);
        }
      }
      creditedCompletionDate = undefined;
    } else if (status === 'pending') {
      if (existing.status === 'completed') {
        const compDay = creditedCompletionDate || extractLocalYMD(existing.completedAt);
        if (compDay) {
          activityLogs = decrementActivityForDate(activityLogs, compDay);
        }
      } else if (existing.status === 'in_progress' && creditedAttemptDate) {
        activityLogs = decrementActivityForDate(activityLogs, creditedAttemptDate);
      }
      creditedAttemptDate = undefined;
      creditedCompletionDate = undefined;
    } else if (activityDelta > 0 && !logInput) {
      activityLogs[today] = (activityLogs[today] || 0) + activityDelta;
    }

    const updated = {
      ...existing,
      status,
      notes: notes !== undefined ? notes : existing.notes,
      startedAt,
      completedAt,
      ...(totalSeconds > 0 ? { timeSpentSeconds: totalSeconds } : {}),
      ...(attemptCount > 0 ? { attemptCount } : {}),
      ...(creditedAttemptDate ? { creditedAttemptDate } : {}),
      ...(creditedCompletionDate ? { creditedCompletionDate } : {}),
    };

    if (status !== 'completed') {
      delete updated.completedAt;
      delete updated.creditedCompletionDate;
    }
    if (status === 'pending') {
      delete updated.startedAt;
      delete updated.creditedAttemptDate;
    }

    const rawNextDsaItems = {
      ...state.dsaItems,
      [itemId]: updated,
    };
    const nextDsaItems = syncSharedSiblingsOnUpdate(rawNextDsaItems, itemId, status, now);

    this.saveState({
      ...state,
      dsaItems: nextDsaItems,
      activityLogs,
      dailyLogs,
      studySessions: nextStudySessions,
    });
  }

  async logDsaRevision(itemId: string, notes?: string, timeSpentSeconds = 0): Promise<void> {
    const state = this.cachedState;
    const existing = state.dsaItems[itemId] || { status: 'completed' as ItemStatus };
    const nowDate = new Date();
    const now = nowDate.toISOString();
    const today = getLocalDateString(nowDate);
    const addedSeconds = Math.max(0, Math.round(timeSpentSeconds));
    const totalSeconds = (existing.timeSpentSeconds || 0) + addedSeconds;
    const durationMinutes = addedSeconds >= 30 ? Math.max(1, Math.round(addedSeconds / 60)) : undefined;
    const totalMinutes = totalSeconds >= 30 ? Math.max(1, Math.round(totalSeconds / 60)) : undefined;
    const meta = DSA_ITEM_META_MAP[itemId];

    const updated = {
      ...existing,
      notes: notes !== undefined ? notes : existing.notes,
      lastReviewedAt: now,
      revisionCount: (existing.revisionCount || 0) + 1,
      timeSpentSeconds: totalSeconds,
    };

    const { dailyLogs, activityLogs } = this.withAppendedLog(
      state,
      {
        itemId,
        area: 'DSA',
        type: 'dsa_revision',
        action: `Revised DSA Problem (Rev #${updated.revisionCount})`,
        title: meta?.title || itemId,
        subtitle: meta ? `${meta.sectionTitle} • ${meta.subsectionTitle}` : undefined,
        link: meta?.practice || meta?.video || meta?.article,
        notes: updated.notes,
        durationMinutes,
        totalMinutes,
      },
      1
    );

    let nextStudySessions = state.studySessions || [];
    if (durationMinutes && addedSeconds >= 60) {
      const totalTag = totalMinutes && totalMinutes > durationMinutes ? ` (Total: ${totalMinutes}m)` : '';
      nextStudySessions = [
        {
          id: `study-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
          date: today,
          minutes: durationMinutes,
          category: 'DSA',
          note: `Revised DSA: ${meta?.title || itemId}${totalTag}`,
          createdAt: now,
        },
        ...nextStudySessions,
      ];
    }

    this.saveState({
      ...state,
      dsaItems: {
        ...state.dsaItems,
        [itemId]: updated,
      },
      dailyLogs,
      activityLogs,
      studySessions: nextStudySessions,
    });
  }

  async updateMilestoneConcept(milestoneId: string, conceptId: string, done: boolean): Promise<void> {
    const state = this.cachedState;
    const milestone = state.milestones[milestoneId];
    if (!milestone) return;

    const nowIso = new Date().toISOString();
    const targetConcept = milestone.concepts.find((c) => c.id === conceptId);
    const nextConcepts = milestone.concepts.map((c) =>
      c.id === conceptId ? { ...c, done, completedAt: done ? nowIso : undefined } : c
    );

    const area: ActivityArea = milestone.areaId === 'development' ? 'Development' : 'AI & Tools';
    const newlyDone = Boolean(done && targetConcept && !targetConcept.done);
    const logInput: NewDailyLogInput | null = newlyDone
      ? {
          area,
          type: 'concept_completed',
          action: `Completed ${area} Topic`,
          title: targetConcept!.label,
          subtitle: `Milestone ${milestone.order}: ${milestone.title}`,
        }
      : null;

    let { dailyLogs, activityLogs } = this.withAppendedLog(state, logInput, newlyDone ? 1 : 0);
    if (!done && targetConcept?.done) {
      activityLogs = decrementActivityForDate(activityLogs, targetConcept.completedAt);
    }

    this.saveState({
      ...state,
      milestones: {
        ...state.milestones,
        [milestoneId]: {
          ...milestone,
          concepts: nextConcepts,
        },
      },
      activityLogs,
      dailyLogs,
    });
  }

  async updateMilestoneProof(
    milestoneId: string,
    proofUpdate: { done: boolean; repoUrl?: string; liveUrl?: string }
  ): Promise<void> {
    const state = this.cachedState;
    const milestone = state.milestones[milestoneId];
    if (!milestone) return;

    const nowIso = new Date().toISOString();
    const newlyDone = proofUpdate.done && !milestone.proof.done;
    const area: ActivityArea = milestone.areaId === 'development' ? 'Development' : 'AI & Tools';
    const logInput: NewDailyLogInput | null = newlyDone
      ? {
          area,
          type: 'proof_completed',
          action: `Verified ${area} Proof`,
          title: `M${milestone.order}: ${milestone.title}`,
          subtitle: milestone.proof.description,
          link: proofUpdate.liveUrl || proofUpdate.repoUrl || milestone.proof.liveUrl || milestone.proof.repoUrl,
        }
      : null;

    const { dailyLogs, activityLogs } = this.withAppendedLog(state, logInput, newlyDone ? 2 : 0);

    this.saveState({
      ...state,
      milestones: {
        ...state.milestones,
        [milestoneId]: {
          ...milestone,
          proof: {
            ...milestone.proof,
            ...proofUpdate,
            completedAt: proofUpdate.done ? milestone.proof.completedAt || nowIso : undefined,
          },
        },
      },
      activityLogs,
      dailyLogs,
    });
  }

  async updateCsTopic(topicId: string, completed: boolean, notes?: string): Promise<void> {
    const state = this.cachedState;
    const today = getLocalDateString();
    const targetTopic = state.csFundTopics.find((t) => t.id === topicId);
    const nextTopics = state.csFundTopics.map((t) => {
      if (t.id === topicId) {
        return {
          ...t,
          completed,
          notes: notes !== undefined ? notes : t.notes,
          completedAt: completed ? t.completedAt || today : undefined,
        };
      }
      return t;
    });

    const newlyDone = completed && targetTopic && !targetTopic.completed;
    const logInput: NewDailyLogInput | null = newlyDone
      ? {
          area: 'CS Fundamentals',
          type: 'cs_topic_completed',
          action: 'Completed CS Fundamentals Topic',
          title: targetTopic.title,
          subtitle: targetTopic.category,
          notes: notes !== undefined ? notes : targetTopic.notes,
        }
      : null;

    let { dailyLogs, activityLogs } = this.withAppendedLog(state, logInput, newlyDone ? 1 : 0);
    if (!completed && targetTopic?.completed) {
      activityLogs = decrementActivityForDate(activityLogs, targetTopic.completedAt);
    }

    this.saveState({
      ...state,
      csFundTopics: nextTopics,
      activityLogs,
      dailyLogs,
    });
  }

  async addProject(project: Omit<ProjectItem, 'id'>): Promise<ProjectItem> {
    const state = this.cachedState;
    const newProject: ProjectItem = {
      ...project,
      id: `proj-${Date.now()}`,
    };
    const { dailyLogs, activityLogs } = this.withAppendedLog(
      state,
      {
        area: 'Projects',
        type: 'project_updated',
        action: 'Added Flagship Project',
        title: newProject.name,
        subtitle: newProject.stack.join(', '),
        link: newProject.link || newProject.repoUrl,
      },
      1
    );
    this.saveState({
      ...state,
      projects: [newProject, ...state.projects],
      activityLogs,
      dailyLogs,
    });
    return newProject;
  }

  async updateProject(id: string, updates: Partial<ProjectItem>): Promise<void> {
    const state = this.cachedState;
    const existing = state.projects.find((p) => p.id === id);
    const newlyShipped = updates.status === 'Completed' && existing?.status !== 'Completed';
    const { dailyLogs, activityLogs } = this.withAppendedLog(
      state,
      newlyShipped && existing
        ? {
            area: 'Projects',
            type: 'project_updated',
            action: 'Shipped Project',
            title: updates.name || existing.name,
            subtitle: (updates.stack || existing.stack).join(', '),
            link: updates.link || updates.repoUrl || existing.link || existing.repoUrl,
          }
        : null,
      newlyShipped ? 2 : 0
    );
    this.saveState({
      ...state,
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
      activityLogs,
      dailyLogs,
    });
  }

  async deleteProject(id: string): Promise<void> {
    const state = this.cachedState;
    this.saveState({
      ...state,
      projects: state.projects.filter((p) => p.id !== id),
    });
  }

  async addApplication(app: Omit<JobApplication, 'id'>): Promise<JobApplication> {
    const state = this.cachedState;
    const newApp: JobApplication = {
      ...app,
      id: `app-${Date.now()}`,
    };
    const { dailyLogs, activityLogs } = this.withAppendedLog(
      state,
      {
        area: 'Internships',
        type: 'other',
        action: `Logged Application (${newApp.status})`,
        title: `${newApp.company} — ${newApp.role}`,
        subtitle: newApp.location || undefined,
        notes: newApp.notes,
      },
      1
    );
    this.saveState({
      ...state,
      applications: [newApp, ...state.applications],
      activityLogs,
      dailyLogs,
    });
    return newApp;
  }

  async updateApplication(id: string, updates: Partial<JobApplication>): Promise<void> {
    const state = this.cachedState;
    const existing = state.applications.find((a) => a.id === id);
    const statusChanged = updates.status && existing && updates.status !== existing.status;
    const { dailyLogs, activityLogs } = this.withAppendedLog(
      state,
      statusChanged
        ? {
            area: 'Internships',
            type: 'other',
            action: `Application Status → ${updates.status}`,
            title: `${existing.company} — ${existing.role}`,
          }
        : null,
      0
    );
    this.saveState({
      ...state,
      applications: state.applications.map((a) => (a.id === id ? { ...a, ...updates } : a)),
      activityLogs,
      dailyLogs,
    });
  }

  async deleteApplication(id: string): Promise<void> {
    const state = this.cachedState;
    this.saveState({
      ...state,
      applications: state.applications.filter((a) => a.id !== id),
    });
  }

  async recordActivity(date?: string, countIncrement = 1): Promise<void> {
    const state = this.cachedState;
    const day = date || getLocalDateString();
    const current = state.activityLogs[day] || 0;
    this.saveState({
      ...state,
      activityLogs: {
        ...state.activityLogs,
        [day]: current + countIncrement,
      },
    });
  }

  async addStudySession(session: Omit<StudySession, 'id' | 'createdAt'>): Promise<StudySession> {
    const state = this.cachedState;
    const newSession: StudySession = {
      ...session,
      id: `study-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    const currentSessions = state.studySessions || [];
    const nextSessions = [newSession, ...currentSessions];

    const { dailyLogs, activityLogs } = this.withAppendedLog(
      state,
      {
        area: 'Study Timer',
        type: 'study_session',
        action: `Studied ${session.category} (${session.minutes}m)`,
        title: session.note || `${session.category} Focus Session`,
        subtitle: `${session.minutes} minutes logged`,
        date: session.date,
      },
      1
    );

    this.saveState({
      ...state,
      studySessions: nextSessions,
      activityLogs,
      dailyLogs,
    });
    return newSession;
  }

  async deleteStudySession(id: string): Promise<void> {
    const state = this.cachedState;
    const currentSessions = state.studySessions || [];
    const nextSessions = currentSessions.filter((s) => s.id !== id);
    this.saveState({
      ...state,
      studySessions: nextSessions,
    });
  }

  async exportData(): Promise<string> {
    return JSON.stringify(this.cachedState, null, 2);
  }

  async importData(jsonString: string): Promise<boolean> {
    try {
      const parsed = JSON.parse(jsonString);
      if (typeof parsed !== 'object' || !parsed) return false;
      const defaults = getDefaultInitialState();
      const mergedDsa = {
        ...defaults.dsaItems,
        ...(parsed.dsaItems || {}),
      };
      const synced = backfillSharedDsaItems(mergedDsa);
      const nextState = {
        ...defaults,
        ...parsed,
        dsaItems: synced.dsaItems,
        studySessions: parsed.studySessions || [],
        dailyLogs: parsed.dailyLogs || [],
      };
      this.saveState(nextState);
      return true;
    } catch {
      return false;
    }
  }

  async resetAll(): Promise<void> {
    const fresh = getDefaultInitialState();
    this.saveState(fresh);
  }

  async setTheme(theme: 'light' | 'dark'): Promise<void> {
    const state = this.cachedState;
    this.saveState({
      ...state,
      theme,
    });
  }

  subscribe(callback: (data: AppStateData) => void): () => void {
    this.subscribers.add(callback);
    callback(this.cachedState);
    return () => {
      this.subscribers.delete(callback);
    };
  }
}

// Singleton repository instance
export const progressRepo: ProgressRepo = new HybridProgressRepo();
