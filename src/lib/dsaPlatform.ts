import { ItemLinks } from '../types';

export type DsaPlatformBucket = 'leetcode' | 'gfg' | 'other_platform' | 'theory';

export interface PracticePlatformStyle {
  name: string;
  bucket: DsaPlatformBucket;
  color: string;
}

/**
 * Classifies a DSA item into a platform badge style and summary bucket
 * based on its practice URL and practice title.
 */
export function getDsaPracticePlatform(links?: ItemLinks): PracticePlatformStyle {
  const combined = `${links?.practice || ''} ${links?.practiceTitle || ''}`.toLowerCase();

  if (combined.includes('leetcode')) {
    return {
      name: 'LeetCode',
      bucket: 'leetcode',
      color:
        'bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 border-amber-300 dark:border-amber-700/50',
    };
  }

  if (combined.includes('geeksforgeeks') || combined.includes('gfg')) {
    return {
      name: 'GFG',
      bucket: 'gfg',
      color:
        'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 border-emerald-300 dark:border-emerald-700/50',
    };
  }

  if (combined.includes('naukri') || combined.includes('code360') || combined.includes('codingninjas')) {
    return {
      name: 'Code360',
      bucket: 'other_platform',
      color:
        'bg-orange-500/10 text-orange-700 dark:text-orange-400 hover:bg-orange-500/20 border-orange-300 dark:border-orange-700/50',
    };
  }

  if (combined.includes('interviewbit')) {
    return {
      name: 'InterviewBit',
      bucket: 'other_platform',
      color:
        'bg-navy-800/10 text-navy-800 dark:text-cream-200 hover:bg-navy-800/20 border-navy-300 dark:border-navy-700',
    };
  }

  if (links?.practice) {
    return {
      name: 'Practice',
      bucket: 'other_platform',
      color:
        'bg-navy-800/10 text-navy-800 dark:text-cream-200 hover:bg-navy-800/20 border-navy-300 dark:border-navy-700',
    };
  }

  return {
    name: 'Theory',
    bucket: 'theory',
    color:
      'bg-navy-800/10 text-navy-800 dark:text-cream-200 hover:bg-navy-800/20 border-navy-300 dark:border-navy-700',
  };
}
