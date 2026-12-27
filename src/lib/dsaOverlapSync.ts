import { comparisonEntries, ComparisonEntry } from '../data/dsaComparison';
import { AppStateData, ItemStatus } from '../types';

type DsaItemsMap = AppStateData['dsaItems'];

const sharedEntries: ComparisonEntry[] = comparisonEntries.filter(
  (e) => e.match === 'Shared' && e.advItemId && e.mainItemIds && e.mainItemIds.length > 0
);

const sharedByAdvId: Record<string, ComparisonEntry> = {};
const sharedByMainId: Record<string, ComparisonEntry[]> = {};

for (const entry of sharedEntries) {
  if (entry.advItemId) {
    sharedByAdvId[entry.advItemId] = entry;
  }
  for (const mainId of entry.mainItemIds || []) {
    if (!sharedByMainId[mainId]) sharedByMainId[mainId] = [];
    sharedByMainId[mainId].push(entry);
  }
}

/**
 * Retroactively marks any uncompleted Shared counterparts across Main DSA and
 * Advance DSA whenever the identical ("Shared") problem/lesson is already completed.
 * Preserves existing timestamps and does NOT fabricate heatmap credits or daily logs.
 */
export function backfillSharedDsaItems(dsaItems: DsaItemsMap): {
  dsaItems: DsaItemsMap;
  changed: boolean;
} {
  let next: DsaItemsMap | null = null;

  const getMap = () => {
    if (!next) next = { ...dsaItems };
    return next;
  };

  for (const entry of sharedEntries) {
    const advId = entry.advItemId!;
    const mainIds = entry.mainItemIds!;
    const currentMap = next || dsaItems;

    const allMainDone = mainIds.every((id) => currentMap[id]?.status === 'completed');
    const advRecord = currentMap[advId];
    const advDone = advRecord?.status === 'completed';

    if (allMainDone && !advDone) {
      const completedDates = mainIds
        .map((id) => currentMap[id]?.completedAt)
        .filter((d): d is string => Boolean(d));
      const inheritedCompletedAt = completedDates[completedDates.length - 1] || 'Synced from Main DSA';
      const inheritedStartedAt = mainIds.map((id) => currentMap[id]?.startedAt).find(Boolean);

      getMap()[advId] = {
        ...(advRecord || { status: 'pending' as ItemStatus }),
        status: 'completed',
        completedAt: advRecord?.completedAt || inheritedCompletedAt,
        ...(advRecord?.startedAt || inheritedStartedAt
          ? { startedAt: advRecord?.startedAt || inheritedStartedAt }
          : {}),
      };
    } else if (advDone && !allMainDone) {
      const inheritedCompletedAt = advRecord?.completedAt || 'Synced from Advance DSA';
      for (const mainId of mainIds) {
        const mainRec = currentMap[mainId];
        if (mainRec?.status !== 'completed') {
          getMap()[mainId] = {
            ...(mainRec || { status: 'pending' as ItemStatus }),
            status: 'completed',
            completedAt: mainRec?.completedAt || inheritedCompletedAt,
            ...(mainRec?.startedAt || advRecord?.startedAt
              ? { startedAt: mainRec?.startedAt || advRecord?.startedAt }
              : {}),
          };
        }
      }
    }
  }

  return {
    dsaItems: next || dsaItems,
    changed: next !== null,
  };
}

/**
 * Live-syncs identical ("Shared") counterparts between Main DSA and Advance DSA
 * when the user changes an item's status. Only syncs status/timestamps so the
 * heatmap and daily activity logs still count 1 genuine solve as +1 credit.
 */
export function syncSharedSiblingsOnUpdate(
  dsaItems: DsaItemsMap,
  updatedItemId: string,
  newStatus: ItemStatus,
  nowIso: string
): DsaItemsMap {
  const mainRelated = sharedByMainId[updatedItemId];
  const advRelated = sharedByAdvId[updatedItemId];

  if (!mainRelated && !advRelated) {
    return dsaItems;
  }

  const next: DsaItemsMap = { ...dsaItems };

  // Main -> Advance sync
  if (mainRelated) {
    for (const entry of mainRelated) {
      const advId = entry.advItemId!;
      const mainIds = entry.mainItemIds!;
      const existingAdv = next[advId] || { status: 'pending' as ItemStatus };

      if (newStatus === 'completed') {
        const allMainDone = mainIds.every((id) => next[id]?.status === 'completed');
        if (allMainDone && existingAdv.status !== 'completed') {
          next[advId] = {
            ...existingAdv,
            status: 'completed',
            startedAt: existingAdv.startedAt || nowIso,
            completedAt: existingAdv.completedAt || nowIso,
          };
        }
      } else if (newStatus === 'in_progress') {
        if (existingAdv.status === 'pending' || existingAdv.status === 'completed') {
          const updatedAdv = {
            ...existingAdv,
            status: 'in_progress' as ItemStatus,
            startedAt: existingAdv.startedAt || nowIso,
          };
          delete updatedAdv.completedAt;
          next[advId] = updatedAdv;
        }
      } else if (newStatus === 'pending') {
        if (existingAdv.status !== 'pending') {
          const updatedAdv = { ...existingAdv, status: 'pending' as ItemStatus };
          delete updatedAdv.startedAt;
          delete updatedAdv.completedAt;
          next[advId] = updatedAdv;
        }
      }
    }
  }

  // Advance -> Main sync
  if (advRelated) {
    for (const mainId of advRelated.mainItemIds || []) {
      const existingMain = next[mainId] || { status: 'pending' as ItemStatus };

      if (newStatus === 'completed') {
        if (existingMain.status !== 'completed') {
          next[mainId] = {
            ...existingMain,
            status: 'completed',
            startedAt: existingMain.startedAt || nowIso,
            completedAt: existingMain.completedAt || nowIso,
          };
        }
      } else if (newStatus === 'in_progress') {
        if (existingMain.status === 'pending' || existingMain.status === 'completed') {
          const updatedMain = {
            ...existingMain,
            status: 'in_progress' as ItemStatus,
            startedAt: existingMain.startedAt || nowIso,
          };
          delete updatedMain.completedAt;
          next[mainId] = updatedMain;
        }
      } else if (newStatus === 'pending') {
        const siblingAdvs = sharedByMainId[mainId] || [];
        const anotherStillDone = siblingAdvs.some(
          (e) => e.advItemId && e.advItemId !== updatedItemId && next[e.advItemId]?.status === 'completed'
        );
        if (!anotherStillDone && existingMain.status !== 'pending') {
          const updatedMain = { ...existingMain, status: 'pending' as ItemStatus };
          delete updatedMain.startedAt;
          delete updatedMain.completedAt;
          next[mainId] = updatedMain;
        }
      }
    }
  }

  return next;
}
