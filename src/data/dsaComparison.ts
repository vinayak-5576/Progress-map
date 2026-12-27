export type ComparisonMatch = 'Shared' | 'Variant' | 'Extra' | 'Main only';
export type ComparisonAction = 'Main' | 'Pick' | 'Later' | 'Repeat';

export interface ComparisonTopicRow {
  topic: string;
  main: number;
  adv: number;
  shared: number;
  variant: number;
  extra: number;
  whatChanges: string;
}

export interface ComparisonEntry {
  id: string;
  topic: string;
  mainRow?: string;
  advRow?: string;
  match: ComparisonMatch;
  action: ComparisonAction;
  pickNumber?: number;
  title: string;
  notes?: string;
  mainItemIds?: string[];
  advItemId?: string;
}

export interface ComparisonPriorityPick {
  pickNumber: number;
  title: string;
  concept: string;
  topic: string;
  advRow: string;
  notes: string;
  advItemId: string;
}

export interface ComparisonGapSection {
  title: string;
  severity: 'high' | 'medium' | 'covered';
  summary: string;
  bullets: string[];
  verdict?: string;
}

export interface ComparisonScheduleItem {
  period: string;
  focus: string;
}

export const comparisonOverview = {
  recommendation: 'Stick with the Main DSA course for now — ~63% of Advanced overlaps with Main.',
  mainTotal: 267,
  advTotal: 413,
  majorSections: 17,
  additionalWorkloadPct: '54.7%',
  overlapBreakdown: [
    { label: 'Already covered in Main', match: 'Shared' as const, count: 253, pct: '61.3%' },
    { label: 'Similar problems with variations', match: 'Variant' as const, count: 8, pct: '1.9%' },
    { label: 'Additional entries', match: 'Extra' as const, count: 152, pct: '36.8%' },
  ],
  mainOnlyCount: 12,
  summaryNote:
    'Approximately 63% of Advanced overlaps with Main, including variations. Counts include theory and repeated exercises, plus 12 separately listed Main lessons without a direct Advanced equivalent.',
};

export const comparisonTopics: ComparisonTopicRow[] = [
  {
    "topic": "Basics",
    "main": 25,
    "adv": 20,
    "shared": 19,
    "variant": 1,
    "extra": 0,
    "whatChanges": "Main adds Python costs, time limits and three recursion lessons."
  },
  {
    "topic": "Sorting",
    "main": 7,
    "adv": 7,
    "shared": 7,
    "variant": 0,
    "extra": 0,
    "whatChanges": "Same seven lessons, including both recursive versions."
  },
  {
    "topic": "Arrays",
    "main": 22,
    "adv": 34,
    "shared": 21,
    "variant": 0,
    "extra": 13,
    "whatChanges": "Prefix sums, XOR, intervals, inversions and reverse pairs."
  },
  {
    "topic": "Binary search",
    "main": 10,
    "adv": 30,
    "shared": 10,
    "variant": 0,
    "extra": 20,
    "whatChanges": "Searching over possible answers, partitioning and 2D matrices."
  },
  {
    "topic": "Strings",
    "main": 10,
    "adv": 24,
    "shared": 11,
    "variant": 0,
    "extra": 13,
    "whatChanges": "Substring counts, palindromes, KMP, Z-function and Rabin–Karp."
  },
  {
    "topic": "Linked lists",
    "main": 20,
    "adv": 32,
    "shared": 20,
    "variant": 1,
    "extra": 11,
    "whatChanges": "Intersection, palindrome, sorting, group reversal and cloning."
  },
  {
    "topic": "Bit operations",
    "main": 11,
    "adv": 13,
    "shared": 11,
    "variant": 0,
    "extra": 2,
    "whatChanges": "Range XOR and finding two values with odd frequencies."
  },
  {
    "topic": "Recursion",
    "main": 14,
    "adv": 15,
    "shared": 14,
    "variant": 0,
    "extra": 1,
    "whatChanges": "Subsets II adds duplicate handling."
  },
  {
    "topic": "Stacks & queues",
    "main": 18,
    "adv": 29,
    "shared": 17,
    "variant": 0,
    "extra": 12,
    "whatChanges": "Monotonic stacks, window maximum, LRU and LFU caches."
  },
  {
    "topic": "Sliding window",
    "main": 4,
    "adv": 9,
    "shared": 4,
    "variant": 0,
    "extra": 5,
    "whatChanges": "Counting subarrays and handling exactly K distinct values."
  },
  {
    "topic": "Greedy",
    "main": 8,
    "adv": 16,
    "shared": 8,
    "variant": 0,
    "extra": 8,
    "whatChanges": "Interval decisions, scheduling, candy allocation and page replacement."
  },
  {
    "topic": "Binary trees",
    "main": 14,
    "adv": 38,
    "shared": 16,
    "variant": 5,
    "extra": 17,
    "whatChanges": "Iterative walks, views, LCA, reconstruction and serialization."
  },
  {
    "topic": "BST",
    "main": 12,
    "adv": 15,
    "shared": 11,
    "variant": 0,
    "extra": 4,
    "whatChanges": "Merge, pair search, recovery and largest valid BST subtree."
  },
  {
    "topic": "Heaps",
    "main": 13,
    "adv": 15,
    "shared": 9,
    "variant": 0,
    "extra": 6,
    "whatChanges": "Streams, top K and two heaps. Main separates heap construction steps."
  },
  {
    "topic": "Graphs",
    "main": 47,
    "adv": 53,
    "shared": 43,
    "variant": 1,
    "extra": 9,
    "whatChanges": "More union–find applications, bridges and strongly connected components."
  },
  {
    "topic": "Dynamic prog.",
    "main": 28,
    "adv": 56,
    "shared": 28,
    "variant": 0,
    "extra": 28,
    "whatChanges": "Coin change, edit distance, LIS, partition DP and grid rectangles."
  },
  {
    "topic": "Tries",
    "main": 4,
    "adv": 7,
    "shared": 4,
    "variant": 0,
    "extra": 3,
    "whatChanges": "Bitwise tries for maximum XOR queries."
  }
];

export const comparisonGaps: ComparisonGapSection[] = [
  {
    title: 'Binary Search',
    severity: 'high',
    summary: 'Main primarily covers conventional binary search. Advanced additionally includes:',
    bullets: [
      'Binary search on answers',
      'Koko Eating Bananas',
      'Aggressive Cows',
      'Book Allocation',
      'Median of Two Sorted Arrays',
      'Binary search on 2D matrices',
    ],
    verdict: 'One section to definitely supplement eventually.',
  },
  {
    title: 'Dynamic Programming',
    severity: 'high',
    summary: 'Advanced adds considerable depth (+28 entries) through:',
    bullets: [
      'Coin Change & Edit Distance',
      'Longest Increasing Subsequence (LIS)',
      'Matrix Chain Multiplication & Partition DP',
      'Wildcard Matching',
      'Additional subsequence & grid square problems',
    ],
  },
  {
    title: 'Binary Trees',
    severity: 'high',
    summary: 'Additional coverage (+17 extra, 5 variants) includes:',
    bullets: [
      'Lowest Common Ancestor (LCA)',
      'Vertical and boundary traversal',
      'Tree construction & serialization/deserialization',
      'Tree diameter-related applications & iterative traversals',
      'Burning Tree',
    ],
  },
  {
    title: 'Stacks, queues & sliding window',
    severity: 'medium',
    summary: 'Advanced introduces several valuable applications (+17 entries combined):',
    bullets: [
      'LRU and LFU Cache',
      'Sliding Window Maximum',
      'Trapping Rain Water',
      'Largest Rectangle in Histogram',
      'Subarray counting techniques (at most K / exactly K)',
    ],
  },
  {
    title: 'Graphs',
    severity: 'covered',
    summary: 'Interestingly, your Main course already has 47 graph entries.',
    bullets: [
      'BFS, DFS, topological sorting & Kahn’s Algorithm',
      'Shortest paths, Dijkstra, Bellman-Ford & Floyd-Warshall',
      'MST (Prim’s, Kruskal’s) and Disjoint Set (Union-Find)',
    ],
    verdict: 'You already have substantial graph coverage in Main.',
  },
];

export const comparisonPriorityPicks: ComparisonPriorityPick[] = [
  {
    "pickNumber": 1,
    "title": "Sort 0s, 1s and 2s",
    "concept": "Three pointers",
    "advRow": "61",
    "topic": "Arrays",
    "notes": "Partition in one pass with three pointers.",
    "advItemId": "track-advance-item-42"
  },
  {
    "pickNumber": 2,
    "title": "Largest Subarray with Zero Sum",
    "concept": "Prefix sum and hashing",
    "advRow": "78",
    "topic": "Arrays",
    "notes": "Track the first index of each prefix sum.",
    "advItemId": "track-advance-item-56"
  },
  {
    "pickNumber": 3,
    "title": "Merge Intervals",
    "concept": "Interval processing",
    "advRow": "80",
    "topic": "Arrays",
    "notes": "Sort intervals and maintain a merged result. See also 359.",
    "advItemId": "track-advance-item-58"
  },
  {
    "pickNumber": 4,
    "title": "Koko Eating Bananas",
    "concept": "Binary search on answers",
    "advRow": "108",
    "topic": "Binary search",
    "notes": "Binary search for the smallest feasible answer.",
    "advItemId": "track-advance-item-79"
  },
  {
    "pickNumber": 5,
    "title": "Search a 2D Matrix",
    "concept": "Binary search",
    "advRow": "122",
    "topic": "Binary search",
    "notes": "Map a sorted matrix to a 1D index.",
    "advItemId": "track-advance-item-90"
  },
  {
    "pickNumber": 6,
    "title": "Intersection of Two Linked Lists",
    "concept": "Two pointers",
    "advRow": "192",
    "topic": "Linked lists",
    "notes": "Use two pointers to handle different list lengths.",
    "advItemId": "track-advance-item-140"
  },
  {
    "pickNumber": 7,
    "title": "Sliding Window Maximum",
    "concept": "Monotonic deque",
    "advRow": "292",
    "topic": "Stacks & queues",
    "notes": "Maintain a decreasing deque for each window.",
    "advItemId": "track-advance-item-202"
  },
  {
    "pickNumber": 8,
    "title": "Top K Frequent Elements",
    "concept": "Hashing and heaps",
    "advRow": "337",
    "topic": "Heaps",
    "notes": "Combine frequency counting with top-K selection.",
    "advItemId": "track-advance-item-230"
  },
  {
    "pickNumber": 9,
    "title": "Lowest Common Ancestor",
    "concept": "Binary trees",
    "advRow": "396",
    "topic": "Binary trees",
    "notes": "Find a common ancestor without the BST ordering rule.",
    "advItemId": "track-advance-item-272"
  },
  {
    "pickNumber": 10,
    "title": "Coin Change",
    "concept": "Dynamic programming",
    "advRow": "535",
    "topic": "Dynamic prog.",
    "notes": "Model the smallest number of coins as a DP state.",
    "advItemId": "track-advance-item-372"
  },
  {
    "pickNumber": 11,
    "title": "Edit Distance",
    "concept": "String DP",
    "advRow": "551",
    "topic": "Dynamic prog.",
    "notes": "Compare two string prefixes using insert, delete and replace.",
    "advItemId": "track-advance-item-385"
  },
  {
    "pickNumber": 12,
    "title": "Longest Increasing Subsequence",
    "concept": "DP and binary search",
    "advRow": "565",
    "topic": "Dynamic prog.",
    "notes": "Compare quadratic DP with binary search on subsequence tails. See also 567.",
    "advItemId": "track-advance-item-393"
  }
];

export const comparisonSchedule: ComparisonScheduleItem[] = [
  { period: 'January', focus: 'Exams and occasional DSA' },
  { period: 'February–May', focus: 'Main DSA and revision' },
  { period: 'June', focus: 'Exams and light revision' },
  { period: 'July', focus: 'Selected Advanced problems, revision and assessments' },
  { period: 'After internship season', focus: 'Remaining Advanced topics for final placements' },
];

export const comparisonPriorityOrder: string[] = [
  'Main DSA course.',
  'Independent problem-solving.',
  'Revision and timed assessments.',
  'Selected Advanced problems.',
  'Remaining Advanced course for long-term placement preparation.',
];

export const comparisonEntries: ComparisonEntry[] = [
  {
    "id": "cmp-1",
    "topic": "Basics",
    "mainRow": "6",
    "advRow": "6",
    "match": "Shared",
    "action": "Main",
    "title": "Learn about Time and Space Complexity",
    "mainItemIds": [
      "track-main-item-1"
    ],
    "advItemId": "track-advance-item-3"
  },
  {
    "id": "cmp-2",
    "topic": "Basics",
    "mainRow": "11",
    "advRow": "9",
    "match": "Shared",
    "action": "Main",
    "title": "Extraction of Digits",
    "notes": "Use the lesson title. The practice link points to Count Digits.",
    "mainItemIds": [
      "track-main-item-4"
    ],
    "advItemId": "track-advance-item-4"
  },
  {
    "id": "cmp-3",
    "topic": "Basics",
    "mainRow": "12",
    "advRow": "10",
    "match": "Shared",
    "action": "Main",
    "title": "Count Digits",
    "mainItemIds": [
      "track-main-item-5"
    ],
    "advItemId": "track-advance-item-5"
  },
  {
    "id": "cmp-4",
    "topic": "Basics",
    "mainRow": "13",
    "advRow": "11",
    "match": "Shared",
    "action": "Main",
    "title": "Reverse a number",
    "mainItemIds": [
      "track-main-item-6"
    ],
    "advItemId": "track-advance-item-6"
  },
  {
    "id": "cmp-5",
    "topic": "Basics",
    "mainRow": "14",
    "advRow": "12",
    "match": "Shared",
    "action": "Main",
    "title": "Check palindrome",
    "mainItemIds": [
      "track-main-item-7"
    ],
    "advItemId": "track-advance-item-7"
  },
  {
    "id": "cmp-6",
    "topic": "Basics",
    "mainRow": "15",
    "advRow": "13",
    "match": "Shared",
    "action": "Main",
    "title": "Armstrong Number",
    "mainItemIds": [
      "track-main-item-8"
    ],
    "advItemId": "track-advance-item-8"
  },
  {
    "id": "cmp-7",
    "topic": "Basics",
    "mainRow": "16",
    "advRow": "14",
    "match": "Shared",
    "action": "Main",
    "title": "Print all Divisors of a number",
    "mainItemIds": [
      "track-main-item-9"
    ],
    "advItemId": "track-advance-item-9"
  },
  {
    "id": "cmp-8",
    "topic": "Basics",
    "mainRow": "17",
    "advRow": "15",
    "match": "Shared",
    "action": "Main",
    "title": "Check Prime",
    "mainItemIds": [
      "track-main-item-10"
    ],
    "advItemId": "track-advance-item-10"
  },
  {
    "id": "cmp-9",
    "topic": "Basics",
    "mainRow": "24",
    "advRow": "18",
    "match": "Shared",
    "action": "Main",
    "title": "Print 1 to N without Loop",
    "mainItemIds": [
      "track-main-item-14"
    ],
    "advItemId": "track-advance-item-11"
  },
  {
    "id": "cmp-10",
    "topic": "Basics",
    "mainRow": "25",
    "advRow": "19",
    "match": "Shared",
    "action": "Main",
    "title": "Print N times with Recursion",
    "mainItemIds": [
      "track-main-item-15"
    ],
    "advItemId": "track-advance-item-12"
  },
  {
    "id": "cmp-11",
    "topic": "Basics",
    "mainRow": "26",
    "advRow": "20",
    "match": "Shared",
    "action": "Main",
    "title": "Print N to 1 without Loop",
    "mainItemIds": [
      "track-main-item-16"
    ],
    "advItemId": "track-advance-item-13"
  },
  {
    "id": "cmp-12",
    "topic": "Basics",
    "mainRow": "27",
    "advRow": "21",
    "match": "Shared",
    "action": "Main",
    "title": "Sum of first N natural numbers without Loop",
    "mainItemIds": [
      "track-main-item-17"
    ],
    "advItemId": "track-advance-item-14"
  },
  {
    "id": "cmp-13",
    "topic": "Basics",
    "mainRow": "28",
    "advRow": "22",
    "match": "Variant",
    "action": "Later",
    "title": "Factorial of N numbers",
    "notes": "Main computes a factorial. Advanced lists factorials up to a limit.",
    "mainItemIds": [
      "track-main-item-18"
    ],
    "advItemId": "track-advance-item-15"
  },
  {
    "id": "cmp-14",
    "topic": "Basics",
    "mainRow": "29",
    "advRow": "23",
    "match": "Shared",
    "action": "Main",
    "title": "Reverse an Array without Loop",
    "mainItemIds": [
      "track-main-item-19"
    ],
    "advItemId": "track-advance-item-16"
  },
  {
    "id": "cmp-15",
    "topic": "Basics",
    "mainRow": "30",
    "advRow": "24",
    "match": "Shared",
    "action": "Main",
    "title": "Check if String is palindrome",
    "mainItemIds": [
      "track-main-item-20"
    ],
    "advItemId": "track-advance-item-17"
  },
  {
    "id": "cmp-16",
    "topic": "Basics",
    "mainRow": "31",
    "advRow": "25",
    "match": "Shared",
    "action": "Main",
    "title": "Fibonacci Series",
    "mainItemIds": [
      "track-main-item-21"
    ],
    "advItemId": "track-advance-item-18"
  },
  {
    "id": "cmp-17",
    "topic": "Basics",
    "mainRow": "34",
    "advRow": "28",
    "match": "Shared",
    "action": "Main",
    "title": "[Pre Requirement] How to store frequency",
    "mainItemIds": [
      "track-main-item-22"
    ],
    "advItemId": "track-advance-item-19"
  },
  {
    "id": "cmp-18",
    "topic": "Basics",
    "mainRow": "35",
    "advRow": "29",
    "match": "Shared",
    "action": "Main",
    "title": "Learn basics of hashing",
    "mainItemIds": [
      "track-main-item-23"
    ],
    "advItemId": "track-advance-item-20"
  },
  {
    "id": "cmp-19",
    "topic": "Basics",
    "mainRow": "36",
    "advRow": "30",
    "match": "Shared",
    "action": "Main",
    "title": "Find the Frequency",
    "mainItemIds": [
      "track-main-item-24"
    ],
    "advItemId": "track-advance-item-21"
  },
  {
    "id": "cmp-20",
    "topic": "Basics",
    "mainRow": "37",
    "advRow": "31",
    "match": "Shared",
    "action": "Main",
    "title": "Count Frequency in a range",
    "mainItemIds": [
      "track-main-item-25"
    ],
    "advItemId": "track-advance-item-22"
  },
  {
    "id": "cmp-21",
    "topic": "Sorting",
    "mainRow": "41",
    "advRow": "35",
    "match": "Shared",
    "action": "Main",
    "title": "Selection Sort",
    "mainItemIds": [
      "track-main-item-26"
    ],
    "advItemId": "track-advance-item-23"
  },
  {
    "id": "cmp-22",
    "topic": "Sorting",
    "mainRow": "42",
    "advRow": "36",
    "match": "Shared",
    "action": "Main",
    "title": "Bubble Sort",
    "mainItemIds": [
      "track-main-item-27"
    ],
    "advItemId": "track-advance-item-24"
  },
  {
    "id": "cmp-23",
    "topic": "Sorting",
    "mainRow": "43",
    "advRow": "37",
    "match": "Shared",
    "action": "Main",
    "title": "Insertion Sort",
    "mainItemIds": [
      "track-main-item-28"
    ],
    "advItemId": "track-advance-item-25"
  },
  {
    "id": "cmp-24",
    "topic": "Sorting",
    "mainRow": "44",
    "advRow": "38",
    "match": "Shared",
    "action": "Main",
    "title": "Merge Sort",
    "mainItemIds": [
      "track-main-item-29"
    ],
    "advItemId": "track-advance-item-26"
  },
  {
    "id": "cmp-25",
    "topic": "Sorting",
    "mainRow": "45",
    "advRow": "39",
    "match": "Shared",
    "action": "Main",
    "title": "Quick Sort",
    "mainItemIds": [
      "track-main-item-30"
    ],
    "advItemId": "track-advance-item-27"
  },
  {
    "id": "cmp-26",
    "topic": "Sorting",
    "mainRow": "46",
    "advRow": "40",
    "match": "Shared",
    "action": "Main",
    "title": "Recursive Bubble Sort",
    "mainItemIds": [
      "track-main-item-31"
    ],
    "advItemId": "track-advance-item-28"
  },
  {
    "id": "cmp-27",
    "topic": "Sorting",
    "mainRow": "47",
    "advRow": "41",
    "match": "Shared",
    "action": "Main",
    "title": "Recursive Insertion Sort",
    "mainItemIds": [
      "track-main-item-32"
    ],
    "advItemId": "track-advance-item-29"
  },
  {
    "id": "cmp-28",
    "topic": "Arrays",
    "mainRow": "53",
    "advRow": "46",
    "match": "Shared",
    "action": "Main",
    "title": "Largest Element in an Array",
    "mainItemIds": [
      "track-main-item-33"
    ],
    "advItemId": "track-advance-item-30"
  },
  {
    "id": "cmp-29",
    "topic": "Arrays",
    "mainRow": "54",
    "advRow": "47",
    "match": "Shared",
    "action": "Main",
    "title": "Second Largest Element in an Array without sorting",
    "mainItemIds": [
      "track-main-item-34"
    ],
    "advItemId": "track-advance-item-31"
  },
  {
    "id": "cmp-30",
    "topic": "Arrays",
    "mainRow": "55",
    "advRow": "48",
    "match": "Shared",
    "action": "Main",
    "title": "Check if the array is sorted",
    "mainItemIds": [
      "track-main-item-35"
    ],
    "advItemId": "track-advance-item-32"
  },
  {
    "id": "cmp-31",
    "topic": "Arrays",
    "mainRow": "56",
    "advRow": "49",
    "match": "Shared",
    "action": "Main",
    "title": "Remove duplicates from Sorted array",
    "mainItemIds": [
      "track-main-item-36"
    ],
    "advItemId": "track-advance-item-33"
  },
  {
    "id": "cmp-32",
    "topic": "Arrays",
    "mainRow": "57",
    "advRow": "50",
    "match": "Shared",
    "action": "Main",
    "title": "Right Rotate an array by one place",
    "mainItemIds": [
      "track-main-item-37"
    ],
    "advItemId": "track-advance-item-34"
  },
  {
    "id": "cmp-33",
    "topic": "Arrays",
    "mainRow": "58",
    "advRow": "51",
    "match": "Shared",
    "action": "Main",
    "title": "Right rotate an array by K places",
    "mainItemIds": [
      "track-main-item-38"
    ],
    "advItemId": "track-advance-item-35"
  },
  {
    "id": "cmp-34",
    "topic": "Arrays",
    "mainRow": "59",
    "advRow": "52",
    "match": "Shared",
    "action": "Main",
    "title": "Move Zeros to end",
    "mainItemIds": [
      "track-main-item-39"
    ],
    "advItemId": "track-advance-item-36"
  },
  {
    "id": "cmp-35",
    "topic": "Arrays",
    "mainRow": "60",
    "advRow": "53",
    "match": "Shared",
    "action": "Main",
    "title": "Linear Search",
    "mainItemIds": [
      "track-main-item-40"
    ],
    "advItemId": "track-advance-item-37"
  },
  {
    "id": "cmp-36",
    "topic": "Arrays",
    "mainRow": "61",
    "advRow": "54",
    "match": "Shared",
    "action": "Main",
    "title": "Merge 2 sorted Arrays",
    "notes": "Both links lead to Union of Two Sorted Arrays. See Advanced 81 for merging.",
    "mainItemIds": [
      "track-main-item-41"
    ],
    "advItemId": "track-advance-item-38"
  },
  {
    "id": "cmp-37",
    "topic": "Arrays",
    "mainRow": "62",
    "advRow": "55",
    "match": "Shared",
    "action": "Main",
    "title": "Find missing number in an array",
    "mainItemIds": [
      "track-main-item-42"
    ],
    "advItemId": "track-advance-item-39"
  },
  {
    "id": "cmp-38",
    "topic": "Arrays",
    "mainRow": "63",
    "advRow": "56",
    "match": "Shared",
    "action": "Main",
    "title": "Maximum Consecutive Ones",
    "mainItemIds": [
      "track-main-item-43"
    ],
    "advItemId": "track-advance-item-40"
  },
  {
    "id": "cmp-39",
    "topic": "Arrays",
    "mainRow": "67",
    "advRow": "60",
    "match": "Shared",
    "action": "Main",
    "title": "2Sum Problem",
    "mainItemIds": [
      "track-main-item-44"
    ],
    "advItemId": "track-advance-item-41"
  },
  {
    "id": "cmp-40",
    "topic": "Arrays",
    "advRow": "61",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 1,
    "title": "Sort an array of 0's 1's and 2's",
    "notes": "Partition in one pass with three pointers.",
    "advItemId": "track-advance-item-42"
  },
  {
    "id": "cmp-41",
    "topic": "Arrays",
    "advRow": "62",
    "match": "Extra",
    "action": "Later",
    "title": "Majority Element (>n/2 times)",
    "advItemId": "track-advance-item-43"
  },
  {
    "id": "cmp-42",
    "topic": "Arrays",
    "mainRow": "68",
    "advRow": "63",
    "match": "Shared",
    "action": "Main",
    "title": "Kadane's Algorithm, maximum subarray sum",
    "mainItemIds": [
      "track-main-item-45"
    ],
    "advItemId": "track-advance-item-44"
  },
  {
    "id": "cmp-43",
    "topic": "Arrays",
    "mainRow": "69",
    "advRow": "64",
    "match": "Shared",
    "action": "Main",
    "title": "Stock Buy and Sell",
    "mainItemIds": [
      "track-main-item-46"
    ],
    "advItemId": "track-advance-item-45"
  },
  {
    "id": "cmp-44",
    "topic": "Arrays",
    "mainRow": "70",
    "advRow": "65",
    "match": "Shared",
    "action": "Main",
    "title": "Rearrange the array in alternating positive and negative items",
    "mainItemIds": [
      "track-main-item-47"
    ],
    "advItemId": "track-advance-item-46"
  },
  {
    "id": "cmp-45",
    "topic": "Arrays",
    "advRow": "66",
    "match": "Extra",
    "action": "Later",
    "title": "Leaders in an Array problem",
    "advItemId": "track-advance-item-47"
  },
  {
    "id": "cmp-46",
    "topic": "Arrays",
    "mainRow": "71",
    "advRow": "67",
    "match": "Shared",
    "action": "Main",
    "title": "Longest Consecutive Sequence in an Array",
    "mainItemIds": [
      "track-main-item-48"
    ],
    "advItemId": "track-advance-item-48"
  },
  {
    "id": "cmp-47",
    "topic": "Arrays",
    "mainRow": "73",
    "advRow": "68",
    "match": "Shared",
    "action": "Main",
    "title": "Set Matrix Zeros",
    "mainItemIds": [
      "track-main-item-50"
    ],
    "advItemId": "track-advance-item-49"
  },
  {
    "id": "cmp-48",
    "topic": "Arrays",
    "mainRow": "74",
    "advRow": "69",
    "match": "Shared",
    "action": "Main",
    "title": "Rotate Matrix by 90 degrees",
    "mainItemIds": [
      "track-main-item-51"
    ],
    "advItemId": "track-advance-item-50"
  },
  {
    "id": "cmp-49",
    "topic": "Arrays",
    "mainRow": "75",
    "advRow": "70",
    "match": "Shared",
    "action": "Main",
    "title": "Print the matrix in spiral manner",
    "mainItemIds": [
      "track-main-item-52"
    ],
    "advItemId": "track-advance-item-51"
  },
  {
    "id": "cmp-50",
    "topic": "Arrays",
    "advRow": "74",
    "match": "Extra",
    "action": "Later",
    "title": "Pascals Triangle",
    "advItemId": "track-advance-item-52"
  },
  {
    "id": "cmp-51",
    "topic": "Arrays",
    "advRow": "75",
    "match": "Extra",
    "action": "Later",
    "title": "Majority Element (n/3 times)",
    "advItemId": "track-advance-item-53"
  },
  {
    "id": "cmp-52",
    "topic": "Arrays",
    "mainRow": "79",
    "advRow": "76",
    "match": "Shared",
    "action": "Main",
    "title": "3-Sum Problem",
    "mainItemIds": [
      "track-main-item-53"
    ],
    "advItemId": "track-advance-item-54"
  },
  {
    "id": "cmp-53",
    "topic": "Arrays",
    "mainRow": "80",
    "advRow": "77",
    "match": "Shared",
    "action": "Main",
    "title": "4-Sum Problem",
    "mainItemIds": [
      "track-main-item-54"
    ],
    "advItemId": "track-advance-item-55"
  },
  {
    "id": "cmp-54",
    "topic": "Arrays",
    "advRow": "78",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 2,
    "title": "Largest Subarray with 0 Sum",
    "notes": "Track the first index of each prefix sum.",
    "advItemId": "track-advance-item-56"
  },
  {
    "id": "cmp-55",
    "topic": "Arrays",
    "advRow": "79",
    "match": "Extra",
    "action": "Later",
    "title": "Count number of subarrays with given xor K",
    "advItemId": "track-advance-item-57"
  },
  {
    "id": "cmp-56",
    "topic": "Arrays",
    "advRow": "80",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 3,
    "title": "Merge Overlapping Subintervals",
    "notes": "Sort intervals and maintain a merged result. See also 359.",
    "advItemId": "track-advance-item-58"
  },
  {
    "id": "cmp-57",
    "topic": "Arrays",
    "advRow": "81",
    "match": "Extra",
    "action": "Later",
    "title": "Merge two sorted arrays without extra space",
    "notes": "The no-extra-space merge differs from the union exercise at Main 61.",
    "advItemId": "track-advance-item-59"
  },
  {
    "id": "cmp-58",
    "topic": "Arrays",
    "advRow": "82",
    "match": "Extra",
    "action": "Later",
    "title": "Find the repeating and missing number",
    "advItemId": "track-advance-item-60"
  },
  {
    "id": "cmp-59",
    "topic": "Arrays",
    "advRow": "83",
    "match": "Extra",
    "action": "Later",
    "title": "Count Inversions",
    "advItemId": "track-advance-item-61"
  },
  {
    "id": "cmp-60",
    "topic": "Arrays",
    "advRow": "84",
    "match": "Extra",
    "action": "Later",
    "title": "Reverse Pairs",
    "advItemId": "track-advance-item-62"
  },
  {
    "id": "cmp-61",
    "topic": "Arrays",
    "advRow": "85",
    "match": "Extra",
    "action": "Later",
    "title": "Maximum Product Subarray",
    "advItemId": "track-advance-item-63"
  },
  {
    "id": "cmp-62",
    "topic": "Binary search",
    "mainRow": "85",
    "advRow": "90",
    "match": "Shared",
    "action": "Main",
    "title": "Binary Search to find X in sorted array",
    "mainItemIds": [
      "track-main-item-55"
    ],
    "advItemId": "track-advance-item-64"
  },
  {
    "id": "cmp-63",
    "topic": "Binary search",
    "mainRow": "86",
    "advRow": "91",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Lower Bound",
    "mainItemIds": [
      "track-main-item-56"
    ],
    "advItemId": "track-advance-item-65"
  },
  {
    "id": "cmp-64",
    "topic": "Binary search",
    "mainRow": "87",
    "advRow": "92",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Upper Bound",
    "mainItemIds": [
      "track-main-item-57"
    ],
    "advItemId": "track-advance-item-66"
  },
  {
    "id": "cmp-65",
    "topic": "Binary search",
    "mainRow": "88",
    "advRow": "93",
    "match": "Shared",
    "action": "Main",
    "title": "Search Insert Position",
    "mainItemIds": [
      "track-main-item-58"
    ],
    "advItemId": "track-advance-item-67"
  },
  {
    "id": "cmp-66",
    "topic": "Binary search",
    "mainRow": "89",
    "advRow": "94",
    "match": "Shared",
    "action": "Main",
    "title": "Floor/Ceil in Sorted Array",
    "mainItemIds": [
      "track-main-item-59"
    ],
    "advItemId": "track-advance-item-68"
  },
  {
    "id": "cmp-67",
    "topic": "Binary search",
    "mainRow": "90",
    "advRow": "95",
    "match": "Shared",
    "action": "Main",
    "title": "Find the first or last occurrence of a given number in a sorted array",
    "mainItemIds": [
      "track-main-item-60"
    ],
    "advItemId": "track-advance-item-69"
  },
  {
    "id": "cmp-68",
    "topic": "Binary search",
    "mainRow": "91",
    "advRow": "96",
    "match": "Shared",
    "action": "Main",
    "title": "Count occurrences of a number in a sorted array with duplicates",
    "mainItemIds": [
      "track-main-item-61"
    ],
    "advItemId": "track-advance-item-70"
  },
  {
    "id": "cmp-69",
    "topic": "Binary search",
    "mainRow": "92",
    "advRow": "97",
    "match": "Shared",
    "action": "Main",
    "title": "Search in Rotated Sorted Array I",
    "mainItemIds": [
      "track-main-item-62"
    ],
    "advItemId": "track-advance-item-71"
  },
  {
    "id": "cmp-70",
    "topic": "Binary search",
    "mainRow": "93",
    "advRow": "98",
    "match": "Shared",
    "action": "Main",
    "title": "Search in Rotated Sorted Array II",
    "mainItemIds": [
      "track-main-item-63"
    ],
    "advItemId": "track-advance-item-72"
  },
  {
    "id": "cmp-71",
    "topic": "Binary search",
    "mainRow": "94",
    "advRow": "99",
    "match": "Shared",
    "action": "Main",
    "title": "Find minimum in Rotated Sorted Array",
    "mainItemIds": [
      "track-main-item-64"
    ],
    "advItemId": "track-advance-item-73"
  },
  {
    "id": "cmp-72",
    "topic": "Binary search",
    "advRow": "100",
    "match": "Extra",
    "action": "Later",
    "title": "Find out how many times has an array been rotated",
    "advItemId": "track-advance-item-74"
  },
  {
    "id": "cmp-73",
    "topic": "Binary search",
    "advRow": "101",
    "match": "Extra",
    "action": "Later",
    "title": "Single element in a Sorted Array",
    "advItemId": "track-advance-item-75"
  },
  {
    "id": "cmp-74",
    "topic": "Binary search",
    "advRow": "102",
    "match": "Extra",
    "action": "Later",
    "title": "Find peak element",
    "advItemId": "track-advance-item-76"
  },
  {
    "id": "cmp-75",
    "topic": "Binary search",
    "advRow": "106",
    "match": "Extra",
    "action": "Later",
    "title": "Find square root of a number in log n",
    "advItemId": "track-advance-item-77"
  },
  {
    "id": "cmp-76",
    "topic": "Binary search",
    "advRow": "107",
    "match": "Extra",
    "action": "Later",
    "title": "Find the Nth root of a number using binary search",
    "advItemId": "track-advance-item-78"
  },
  {
    "id": "cmp-77",
    "topic": "Binary search",
    "advRow": "108",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 4,
    "title": "Koko Eating Bananas",
    "notes": "Binary search for the smallest feasible answer.",
    "advItemId": "track-advance-item-79"
  },
  {
    "id": "cmp-78",
    "topic": "Binary search",
    "advRow": "109",
    "match": "Extra",
    "action": "Later",
    "title": "Minimum days to make M bouquets",
    "advItemId": "track-advance-item-80"
  },
  {
    "id": "cmp-79",
    "topic": "Binary search",
    "advRow": "110",
    "match": "Extra",
    "action": "Later",
    "title": "Find the smallest Divisor",
    "advItemId": "track-advance-item-81"
  },
  {
    "id": "cmp-80",
    "topic": "Binary search",
    "advRow": "111",
    "match": "Extra",
    "action": "Later",
    "title": "Capacity to Ship Packages within D Days",
    "advItemId": "track-advance-item-82"
  },
  {
    "id": "cmp-81",
    "topic": "Binary search",
    "advRow": "112",
    "match": "Extra",
    "action": "Later",
    "title": "Aggressive Cows",
    "advItemId": "track-advance-item-83"
  },
  {
    "id": "cmp-82",
    "topic": "Binary search",
    "advRow": "113",
    "match": "Extra",
    "action": "Later",
    "title": "Book Allocation Problem",
    "advItemId": "track-advance-item-84"
  },
  {
    "id": "cmp-83",
    "topic": "Binary search",
    "advRow": "114",
    "match": "Extra",
    "action": "Later",
    "title": "Split array - Largest Sum",
    "advItemId": "track-advance-item-85"
  },
  {
    "id": "cmp-84",
    "topic": "Binary search",
    "advRow": "115",
    "match": "Extra",
    "action": "Later",
    "title": "Painter's partition",
    "advItemId": "track-advance-item-86"
  },
  {
    "id": "cmp-85",
    "topic": "Binary search",
    "advRow": "116",
    "match": "Extra",
    "action": "Later",
    "title": "Minimize Max Distance to Gas Station",
    "advItemId": "track-advance-item-87"
  },
  {
    "id": "cmp-86",
    "topic": "Binary search",
    "advRow": "117",
    "match": "Extra",
    "action": "Later",
    "title": "Median of 2 sorted arrays",
    "advItemId": "track-advance-item-88"
  },
  {
    "id": "cmp-87",
    "topic": "Binary search",
    "advRow": "121",
    "match": "Extra",
    "action": "Later",
    "title": "Find the row with maximum number of 1's",
    "advItemId": "track-advance-item-89"
  },
  {
    "id": "cmp-88",
    "topic": "Binary search",
    "advRow": "122",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 5,
    "title": "Search in a 2 D matrix",
    "notes": "Map a sorted matrix to a 1D index.",
    "advItemId": "track-advance-item-90"
  },
  {
    "id": "cmp-89",
    "topic": "Binary search",
    "advRow": "123",
    "match": "Extra",
    "action": "Later",
    "title": "Search in a row and column wise sorted matrix",
    "advItemId": "track-advance-item-91"
  },
  {
    "id": "cmp-90",
    "topic": "Binary search",
    "advRow": "124",
    "match": "Extra",
    "action": "Later",
    "title": "Find Peak Element (2D Matrix)",
    "advItemId": "track-advance-item-92"
  },
  {
    "id": "cmp-91",
    "topic": "Binary search",
    "advRow": "125",
    "match": "Extra",
    "action": "Later",
    "title": "Matrix Median",
    "advItemId": "track-advance-item-93"
  },
  {
    "id": "cmp-92",
    "topic": "Strings",
    "mainRow": "100",
    "advRow": "130",
    "match": "Shared",
    "action": "Main",
    "title": "Remove outermost Paranthesis",
    "mainItemIds": [
      "track-main-item-65"
    ],
    "advItemId": "track-advance-item-94"
  },
  {
    "id": "cmp-93",
    "topic": "Strings",
    "mainRow": "101",
    "advRow": "131",
    "match": "Shared",
    "action": "Main",
    "title": "Reverse words in a given string",
    "mainItemIds": [
      "track-main-item-66"
    ],
    "advItemId": "track-advance-item-95"
  },
  {
    "id": "cmp-94",
    "topic": "Strings",
    "mainRow": "102",
    "advRow": "132",
    "match": "Shared",
    "action": "Main",
    "title": "Largest odd number in a string",
    "mainItemIds": [
      "track-main-item-67"
    ],
    "advItemId": "track-advance-item-96"
  },
  {
    "id": "cmp-95",
    "topic": "Strings",
    "mainRow": "103",
    "advRow": "133",
    "match": "Shared",
    "action": "Main",
    "title": "Longest Common Prefix",
    "mainItemIds": [
      "track-main-item-68"
    ],
    "advItemId": "track-advance-item-97"
  },
  {
    "id": "cmp-96",
    "topic": "Strings",
    "mainRow": "104",
    "advRow": "134",
    "match": "Shared",
    "action": "Main",
    "title": "Isomorphic String",
    "mainItemIds": [
      "track-main-item-69"
    ],
    "advItemId": "track-advance-item-98"
  },
  {
    "id": "cmp-97",
    "topic": "Strings",
    "mainRow": "105",
    "advRow": "135",
    "match": "Shared",
    "action": "Main",
    "title": "Check whether one string is a rotation of another",
    "mainItemIds": [
      "track-main-item-70"
    ],
    "advItemId": "track-advance-item-99"
  },
  {
    "id": "cmp-98",
    "topic": "Strings",
    "mainRow": "106",
    "advRow": "136",
    "match": "Shared",
    "action": "Main",
    "title": "Check if two strings are anagram of each other",
    "mainItemIds": [
      "track-main-item-71"
    ],
    "advItemId": "track-advance-item-100"
  },
  {
    "id": "cmp-99",
    "topic": "Strings",
    "mainRow": "110",
    "advRow": "140",
    "match": "Shared",
    "action": "Main",
    "title": "Sort Characters by frequency",
    "mainItemIds": [
      "track-main-item-72"
    ],
    "advItemId": "track-advance-item-101"
  },
  {
    "id": "cmp-100",
    "topic": "Strings",
    "mainRow": "111",
    "advRow": "141",
    "match": "Shared",
    "action": "Main",
    "title": "Maximum Nesting Depth of Paranthesis",
    "mainItemIds": [
      "track-main-item-73"
    ],
    "advItemId": "track-advance-item-102"
  },
  {
    "id": "cmp-101",
    "topic": "Strings",
    "mainRow": "112",
    "advRow": "142",
    "match": "Shared",
    "action": "Main",
    "title": "Roman Number to Integer and vice versa",
    "mainItemIds": [
      "track-main-item-74"
    ],
    "advItemId": "track-advance-item-103"
  },
  {
    "id": "cmp-102",
    "topic": "Strings",
    "advRow": "143",
    "match": "Extra",
    "action": "Later",
    "title": "Implement Atoi",
    "advItemId": "track-advance-item-104"
  },
  {
    "id": "cmp-103",
    "topic": "Strings",
    "advRow": "144",
    "match": "Extra",
    "action": "Later",
    "title": "Count Number of Substrings",
    "advItemId": "track-advance-item-105"
  },
  {
    "id": "cmp-104",
    "topic": "Strings",
    "advRow": "145",
    "match": "Extra",
    "action": "Later",
    "title": "Longest Palindromic Substring [Do it without DP]",
    "advItemId": "track-advance-item-106"
  },
  {
    "id": "cmp-105",
    "topic": "Strings",
    "advRow": "146",
    "match": "Extra",
    "action": "Later",
    "title": "Sum of Beauty of all substring",
    "advItemId": "track-advance-item-107"
  },
  {
    "id": "cmp-106",
    "topic": "Strings",
    "mainRow": "101",
    "advRow": "147",
    "match": "Shared",
    "action": "Main",
    "title": "Reverse Every Word in A String",
    "notes": "Same exercise link as Main 101 and Advanced 131. Title wording differs.",
    "mainItemIds": [
      "track-main-item-66"
    ],
    "advItemId": "track-advance-item-108"
  },
  {
    "id": "cmp-107",
    "topic": "Strings",
    "advRow": "151",
    "match": "Extra",
    "action": "Later",
    "title": "Minimum number of bracket reversals needed to make an expression balanced",
    "advItemId": "track-advance-item-109"
  },
  {
    "id": "cmp-108",
    "topic": "Strings",
    "advRow": "152",
    "match": "Extra",
    "action": "Later",
    "title": "Count and say",
    "advItemId": "track-advance-item-110"
  },
  {
    "id": "cmp-109",
    "topic": "Strings",
    "advRow": "153",
    "match": "Extra",
    "action": "Later",
    "title": "Hashing In Strings",
    "advItemId": "track-advance-item-111"
  },
  {
    "id": "cmp-110",
    "topic": "Strings",
    "advRow": "154",
    "match": "Extra",
    "action": "Later",
    "title": "Rabin Karp",
    "advItemId": "track-advance-item-112"
  },
  {
    "id": "cmp-111",
    "topic": "Strings",
    "advRow": "155",
    "match": "Extra",
    "action": "Later",
    "title": "Z-Function",
    "notes": "Same practice link as 156. This row teaches the Z-function.",
    "advItemId": "track-advance-item-113"
  },
  {
    "id": "cmp-112",
    "topic": "Strings",
    "advRow": "156",
    "match": "Extra",
    "action": "Later",
    "title": "KMP algo / LPS(pi) array",
    "notes": "Same practice link as 155. This row teaches KMP.",
    "advItemId": "track-advance-item-114"
  },
  {
    "id": "cmp-113",
    "topic": "Strings",
    "advRow": "157",
    "match": "Extra",
    "action": "Later",
    "title": "Shortest Palindrome",
    "advItemId": "track-advance-item-115"
  },
  {
    "id": "cmp-114",
    "topic": "Strings",
    "advRow": "158",
    "match": "Extra",
    "action": "Later",
    "title": "Longest happy prefix",
    "advItemId": "track-advance-item-116"
  },
  {
    "id": "cmp-115",
    "topic": "Strings",
    "advRow": "159",
    "match": "Extra",
    "action": "Later",
    "title": "Count palindromic subsequence in given string",
    "advItemId": "track-advance-item-117"
  },
  {
    "id": "cmp-116",
    "topic": "Linked lists",
    "mainRow": "117",
    "advRow": "164",
    "match": "Shared",
    "action": "Main",
    "title": "Introduction to LinkedList",
    "mainItemIds": [
      "track-main-item-75"
    ],
    "advItemId": "track-advance-item-118"
  },
  {
    "id": "cmp-117",
    "topic": "Linked lists",
    "mainRow": "118",
    "advRow": "165",
    "match": "Shared",
    "action": "Main",
    "title": "Inserting a node in LinkedList",
    "mainItemIds": [
      "track-main-item-76"
    ],
    "advItemId": "track-advance-item-119"
  },
  {
    "id": "cmp-118",
    "topic": "Linked lists",
    "mainRow": "119",
    "advRow": "166",
    "match": "Shared",
    "action": "Main",
    "title": "Deleting a node in LinkedList",
    "mainItemIds": [
      "track-main-item-77"
    ],
    "advItemId": "track-advance-item-120"
  },
  {
    "id": "cmp-119",
    "topic": "Linked lists",
    "mainRow": "120",
    "advRow": "167",
    "match": "Shared",
    "action": "Main",
    "title": "Find the length of the linkedlist",
    "mainItemIds": [
      "track-main-item-78"
    ],
    "advItemId": "track-advance-item-121"
  },
  {
    "id": "cmp-120",
    "topic": "Linked lists",
    "mainRow": "121",
    "advRow": "168",
    "match": "Shared",
    "action": "Main",
    "title": "Search an element in the LL",
    "mainItemIds": [
      "track-main-item-79"
    ],
    "advItemId": "track-advance-item-122"
  },
  {
    "id": "cmp-121",
    "topic": "Linked lists",
    "mainRow": "122",
    "advRow": "169",
    "match": "Shared",
    "action": "Main",
    "title": "Design Linked List",
    "mainItemIds": [
      "track-main-item-80"
    ],
    "advItemId": "track-advance-item-123"
  },
  {
    "id": "cmp-122",
    "topic": "Linked lists",
    "mainRow": "126",
    "advRow": "173",
    "match": "Shared",
    "action": "Main",
    "title": "Introduction to DLL",
    "mainItemIds": [
      "track-main-item-81"
    ],
    "advItemId": "track-advance-item-124"
  },
  {
    "id": "cmp-123",
    "topic": "Linked lists",
    "mainRow": "127",
    "advRow": "174",
    "match": "Shared",
    "action": "Main",
    "title": "Insert a node in DLL",
    "mainItemIds": [
      "track-main-item-82"
    ],
    "advItemId": "track-advance-item-125"
  },
  {
    "id": "cmp-124",
    "topic": "Linked lists",
    "mainRow": "128",
    "advRow": "175",
    "match": "Shared",
    "action": "Main",
    "title": "Delete a node in DLL",
    "mainItemIds": [
      "track-main-item-83"
    ],
    "advItemId": "track-advance-item-126"
  },
  {
    "id": "cmp-125",
    "topic": "Linked lists",
    "mainRow": "129",
    "advRow": "176",
    "match": "Shared",
    "action": "Main",
    "title": "Reverse a DLL",
    "mainItemIds": [
      "track-main-item-84"
    ],
    "advItemId": "track-advance-item-127"
  },
  {
    "id": "cmp-126",
    "topic": "Linked lists",
    "mainRow": "133",
    "advRow": "180",
    "match": "Shared",
    "action": "Main",
    "title": "Middle of a LinkedList [TortoiseHare Method]",
    "mainItemIds": [
      "track-main-item-85"
    ],
    "advItemId": "track-advance-item-128"
  },
  {
    "id": "cmp-127",
    "topic": "Linked lists",
    "mainRow": "134",
    "advRow": "181",
    "match": "Shared",
    "action": "Main",
    "title": "Reverse a LinkedList [Iterative]",
    "mainItemIds": [
      "track-main-item-86"
    ],
    "advItemId": "track-advance-item-129"
  },
  {
    "id": "cmp-128",
    "topic": "Linked lists",
    "mainRow": "134",
    "advRow": "182",
    "match": "Variant",
    "action": "Later",
    "title": "Reverse a LL [Recursive]",
    "notes": "Reverse recursively. Main specifies an iterative solution.",
    "mainItemIds": [
      "track-main-item-86"
    ],
    "advItemId": "track-advance-item-130"
  },
  {
    "id": "cmp-129",
    "topic": "Linked lists",
    "mainRow": "135",
    "advRow": "183",
    "match": "Shared",
    "action": "Main",
    "title": "Detect a loop in LL",
    "mainItemIds": [
      "track-main-item-87"
    ],
    "advItemId": "track-advance-item-131"
  },
  {
    "id": "cmp-130",
    "topic": "Linked lists",
    "mainRow": "136",
    "advRow": "184",
    "match": "Shared",
    "action": "Main",
    "title": "Find the starting point in LL",
    "mainItemIds": [
      "track-main-item-88"
    ],
    "advItemId": "track-advance-item-132"
  },
  {
    "id": "cmp-131",
    "topic": "Linked lists",
    "mainRow": "137",
    "advRow": "185",
    "match": "Shared",
    "action": "Main",
    "title": "Length of Loop in LL",
    "mainItemIds": [
      "track-main-item-89"
    ],
    "advItemId": "track-advance-item-133"
  },
  {
    "id": "cmp-132",
    "topic": "Linked lists",
    "advRow": "186",
    "match": "Extra",
    "action": "Later",
    "title": "Check if LL is palindrome or not",
    "advItemId": "track-advance-item-134"
  },
  {
    "id": "cmp-133",
    "topic": "Linked lists",
    "mainRow": "138",
    "advRow": "187",
    "match": "Shared",
    "action": "Main",
    "title": "Segrregate odd and even nodes in LL",
    "mainItemIds": [
      "track-main-item-90"
    ],
    "advItemId": "track-advance-item-135"
  },
  {
    "id": "cmp-134",
    "topic": "Linked lists",
    "mainRow": "139",
    "advRow": "188",
    "match": "Shared",
    "action": "Main",
    "title": "Remove Nth node from the back of the LL",
    "mainItemIds": [
      "track-main-item-91"
    ],
    "advItemId": "track-advance-item-136"
  },
  {
    "id": "cmp-135",
    "topic": "Linked lists",
    "advRow": "189",
    "match": "Extra",
    "action": "Later",
    "title": "Delete the middle node of LL",
    "advItemId": "track-advance-item-137"
  },
  {
    "id": "cmp-136",
    "topic": "Linked lists",
    "advRow": "190",
    "match": "Extra",
    "action": "Later",
    "title": "Sort LL",
    "advItemId": "track-advance-item-138"
  },
  {
    "id": "cmp-137",
    "topic": "Linked lists",
    "advRow": "191",
    "match": "Extra",
    "action": "Later",
    "title": "Sort a LL of 0's 1's and 2's by changing links",
    "advItemId": "track-advance-item-139"
  },
  {
    "id": "cmp-138",
    "topic": "Linked lists",
    "advRow": "192",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 6,
    "title": "Find the intersection point of 2 LL",
    "notes": "Use two pointers to handle different list lengths.",
    "advItemId": "track-advance-item-140"
  },
  {
    "id": "cmp-139",
    "topic": "Linked lists",
    "advRow": "193",
    "match": "Extra",
    "action": "Later",
    "title": "Add 1 to a number represented by LL",
    "advItemId": "track-advance-item-141"
  },
  {
    "id": "cmp-140",
    "topic": "Linked lists",
    "advRow": "194",
    "match": "Extra",
    "action": "Later",
    "title": "Add 2 numbers in LL",
    "advItemId": "track-advance-item-142"
  },
  {
    "id": "cmp-141",
    "topic": "Linked lists",
    "mainRow": "142",
    "advRow": "198",
    "match": "Shared",
    "action": "Main",
    "title": "Delete all occurrences of a key in DLL",
    "mainItemIds": [
      "track-main-item-92"
    ],
    "advItemId": "track-advance-item-143"
  },
  {
    "id": "cmp-142",
    "topic": "Linked lists",
    "mainRow": "143",
    "advRow": "199",
    "match": "Shared",
    "action": "Main",
    "title": "Find pairs with given sum in DLL",
    "mainItemIds": [
      "track-main-item-93"
    ],
    "advItemId": "track-advance-item-144"
  },
  {
    "id": "cmp-143",
    "topic": "Linked lists",
    "mainRow": "144",
    "advRow": "200",
    "match": "Shared",
    "action": "Main",
    "title": "Remove duplicates from sorted DLL",
    "mainItemIds": [
      "track-main-item-94"
    ],
    "advItemId": "track-advance-item-145"
  },
  {
    "id": "cmp-144",
    "topic": "Linked lists",
    "advRow": "204",
    "match": "Extra",
    "action": "Later",
    "title": "Reverse LL in group of given size K",
    "advItemId": "track-advance-item-146"
  },
  {
    "id": "cmp-145",
    "topic": "Linked lists",
    "advRow": "205",
    "match": "Extra",
    "action": "Later",
    "title": "Rotate a LL",
    "advItemId": "track-advance-item-147"
  },
  {
    "id": "cmp-146",
    "topic": "Linked lists",
    "advRow": "206",
    "match": "Extra",
    "action": "Later",
    "title": "Flattening of LL",
    "advItemId": "track-advance-item-148"
  },
  {
    "id": "cmp-147",
    "topic": "Linked lists",
    "advRow": "207",
    "match": "Extra",
    "action": "Later",
    "title": "Clone a Linked List with random and next pointer",
    "advItemId": "track-advance-item-149"
  },
  {
    "id": "cmp-148",
    "topic": "Bit operations",
    "mainRow": "149",
    "advRow": "212",
    "match": "Shared",
    "action": "Main",
    "title": "Introduction to Bit Manipulation",
    "mainItemIds": [
      "track-main-item-95"
    ],
    "advItemId": "track-advance-item-150"
  },
  {
    "id": "cmp-149",
    "topic": "Bit operations",
    "mainRow": "150",
    "advRow": "213",
    "match": "Shared",
    "action": "Main",
    "title": "Check if the i-th bit is set or not",
    "mainItemIds": [
      "track-main-item-96"
    ],
    "advItemId": "track-advance-item-151"
  },
  {
    "id": "cmp-150",
    "topic": "Bit operations",
    "mainRow": "151",
    "advRow": "214",
    "match": "Shared",
    "action": "Main",
    "title": "Check if a number is odd or not",
    "mainItemIds": [
      "track-main-item-97"
    ],
    "advItemId": "track-advance-item-152"
  },
  {
    "id": "cmp-151",
    "topic": "Bit operations",
    "mainRow": "152",
    "advRow": "215",
    "match": "Shared",
    "action": "Main",
    "title": "Check if a number is power of 2 or not",
    "mainItemIds": [
      "track-main-item-98"
    ],
    "advItemId": "track-advance-item-153"
  },
  {
    "id": "cmp-152",
    "topic": "Bit operations",
    "mainRow": "153",
    "advRow": "216",
    "match": "Shared",
    "action": "Main",
    "title": "Count the number of set bits",
    "mainItemIds": [
      "track-main-item-99"
    ],
    "advItemId": "track-advance-item-154"
  },
  {
    "id": "cmp-153",
    "topic": "Bit operations",
    "mainRow": "154",
    "advRow": "217",
    "match": "Shared",
    "action": "Main",
    "title": "Set/Unset the rightmost unset bit",
    "mainItemIds": [
      "track-main-item-100"
    ],
    "advItemId": "track-advance-item-155"
  },
  {
    "id": "cmp-154",
    "topic": "Bit operations",
    "mainRow": "155",
    "advRow": "218",
    "match": "Shared",
    "action": "Main",
    "title": "Swap two numbers",
    "mainItemIds": [
      "track-main-item-101"
    ],
    "advItemId": "track-advance-item-156"
  },
  {
    "id": "cmp-155",
    "topic": "Bit operations",
    "mainRow": "156",
    "advRow": "219",
    "match": "Shared",
    "action": "Main",
    "title": "Divide two integers without using multiplication, division and mod operator",
    "mainItemIds": [
      "track-main-item-102"
    ],
    "advItemId": "track-advance-item-157"
  },
  {
    "id": "cmp-156",
    "topic": "Bit operations",
    "mainRow": "160",
    "advRow": "223",
    "match": "Shared",
    "action": "Main",
    "title": "Count number of bits to be flipped to convert A to B",
    "mainItemIds": [
      "track-main-item-103"
    ],
    "advItemId": "track-advance-item-158"
  },
  {
    "id": "cmp-157",
    "topic": "Bit operations",
    "mainRow": "161",
    "advRow": "224",
    "match": "Shared",
    "action": "Main",
    "title": "Find the number that appears odd number of times",
    "mainItemIds": [
      "track-main-item-104"
    ],
    "advItemId": "track-advance-item-159"
  },
  {
    "id": "cmp-158",
    "topic": "Bit operations",
    "mainRow": "162",
    "advRow": "225",
    "match": "Shared",
    "action": "Main",
    "title": "Power Set",
    "mainItemIds": [
      "track-main-item-105"
    ],
    "advItemId": "track-advance-item-160"
  },
  {
    "id": "cmp-159",
    "topic": "Bit operations",
    "advRow": "226",
    "match": "Extra",
    "action": "Later",
    "title": "Find xor of numbers from L to R",
    "advItemId": "track-advance-item-161"
  },
  {
    "id": "cmp-160",
    "topic": "Bit operations",
    "advRow": "227",
    "match": "Extra",
    "action": "Later",
    "title": "Find the two numbers appearing odd number of times",
    "advItemId": "track-advance-item-162"
  },
  {
    "id": "cmp-161",
    "topic": "Recursion",
    "mainRow": "167",
    "advRow": "234",
    "match": "Shared",
    "action": "Main",
    "title": "Print all subsequences/Power Set",
    "mainItemIds": [
      "track-main-item-106"
    ],
    "advItemId": "track-advance-item-163"
  },
  {
    "id": "cmp-162",
    "topic": "Recursion",
    "mainRow": "168",
    "advRow": "235",
    "match": "Shared",
    "action": "Main",
    "title": "Print all subsequences with Sum = K",
    "mainItemIds": [
      "track-main-item-107"
    ],
    "advItemId": "track-advance-item-164"
  },
  {
    "id": "cmp-163",
    "topic": "Recursion",
    "mainRow": "169",
    "advRow": "236",
    "match": "Shared",
    "action": "Main",
    "title": "Check if there exists a subsequence with sum K",
    "mainItemIds": [
      "track-main-item-108"
    ],
    "advItemId": "track-advance-item-165"
  },
  {
    "id": "cmp-164",
    "topic": "Recursion",
    "mainRow": "170",
    "advRow": "237",
    "match": "Shared",
    "action": "Main",
    "title": "Count all subsequences with sum K",
    "mainItemIds": [
      "track-main-item-109"
    ],
    "advItemId": "track-advance-item-166"
  },
  {
    "id": "cmp-165",
    "topic": "Recursion",
    "mainRow": "174",
    "advRow": "241",
    "match": "Shared",
    "action": "Main",
    "title": "Generate all binary strings",
    "mainItemIds": [
      "track-main-item-110"
    ],
    "advItemId": "track-advance-item-167"
  },
  {
    "id": "cmp-166",
    "topic": "Recursion",
    "mainRow": "175",
    "advRow": "242",
    "match": "Shared",
    "action": "Main",
    "title": "Generate Paranthesis",
    "mainItemIds": [
      "track-main-item-111"
    ],
    "advItemId": "track-advance-item-168"
  },
  {
    "id": "cmp-167",
    "topic": "Recursion",
    "mainRow": "176",
    "advRow": "243",
    "match": "Shared",
    "action": "Main",
    "title": "Learn All Patterns of Subsequences",
    "mainItemIds": [
      "track-main-item-112"
    ],
    "advItemId": "track-advance-item-169"
  },
  {
    "id": "cmp-168",
    "topic": "Recursion",
    "mainRow": "177",
    "advRow": "244",
    "match": "Shared",
    "action": "Main",
    "title": "Combination Sum",
    "mainItemIds": [
      "track-main-item-113"
    ],
    "advItemId": "track-advance-item-170"
  },
  {
    "id": "cmp-169",
    "topic": "Recursion",
    "mainRow": "178",
    "advRow": "245",
    "match": "Shared",
    "action": "Main",
    "title": "Combination Sum-II",
    "mainItemIds": [
      "track-main-item-114"
    ],
    "advItemId": "track-advance-item-171"
  },
  {
    "id": "cmp-170",
    "topic": "Recursion",
    "mainRow": "179",
    "advRow": "246",
    "match": "Shared",
    "action": "Main",
    "title": "Subset Sum-I",
    "mainItemIds": [
      "track-main-item-115"
    ],
    "advItemId": "track-advance-item-172"
  },
  {
    "id": "cmp-171",
    "topic": "Recursion",
    "advRow": "247",
    "match": "Extra",
    "action": "Later",
    "title": "Subset Sum-II",
    "notes": "Link points to Subsets II, which requires avoiding duplicate subsets.",
    "advItemId": "track-advance-item-173"
  },
  {
    "id": "cmp-172",
    "topic": "Recursion",
    "mainRow": "180",
    "advRow": "248",
    "match": "Shared",
    "action": "Main",
    "title": "Combination Sum - III",
    "mainItemIds": [
      "track-main-item-116"
    ],
    "advItemId": "track-advance-item-174"
  },
  {
    "id": "cmp-173",
    "topic": "Recursion",
    "mainRow": "181",
    "advRow": "249",
    "match": "Shared",
    "action": "Main",
    "title": "Letter Combinations of a Phone number",
    "mainItemIds": [
      "track-main-item-117"
    ],
    "advItemId": "track-advance-item-175"
  },
  {
    "id": "cmp-174",
    "topic": "Recursion",
    "mainRow": "185",
    "advRow": "253",
    "match": "Shared",
    "action": "Main",
    "title": "N Queen",
    "mainItemIds": [
      "track-main-item-118"
    ],
    "advItemId": "track-advance-item-176"
  },
  {
    "id": "cmp-175",
    "topic": "Recursion",
    "mainRow": "186",
    "advRow": "254",
    "match": "Shared",
    "action": "Main",
    "title": "Rat in a Maze",
    "mainItemIds": [
      "track-main-item-119"
    ],
    "advItemId": "track-advance-item-177"
  },
  {
    "id": "cmp-176",
    "topic": "Stacks & queues",
    "mainRow": "191",
    "advRow": "259",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Stack using Arrays",
    "mainItemIds": [
      "track-main-item-120"
    ],
    "advItemId": "track-advance-item-178"
  },
  {
    "id": "cmp-177",
    "topic": "Stacks & queues",
    "mainRow": "192",
    "advRow": "260",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Queue using Arrays",
    "mainItemIds": [
      "track-main-item-121"
    ],
    "advItemId": "track-advance-item-179"
  },
  {
    "id": "cmp-178",
    "topic": "Stacks & queues",
    "mainRow": "194",
    "advRow": "261",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Stack using Queue",
    "mainItemIds": [
      "track-main-item-123"
    ],
    "advItemId": "track-advance-item-180"
  },
  {
    "id": "cmp-179",
    "topic": "Stacks & queues",
    "mainRow": "195",
    "advRow": "262",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Queue using Stack",
    "mainItemIds": [
      "track-main-item-124"
    ],
    "advItemId": "track-advance-item-181"
  },
  {
    "id": "cmp-180",
    "topic": "Stacks & queues",
    "mainRow": "196",
    "advRow": "263",
    "match": "Shared",
    "action": "Main",
    "title": "Implement stack using Linkedlist",
    "mainItemIds": [
      "track-main-item-125"
    ],
    "advItemId": "track-advance-item-182"
  },
  {
    "id": "cmp-181",
    "topic": "Stacks & queues",
    "mainRow": "197",
    "advRow": "264",
    "match": "Shared",
    "action": "Main",
    "title": "Implement queue using Linkedlist",
    "mainItemIds": [
      "track-main-item-126"
    ],
    "advItemId": "track-advance-item-183"
  },
  {
    "id": "cmp-182",
    "topic": "Stacks & queues",
    "mainRow": "198",
    "advRow": "265",
    "match": "Shared",
    "action": "Main",
    "title": "Check for balanced paranthesis",
    "mainItemIds": [
      "track-main-item-127"
    ],
    "advItemId": "track-advance-item-184"
  },
  {
    "id": "cmp-183",
    "topic": "Stacks & queues",
    "mainRow": "199",
    "advRow": "266",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Min Stack",
    "mainItemIds": [
      "track-main-item-128"
    ],
    "advItemId": "track-advance-item-185"
  },
  {
    "id": "cmp-184",
    "topic": "Stacks & queues",
    "mainRow": "202",
    "advRow": "270",
    "match": "Shared",
    "action": "Main",
    "title": "Infix to Postfix Conversion using Stack",
    "mainItemIds": [
      "track-main-item-129"
    ],
    "advItemId": "track-advance-item-186"
  },
  {
    "id": "cmp-185",
    "topic": "Stacks & queues",
    "mainRow": "203",
    "advRow": "271",
    "match": "Shared",
    "action": "Main",
    "title": "Prefix to Infix Conversion",
    "mainItemIds": [
      "track-main-item-130"
    ],
    "advItemId": "track-advance-item-187"
  },
  {
    "id": "cmp-186",
    "topic": "Stacks & queues",
    "mainRow": "204",
    "advRow": "272",
    "match": "Shared",
    "action": "Main",
    "title": "Prefix to Postfix Conversion",
    "mainItemIds": [
      "track-main-item-131"
    ],
    "advItemId": "track-advance-item-188"
  },
  {
    "id": "cmp-187",
    "topic": "Stacks & queues",
    "mainRow": "205",
    "advRow": "273",
    "match": "Shared",
    "action": "Main",
    "title": "Postfix to Prefix Conversion",
    "mainItemIds": [
      "track-main-item-132"
    ],
    "advItemId": "track-advance-item-189"
  },
  {
    "id": "cmp-188",
    "topic": "Stacks & queues",
    "mainRow": "206",
    "advRow": "274",
    "match": "Shared",
    "action": "Main",
    "title": "Postfix to Infix",
    "mainItemIds": [
      "track-main-item-133"
    ],
    "advItemId": "track-advance-item-190"
  },
  {
    "id": "cmp-189",
    "topic": "Stacks & queues",
    "mainRow": "207",
    "advRow": "275",
    "match": "Shared",
    "action": "Main",
    "title": "Convert Infix To Prefix Notation",
    "mainItemIds": [
      "track-main-item-134"
    ],
    "advItemId": "track-advance-item-191"
  },
  {
    "id": "cmp-190",
    "topic": "Stacks & queues",
    "mainRow": "211",
    "advRow": "279",
    "match": "Shared",
    "action": "Main",
    "title": "Next Greater Element",
    "mainItemIds": [
      "track-main-item-135"
    ],
    "advItemId": "track-advance-item-192"
  },
  {
    "id": "cmp-191",
    "topic": "Stacks & queues",
    "mainRow": "212",
    "advRow": "280",
    "match": "Shared",
    "action": "Main",
    "title": "Next Greater Element 2",
    "mainItemIds": [
      "track-main-item-136"
    ],
    "advItemId": "track-advance-item-193"
  },
  {
    "id": "cmp-192",
    "topic": "Stacks & queues",
    "advRow": "281",
    "match": "Extra",
    "action": "Later",
    "title": "Next Smaller Element",
    "advItemId": "track-advance-item-194"
  },
  {
    "id": "cmp-193",
    "topic": "Stacks & queues",
    "advRow": "282",
    "match": "Extra",
    "action": "Later",
    "title": "Trapping Rainwater",
    "advItemId": "track-advance-item-195"
  },
  {
    "id": "cmp-194",
    "topic": "Stacks & queues",
    "advRow": "283",
    "match": "Extra",
    "action": "Later",
    "title": "Sum of subarray minimum",
    "advItemId": "track-advance-item-196"
  },
  {
    "id": "cmp-195",
    "topic": "Stacks & queues",
    "mainRow": "213",
    "advRow": "284",
    "match": "Shared",
    "action": "Main",
    "title": "Asteroid Collision",
    "mainItemIds": [
      "track-main-item-137"
    ],
    "advItemId": "track-advance-item-197"
  },
  {
    "id": "cmp-196",
    "topic": "Stacks & queues",
    "advRow": "285",
    "match": "Extra",
    "action": "Later",
    "title": "Sum of subarray ranges",
    "advItemId": "track-advance-item-198"
  },
  {
    "id": "cmp-197",
    "topic": "Stacks & queues",
    "advRow": "286",
    "match": "Extra",
    "action": "Later",
    "title": "Remove k Digits",
    "advItemId": "track-advance-item-199"
  },
  {
    "id": "cmp-198",
    "topic": "Stacks & queues",
    "advRow": "287",
    "match": "Extra",
    "action": "Later",
    "title": "Largest rectangle in a histogram",
    "advItemId": "track-advance-item-200"
  },
  {
    "id": "cmp-199",
    "topic": "Stacks & queues",
    "advRow": "288",
    "match": "Extra",
    "action": "Later",
    "title": "Maximal Rectangles",
    "notes": "Same Maximal Rectangle link as Advanced 585.",
    "advItemId": "track-advance-item-201"
  },
  {
    "id": "cmp-200",
    "topic": "Stacks & queues",
    "advRow": "292",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 7,
    "title": "Sliding Window maximum",
    "notes": "Maintain a decreasing deque for each window.",
    "advItemId": "track-advance-item-202"
  },
  {
    "id": "cmp-201",
    "topic": "Stacks & queues",
    "advRow": "293",
    "match": "Extra",
    "action": "Later",
    "title": "Stock span problem",
    "advItemId": "track-advance-item-203"
  },
  {
    "id": "cmp-202",
    "topic": "Stacks & queues",
    "advRow": "294",
    "match": "Extra",
    "action": "Later",
    "title": "The Celebrity Problem",
    "advItemId": "track-advance-item-204"
  },
  {
    "id": "cmp-203",
    "topic": "Stacks & queues",
    "advRow": "295",
    "match": "Extra",
    "action": "Later",
    "title": "LRU cache",
    "advItemId": "track-advance-item-205"
  },
  {
    "id": "cmp-204",
    "topic": "Stacks & queues",
    "advRow": "296",
    "match": "Extra",
    "action": "Later",
    "title": "LFU cache",
    "advItemId": "track-advance-item-206"
  },
  {
    "id": "cmp-205",
    "topic": "Sliding window",
    "mainRow": "217",
    "advRow": "301",
    "match": "Shared",
    "action": "Main",
    "title": "Longest Substring Without Repeating Characters",
    "mainItemIds": [
      "track-main-item-138"
    ],
    "advItemId": "track-advance-item-207"
  },
  {
    "id": "cmp-206",
    "topic": "Sliding window",
    "mainRow": "218",
    "advRow": "302",
    "match": "Shared",
    "action": "Main",
    "title": "Max Consecutive Ones III",
    "mainItemIds": [
      "track-main-item-139"
    ],
    "advItemId": "track-advance-item-208"
  },
  {
    "id": "cmp-207",
    "topic": "Sliding window",
    "mainRow": "219",
    "advRow": "303",
    "match": "Shared",
    "action": "Main",
    "title": "Fruit Into Baskets",
    "mainItemIds": [
      "track-main-item-140"
    ],
    "advItemId": "track-advance-item-209"
  },
  {
    "id": "cmp-208",
    "topic": "Sliding window",
    "advRow": "304",
    "match": "Extra",
    "action": "Later",
    "title": "Binary subarray with sum",
    "advItemId": "track-advance-item-210"
  },
  {
    "id": "cmp-209",
    "topic": "Sliding window",
    "advRow": "305",
    "match": "Extra",
    "action": "Later",
    "title": "Count number of nice subarrays",
    "advItemId": "track-advance-item-211"
  },
  {
    "id": "cmp-210",
    "topic": "Sliding window",
    "advRow": "306",
    "match": "Extra",
    "action": "Later",
    "title": "Number of substring containing all three characters",
    "advItemId": "track-advance-item-212"
  },
  {
    "id": "cmp-211",
    "topic": "Sliding window",
    "mainRow": "220",
    "advRow": "307",
    "match": "Shared",
    "action": "Main",
    "title": "Maximum point you can obtain from cards",
    "mainItemIds": [
      "track-main-item-141"
    ],
    "advItemId": "track-advance-item-213"
  },
  {
    "id": "cmp-212",
    "topic": "Sliding window",
    "advRow": "311",
    "match": "Extra",
    "action": "Later",
    "title": "Longest Substring with At Most K Distinct Characters",
    "advItemId": "track-advance-item-214"
  },
  {
    "id": "cmp-213",
    "topic": "Sliding window",
    "advRow": "312",
    "match": "Extra",
    "action": "Later",
    "title": "Subarray with k different integers",
    "advItemId": "track-advance-item-215"
  },
  {
    "id": "cmp-214",
    "topic": "Heaps",
    "mainRow": "280",
    "advRow": "317",
    "match": "Shared",
    "action": "Main",
    "title": "Introduction to Priority Queues using Binary Heaps",
    "mainItemIds": [
      "track-main-item-176"
    ],
    "advItemId": "track-advance-item-216"
  },
  {
    "id": "cmp-215",
    "topic": "Heaps",
    "mainRow": "283–284",
    "advRow": "318",
    "match": "Shared",
    "action": "Main",
    "title": "Min Heap and Max Heap Implementation",
    "notes": "Main 283 and 284 teach min and max heaps separately.",
    "mainItemIds": [
      "track-main-item-179",
      "track-main-item-180"
    ],
    "advItemId": "track-advance-item-217"
  },
  {
    "id": "cmp-216",
    "topic": "Heaps",
    "mainRow": "286",
    "advRow": "319",
    "match": "Shared",
    "action": "Main",
    "title": "Convert min Heap to max Heap",
    "mainItemIds": [
      "track-main-item-182"
    ],
    "advItemId": "track-advance-item-218"
  },
  {
    "id": "cmp-217",
    "topic": "Heaps",
    "mainRow": "290",
    "advRow": "323",
    "match": "Shared",
    "action": "Main",
    "title": "Kth largest element in an array [use priority queue]",
    "mainItemIds": [
      "track-main-item-183"
    ],
    "advItemId": "track-advance-item-219"
  },
  {
    "id": "cmp-218",
    "topic": "Heaps",
    "mainRow": "291",
    "advRow": "324",
    "match": "Shared",
    "action": "Main",
    "title": "Kth smallest element in an array [use priority queue]",
    "mainItemIds": [
      "track-main-item-184"
    ],
    "advItemId": "track-advance-item-220"
  },
  {
    "id": "cmp-219",
    "topic": "Heaps",
    "mainRow": "292",
    "advRow": "325",
    "match": "Shared",
    "action": "Main",
    "title": "Merge M sorted Lists",
    "mainItemIds": [
      "track-main-item-185"
    ],
    "advItemId": "track-advance-item-221"
  },
  {
    "id": "cmp-220",
    "topic": "Heaps",
    "mainRow": "293",
    "advRow": "326",
    "match": "Shared",
    "action": "Main",
    "title": "Replace each array element by its corresponding rank",
    "mainItemIds": [
      "track-main-item-186"
    ],
    "advItemId": "track-advance-item-222"
  },
  {
    "id": "cmp-221",
    "topic": "Heaps",
    "mainRow": "294",
    "advRow": "327",
    "match": "Shared",
    "action": "Main",
    "title": "Task Scheduler",
    "mainItemIds": [
      "track-main-item-187"
    ],
    "advItemId": "track-advance-item-223"
  },
  {
    "id": "cmp-222",
    "topic": "Heaps",
    "mainRow": "295",
    "advRow": "328",
    "match": "Shared",
    "action": "Main",
    "title": "Hands of Straights",
    "mainItemIds": [
      "track-main-item-188"
    ],
    "advItemId": "track-advance-item-224"
  },
  {
    "id": "cmp-223",
    "topic": "Heaps",
    "advRow": "332",
    "match": "Extra",
    "action": "Later",
    "title": "Design twitter",
    "advItemId": "track-advance-item-225"
  },
  {
    "id": "cmp-224",
    "topic": "Heaps",
    "advRow": "333",
    "match": "Extra",
    "action": "Later",
    "title": "Connect `n` ropes with minimal cost",
    "notes": "Link points to Rod Cutting. Use the ropes problem title to find practice.",
    "advItemId": "track-advance-item-226"
  },
  {
    "id": "cmp-225",
    "topic": "Heaps",
    "advRow": "334",
    "match": "Extra",
    "action": "Later",
    "title": "Kth largest element in a stream of running integers",
    "advItemId": "track-advance-item-227"
  },
  {
    "id": "cmp-226",
    "topic": "Heaps",
    "advRow": "335",
    "match": "Extra",
    "action": "Later",
    "title": "Maximum Sum Combination",
    "advItemId": "track-advance-item-228"
  },
  {
    "id": "cmp-227",
    "topic": "Heaps",
    "advRow": "336",
    "match": "Extra",
    "action": "Later",
    "title": "Find Median from Data Stream",
    "advItemId": "track-advance-item-229"
  },
  {
    "id": "cmp-228",
    "topic": "Heaps",
    "advRow": "337",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 8,
    "title": "K most frequent elements",
    "notes": "Combine frequency counting with top-K selection.",
    "advItemId": "track-advance-item-230"
  },
  {
    "id": "cmp-229",
    "topic": "Greedy",
    "mainRow": "225",
    "advRow": "342",
    "match": "Shared",
    "action": "Main",
    "title": "Assign Cookies",
    "mainItemIds": [
      "track-main-item-142"
    ],
    "advItemId": "track-advance-item-231"
  },
  {
    "id": "cmp-230",
    "topic": "Greedy",
    "mainRow": "226",
    "advRow": "343",
    "match": "Shared",
    "action": "Main",
    "title": "Fractional Knapsack Problem",
    "mainItemIds": [
      "track-main-item-143"
    ],
    "advItemId": "track-advance-item-232"
  },
  {
    "id": "cmp-231",
    "topic": "Greedy",
    "mainRow": "227",
    "advRow": "344",
    "match": "Shared",
    "action": "Main",
    "title": "Greedy algorithm to find minimum number of coins",
    "mainItemIds": [
      "track-main-item-144"
    ],
    "advItemId": "track-advance-item-233"
  },
  {
    "id": "cmp-232",
    "topic": "Greedy",
    "mainRow": "228",
    "advRow": "345",
    "match": "Shared",
    "action": "Main",
    "title": "Lemonade Change",
    "mainItemIds": [
      "track-main-item-145"
    ],
    "advItemId": "track-advance-item-234"
  },
  {
    "id": "cmp-233",
    "topic": "Greedy",
    "advRow": "346",
    "match": "Extra",
    "action": "Later",
    "title": "Valid Paranthesis Checker",
    "notes": "Wildcard parentheses. Main 198 covers ordinary balanced brackets.",
    "advItemId": "track-advance-item-235"
  },
  {
    "id": "cmp-234",
    "topic": "Greedy",
    "mainRow": "232",
    "advRow": "350",
    "match": "Shared",
    "action": "Main",
    "title": "N meetings in one room",
    "mainItemIds": [
      "track-main-item-146"
    ],
    "advItemId": "track-advance-item-236"
  },
  {
    "id": "cmp-235",
    "topic": "Greedy",
    "mainRow": "233",
    "advRow": "351",
    "match": "Shared",
    "action": "Main",
    "title": "Jump Game",
    "mainItemIds": [
      "track-main-item-147"
    ],
    "advItemId": "track-advance-item-237"
  },
  {
    "id": "cmp-236",
    "topic": "Greedy",
    "mainRow": "234",
    "advRow": "352",
    "match": "Shared",
    "action": "Main",
    "title": "Jump Game 2",
    "mainItemIds": [
      "track-main-item-148"
    ],
    "advItemId": "track-advance-item-238"
  },
  {
    "id": "cmp-237",
    "topic": "Greedy",
    "mainRow": "235",
    "advRow": "353",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum number of platforms required for a railway",
    "mainItemIds": [
      "track-main-item-149"
    ],
    "advItemId": "track-advance-item-239"
  },
  {
    "id": "cmp-238",
    "topic": "Greedy",
    "advRow": "354",
    "match": "Extra",
    "action": "Later",
    "title": "Job sequencing Problem",
    "advItemId": "track-advance-item-240"
  },
  {
    "id": "cmp-239",
    "topic": "Greedy",
    "advRow": "355",
    "match": "Extra",
    "action": "Later",
    "title": "Candy",
    "advItemId": "track-advance-item-241"
  },
  {
    "id": "cmp-240",
    "topic": "Greedy",
    "advRow": "356",
    "match": "Extra",
    "action": "Later",
    "title": "Program for Shortest Job First (or SJF) CPU Scheduling",
    "advItemId": "track-advance-item-242"
  },
  {
    "id": "cmp-241",
    "topic": "Greedy",
    "advRow": "357",
    "match": "Extra",
    "action": "Later",
    "title": "Program for Least Recently Used (LRU) Page Replacement Algorithm",
    "advItemId": "track-advance-item-243"
  },
  {
    "id": "cmp-242",
    "topic": "Greedy",
    "advRow": "358",
    "match": "Extra",
    "action": "Later",
    "title": "Insert Interval",
    "advItemId": "track-advance-item-244"
  },
  {
    "id": "cmp-243",
    "topic": "Greedy",
    "advRow": "359",
    "match": "Extra",
    "action": "Repeat",
    "title": "Merge Intervals",
    "notes": "Same Merge Intervals exercise as Advanced 80.",
    "advItemId": "track-advance-item-245"
  },
  {
    "id": "cmp-244",
    "topic": "Greedy",
    "advRow": "360",
    "match": "Extra",
    "action": "Later",
    "title": "Non-overlapping Intervals",
    "advItemId": "track-advance-item-246"
  },
  {
    "id": "cmp-245",
    "topic": "Binary trees",
    "mainRow": "240",
    "advRow": "365",
    "match": "Shared",
    "action": "Main",
    "title": "Introduction to Trees",
    "mainItemIds": [
      "track-main-item-150"
    ],
    "advItemId": "track-advance-item-247"
  },
  {
    "id": "cmp-246",
    "topic": "Binary trees",
    "mainRow": "241",
    "advRow": "366",
    "match": "Shared",
    "action": "Main",
    "title": "Create Binary Tree",
    "mainItemIds": [
      "track-main-item-151"
    ],
    "advItemId": "track-advance-item-248"
  },
  {
    "id": "cmp-247",
    "topic": "Binary trees",
    "mainRow": "242",
    "advRow": "367",
    "match": "Shared",
    "action": "Main",
    "title": "Binary Tree Traversals in Binary Tree",
    "mainItemIds": [
      "track-main-item-152"
    ],
    "advItemId": "track-advance-item-249"
  },
  {
    "id": "cmp-248",
    "topic": "Binary trees",
    "mainRow": "243",
    "advRow": "368",
    "match": "Shared",
    "action": "Main",
    "title": "Preorder Traversal of Binary Tree",
    "mainItemIds": [
      "track-main-item-153"
    ],
    "advItemId": "track-advance-item-250"
  },
  {
    "id": "cmp-249",
    "topic": "Binary trees",
    "mainRow": "244",
    "advRow": "369",
    "match": "Shared",
    "action": "Main",
    "title": "Inorder Traversal of Binary Tree",
    "mainItemIds": [
      "track-main-item-154"
    ],
    "advItemId": "track-advance-item-251"
  },
  {
    "id": "cmp-250",
    "topic": "Binary trees",
    "mainRow": "245",
    "advRow": "370",
    "match": "Shared",
    "action": "Main",
    "title": "Post-order Traversal of Binary Tree",
    "mainItemIds": [
      "track-main-item-155"
    ],
    "advItemId": "track-advance-item-252"
  },
  {
    "id": "cmp-251",
    "topic": "Binary trees",
    "mainRow": "246",
    "advRow": "371",
    "match": "Shared",
    "action": "Main",
    "title": "Level order Traversal / Level order traversal in spiral form",
    "mainItemIds": [
      "track-main-item-156"
    ],
    "advItemId": "track-advance-item-253"
  },
  {
    "id": "cmp-252",
    "topic": "Binary trees",
    "mainRow": "243",
    "advRow": "372",
    "match": "Variant",
    "action": "Later",
    "title": "Iterative Preorder Traversal of Binary Tree",
    "notes": "Main 243 covers preorder. Advanced specifies an iterative stack.",
    "mainItemIds": [
      "track-main-item-153"
    ],
    "advItemId": "track-advance-item-254"
  },
  {
    "id": "cmp-253",
    "topic": "Binary trees",
    "mainRow": "244",
    "advRow": "373",
    "match": "Variant",
    "action": "Later",
    "title": "Iterative Inorder Traversal of Binary Tree",
    "notes": "Main 244 covers inorder. Advanced specifies an iterative stack.",
    "mainItemIds": [
      "track-main-item-154"
    ],
    "advItemId": "track-advance-item-255"
  },
  {
    "id": "cmp-254",
    "topic": "Binary trees",
    "mainRow": "245",
    "advRow": "374",
    "match": "Variant",
    "action": "Later",
    "title": "Post-order Traversal of Binary Tree using 2 stack",
    "notes": "Main 245 covers postorder. This version uses two stacks.",
    "mainItemIds": [
      "track-main-item-155"
    ],
    "advItemId": "track-advance-item-256"
  },
  {
    "id": "cmp-255",
    "topic": "Binary trees",
    "mainRow": "245",
    "advRow": "375",
    "match": "Variant",
    "action": "Later",
    "title": "Post-order Traversal of Binary Tree using 1 stack",
    "notes": "Main 245 covers postorder. This version uses one stack.",
    "mainItemIds": [
      "track-main-item-155"
    ],
    "advItemId": "track-advance-item-257"
  },
  {
    "id": "cmp-256",
    "topic": "Binary trees",
    "mainRow": "242",
    "advRow": "376",
    "match": "Variant",
    "action": "Later",
    "title": "Preorder, Inorder, and Postorder Traversal in one Traversal",
    "notes": "Combines all three traversal orders in a single pass.",
    "mainItemIds": [
      "track-main-item-152"
    ],
    "advItemId": "track-advance-item-258"
  },
  {
    "id": "cmp-257",
    "topic": "Binary trees",
    "mainRow": "250",
    "advRow": "380",
    "match": "Shared",
    "action": "Main",
    "title": "Height of a Binary Tree",
    "mainItemIds": [
      "track-main-item-157"
    ],
    "advItemId": "track-advance-item-259"
  },
  {
    "id": "cmp-258",
    "topic": "Binary trees",
    "mainRow": "251",
    "advRow": "381",
    "match": "Shared",
    "action": "Main",
    "title": "Check if the Binary tree is height-balanced or not",
    "mainItemIds": [
      "track-main-item-158"
    ],
    "advItemId": "track-advance-item-260"
  },
  {
    "id": "cmp-259",
    "topic": "Binary trees",
    "mainRow": "252",
    "advRow": "382",
    "match": "Shared",
    "action": "Main",
    "title": "Diameter of Binary Tree",
    "mainItemIds": [
      "track-main-item-159"
    ],
    "advItemId": "track-advance-item-261"
  },
  {
    "id": "cmp-260",
    "topic": "Binary trees",
    "mainRow": "253",
    "advRow": "383",
    "match": "Shared",
    "action": "Main",
    "title": "Maximum path sum",
    "mainItemIds": [
      "track-main-item-160"
    ],
    "advItemId": "track-advance-item-262"
  },
  {
    "id": "cmp-261",
    "topic": "Binary trees",
    "advRow": "384",
    "match": "Extra",
    "action": "Later",
    "title": "Check if two trees are identical or not",
    "advItemId": "track-advance-item-263"
  },
  {
    "id": "cmp-262",
    "topic": "Binary trees",
    "advRow": "385",
    "match": "Extra",
    "action": "Later",
    "title": "Zig Zag Traversal of Binary Tree",
    "advItemId": "track-advance-item-264"
  },
  {
    "id": "cmp-263",
    "topic": "Binary trees",
    "advRow": "386",
    "match": "Extra",
    "action": "Later",
    "title": "Boundary Traversal of Binary Tree",
    "advItemId": "track-advance-item-265"
  },
  {
    "id": "cmp-264",
    "topic": "Binary trees",
    "advRow": "387",
    "match": "Extra",
    "action": "Later",
    "title": "Vertical Order Traversal of Binary Tree",
    "advItemId": "track-advance-item-266"
  },
  {
    "id": "cmp-265",
    "topic": "Binary trees",
    "mainRow": "254",
    "advRow": "388",
    "match": "Shared",
    "action": "Main",
    "title": "Top View of Binary Tree",
    "mainItemIds": [
      "track-main-item-161"
    ],
    "advItemId": "track-advance-item-267"
  },
  {
    "id": "cmp-266",
    "topic": "Binary trees",
    "mainRow": "255",
    "advRow": "389",
    "match": "Shared",
    "action": "Main",
    "title": "Bottom View of Binary Tree",
    "mainItemIds": [
      "track-main-item-162"
    ],
    "advItemId": "track-advance-item-268"
  },
  {
    "id": "cmp-267",
    "topic": "Binary trees",
    "mainRow": "256",
    "advRow": "390",
    "match": "Shared",
    "action": "Main",
    "title": "Right/Left View of Binary Tree",
    "mainItemIds": [
      "track-main-item-163"
    ],
    "advItemId": "track-advance-item-269"
  },
  {
    "id": "cmp-268",
    "topic": "Binary trees",
    "advRow": "391",
    "match": "Extra",
    "action": "Later",
    "title": "Symmetric Binary Tree",
    "advItemId": "track-advance-item-270"
  },
  {
    "id": "cmp-269",
    "topic": "Binary trees",
    "advRow": "395",
    "match": "Extra",
    "action": "Later",
    "title": "Root to Node Path in Binary Tree",
    "advItemId": "track-advance-item-271"
  },
  {
    "id": "cmp-270",
    "topic": "Binary trees",
    "advRow": "396",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 9,
    "title": "LCA in Binary Tree",
    "notes": "Find a common ancestor without the BST ordering rule.",
    "advItemId": "track-advance-item-272"
  },
  {
    "id": "cmp-271",
    "topic": "Binary trees",
    "advRow": "397",
    "match": "Extra",
    "action": "Later",
    "title": "Maximum width of a Binary Tree",
    "advItemId": "track-advance-item-273"
  },
  {
    "id": "cmp-272",
    "topic": "Binary trees",
    "advRow": "398",
    "match": "Extra",
    "action": "Later",
    "title": "Check for Children Sum Property",
    "advItemId": "track-advance-item-274"
  },
  {
    "id": "cmp-273",
    "topic": "Binary trees",
    "advRow": "399",
    "match": "Extra",
    "action": "Later",
    "title": "Print all the Nodes at a distance of K in a Binary Tree",
    "advItemId": "track-advance-item-275"
  },
  {
    "id": "cmp-274",
    "topic": "Binary trees",
    "advRow": "400",
    "match": "Extra",
    "action": "Later",
    "title": "Minimum time taken to BURN the Binary Tree from a Node",
    "advItemId": "track-advance-item-276"
  },
  {
    "id": "cmp-275",
    "topic": "Binary trees",
    "advRow": "401",
    "match": "Extra",
    "action": "Later",
    "title": "Count total Nodes in a COMPLETE Binary Tree",
    "advItemId": "track-advance-item-277"
  },
  {
    "id": "cmp-276",
    "topic": "Binary trees",
    "advRow": "402",
    "match": "Extra",
    "action": "Later",
    "title": "Requirements needed to construct a Unique Binary Tree",
    "advItemId": "track-advance-item-278"
  },
  {
    "id": "cmp-277",
    "topic": "Binary trees",
    "advRow": "403",
    "match": "Extra",
    "action": "Later",
    "title": "Construct Binary Tree from inorder and preorder",
    "advItemId": "track-advance-item-279"
  },
  {
    "id": "cmp-278",
    "topic": "Binary trees",
    "advRow": "404",
    "match": "Extra",
    "action": "Later",
    "title": "Construct the Binary Tree from Postorder and Inorder Traversal",
    "advItemId": "track-advance-item-280"
  },
  {
    "id": "cmp-279",
    "topic": "Binary trees",
    "advRow": "405",
    "match": "Extra",
    "action": "Later",
    "title": "Serialize and deserialize Binary Tree",
    "advItemId": "track-advance-item-281"
  },
  {
    "id": "cmp-280",
    "topic": "Binary trees",
    "mainRow": "271",
    "advRow": "406",
    "match": "Shared",
    "action": "Main",
    "title": "Morris Preorder Traversal of a Binary Tree",
    "notes": "Main 271 combines both Morris traversals.",
    "mainItemIds": [
      "track-main-item-171"
    ],
    "advItemId": "track-advance-item-282"
  },
  {
    "id": "cmp-281",
    "topic": "Binary trees",
    "mainRow": "271",
    "advRow": "407",
    "match": "Shared",
    "action": "Main",
    "title": "Morris Inorder Traversal of a Binary Tree",
    "notes": "Main 271 combines both Morris traversals.",
    "mainItemIds": [
      "track-main-item-171"
    ],
    "advItemId": "track-advance-item-283"
  },
  {
    "id": "cmp-282",
    "topic": "Binary trees",
    "advRow": "408",
    "match": "Extra",
    "action": "Later",
    "title": "Flatten Binary Tree to LinkedList",
    "advItemId": "track-advance-item-284"
  },
  {
    "id": "cmp-283",
    "topic": "BST",
    "mainRow": "261",
    "advRow": "413",
    "match": "Shared",
    "action": "Main",
    "title": "Introduction to Binary Search Tree",
    "mainItemIds": [
      "track-main-item-164"
    ],
    "advItemId": "track-advance-item-285"
  },
  {
    "id": "cmp-284",
    "topic": "BST",
    "mainRow": "262",
    "advRow": "414",
    "match": "Shared",
    "action": "Main",
    "title": "Search in a Binary Search Tree",
    "mainItemIds": [
      "track-main-item-165"
    ],
    "advItemId": "track-advance-item-286"
  },
  {
    "id": "cmp-285",
    "topic": "BST",
    "mainRow": "263",
    "advRow": "415",
    "match": "Shared",
    "action": "Main",
    "title": "Find Min/Max in BST",
    "mainItemIds": [
      "track-main-item-166"
    ],
    "advItemId": "track-advance-item-287"
  },
  {
    "id": "cmp-286",
    "topic": "BST",
    "mainRow": "267",
    "advRow": "419",
    "match": "Shared",
    "action": "Main",
    "title": "Ceil in a Binary Search Tree",
    "mainItemIds": [
      "track-main-item-167"
    ],
    "advItemId": "track-advance-item-288"
  },
  {
    "id": "cmp-287",
    "topic": "BST",
    "mainRow": "268",
    "advRow": "420",
    "match": "Shared",
    "action": "Main",
    "title": "Floor in a Binary Search Tree",
    "mainItemIds": [
      "track-main-item-168"
    ],
    "advItemId": "track-advance-item-289"
  },
  {
    "id": "cmp-288",
    "topic": "BST",
    "mainRow": "269",
    "advRow": "421",
    "match": "Shared",
    "action": "Main",
    "title": "Insert a given Node in Binary Search Tree",
    "mainItemIds": [
      "track-main-item-169"
    ],
    "advItemId": "track-advance-item-290"
  },
  {
    "id": "cmp-289",
    "topic": "BST",
    "mainRow": "270",
    "advRow": "422",
    "match": "Shared",
    "action": "Main",
    "title": "Delete a Node in Binary Search Tree",
    "mainItemIds": [
      "track-main-item-170"
    ],
    "advItemId": "track-advance-item-291"
  },
  {
    "id": "cmp-290",
    "topic": "BST",
    "mainRow": "272",
    "advRow": "423",
    "match": "Shared",
    "action": "Main",
    "title": "Find K-th smallest/largest element in BST",
    "mainItemIds": [
      "track-main-item-172"
    ],
    "advItemId": "track-advance-item-292"
  },
  {
    "id": "cmp-291",
    "topic": "BST",
    "mainRow": "273",
    "advRow": "424",
    "match": "Shared",
    "action": "Main",
    "title": "Check if a tree is a BST or BT",
    "mainItemIds": [
      "track-main-item-173"
    ],
    "advItemId": "track-advance-item-293"
  },
  {
    "id": "cmp-292",
    "topic": "BST",
    "mainRow": "274",
    "advRow": "425",
    "match": "Shared",
    "action": "Main",
    "title": "LCA in Binary Search Tree",
    "mainItemIds": [
      "track-main-item-174"
    ],
    "advItemId": "track-advance-item-294"
  },
  {
    "id": "cmp-293",
    "topic": "BST",
    "mainRow": "275",
    "advRow": "426",
    "match": "Shared",
    "action": "Main",
    "title": "Inorder Successor/Predecessor in BST",
    "mainItemIds": [
      "track-main-item-175"
    ],
    "advItemId": "track-advance-item-295"
  },
  {
    "id": "cmp-294",
    "topic": "BST",
    "advRow": "427",
    "match": "Extra",
    "action": "Later",
    "title": "Merge 2 BST's",
    "advItemId": "track-advance-item-296"
  },
  {
    "id": "cmp-295",
    "topic": "BST",
    "advRow": "428",
    "match": "Extra",
    "action": "Later",
    "title": "Two Sum In BST | Check if there exists a pair with Sum K",
    "advItemId": "track-advance-item-297"
  },
  {
    "id": "cmp-296",
    "topic": "BST",
    "advRow": "429",
    "match": "Extra",
    "action": "Later",
    "title": "Recover BST | Correct BST with two nodes swapped",
    "advItemId": "track-advance-item-298"
  },
  {
    "id": "cmp-297",
    "topic": "BST",
    "advRow": "430",
    "match": "Extra",
    "action": "Later",
    "title": "Largest BST in Binary Tree",
    "advItemId": "track-advance-item-299"
  },
  {
    "id": "cmp-298",
    "topic": "Graphs",
    "mainRow": "300",
    "advRow": "435",
    "match": "Shared",
    "action": "Main",
    "title": "Graph and Types",
    "mainItemIds": [
      "track-main-item-189"
    ],
    "advItemId": "track-advance-item-300"
  },
  {
    "id": "cmp-299",
    "topic": "Graphs",
    "mainRow": "301",
    "advRow": "436",
    "match": "Shared",
    "action": "Main",
    "title": "Graph Representation",
    "mainItemIds": [
      "track-main-item-190"
    ],
    "advItemId": "track-advance-item-301"
  },
  {
    "id": "cmp-300",
    "topic": "Graphs",
    "mainRow": "302",
    "advRow": "437",
    "match": "Shared",
    "action": "Main",
    "title": "Connected Components",
    "mainItemIds": [
      "track-main-item-191"
    ],
    "advItemId": "track-advance-item-302"
  },
  {
    "id": "cmp-301",
    "topic": "Graphs",
    "mainRow": "303",
    "advRow": "438",
    "match": "Shared",
    "action": "Main",
    "title": "BFS",
    "mainItemIds": [
      "track-main-item-192"
    ],
    "advItemId": "track-advance-item-303"
  },
  {
    "id": "cmp-302",
    "topic": "Graphs",
    "mainRow": "304",
    "advRow": "439",
    "match": "Shared",
    "action": "Main",
    "title": "DFS",
    "mainItemIds": [
      "track-main-item-193"
    ],
    "advItemId": "track-advance-item-304"
  },
  {
    "id": "cmp-303",
    "topic": "Graphs",
    "mainRow": "356",
    "advRow": "443",
    "match": "Shared",
    "action": "Main",
    "title": "Number of provinces",
    "notes": "Number of Provinces also appears at Advanced 444.",
    "mainItemIds": [
      "track-main-item-234"
    ],
    "advItemId": "track-advance-item-305"
  },
  {
    "id": "cmp-304",
    "topic": "Graphs",
    "mainRow": "356",
    "advRow": "444",
    "match": "Shared",
    "action": "Main",
    "title": "Connected Components Problem in Matrix",
    "notes": "The linked exercise is Number of Provinces, also at Advanced 443.",
    "mainItemIds": [
      "track-main-item-234"
    ],
    "advItemId": "track-advance-item-306"
  },
  {
    "id": "cmp-305",
    "topic": "Graphs",
    "mainRow": "307",
    "advRow": "445",
    "match": "Shared",
    "action": "Main",
    "title": "Rotten Oranges",
    "mainItemIds": [
      "track-main-item-194"
    ],
    "advItemId": "track-advance-item-307"
  },
  {
    "id": "cmp-306",
    "topic": "Graphs",
    "mainRow": "308",
    "advRow": "446",
    "match": "Shared",
    "action": "Main",
    "title": "Flood fill",
    "mainItemIds": [
      "track-main-item-195"
    ],
    "advItemId": "track-advance-item-308"
  },
  {
    "id": "cmp-307",
    "topic": "Graphs",
    "mainRow": "309",
    "advRow": "447",
    "match": "Shared",
    "action": "Main",
    "title": "Cycle Detection in undirected Graph (bfs)",
    "mainItemIds": [
      "track-main-item-196"
    ],
    "advItemId": "track-advance-item-309"
  },
  {
    "id": "cmp-308",
    "topic": "Graphs",
    "mainRow": "310",
    "advRow": "448",
    "match": "Shared",
    "action": "Main",
    "title": "Cycle Detection in undirected Graph (dfs)",
    "mainItemIds": [
      "track-main-item-197"
    ],
    "advItemId": "track-advance-item-310"
  },
  {
    "id": "cmp-309",
    "topic": "Graphs",
    "mainRow": "311",
    "advRow": "449",
    "match": "Shared",
    "action": "Main",
    "title": "0/1 Matrix (Bfs Problem)",
    "mainItemIds": [
      "track-main-item-198"
    ],
    "advItemId": "track-advance-item-311"
  },
  {
    "id": "cmp-310",
    "topic": "Graphs",
    "mainRow": "312",
    "advRow": "450",
    "match": "Shared",
    "action": "Main",
    "title": "Surrounded Regions (dfs)",
    "mainItemIds": [
      "track-main-item-199"
    ],
    "advItemId": "track-advance-item-312"
  },
  {
    "id": "cmp-311",
    "topic": "Graphs",
    "mainRow": "313",
    "advRow": "451",
    "match": "Shared",
    "action": "Main",
    "title": "Number of Enclaves [flood fill implementation - multisource]",
    "mainItemIds": [
      "track-main-item-200"
    ],
    "advItemId": "track-advance-item-313"
  },
  {
    "id": "cmp-312",
    "topic": "Graphs",
    "mainRow": "314",
    "advRow": "452",
    "match": "Shared",
    "action": "Main",
    "title": "Word ladder - 1",
    "mainItemIds": [
      "track-main-item-201"
    ],
    "advItemId": "track-advance-item-314"
  },
  {
    "id": "cmp-313",
    "topic": "Graphs",
    "mainRow": "315",
    "advRow": "453",
    "match": "Shared",
    "action": "Main",
    "title": "Word ladder - 2",
    "mainItemIds": [
      "track-main-item-202"
    ],
    "advItemId": "track-advance-item-315"
  },
  {
    "id": "cmp-314",
    "topic": "Graphs",
    "mainRow": "317",
    "advRow": "454",
    "match": "Variant",
    "action": "Later",
    "title": "Number of Distinct Islands [dfs multisource]",
    "notes": "The Advanced link is Distinct Islands II, which adds rotations and reflections.",
    "mainItemIds": [
      "track-main-item-204"
    ],
    "advItemId": "track-advance-item-316"
  },
  {
    "id": "cmp-315",
    "topic": "Graphs",
    "mainRow": "318",
    "advRow": "455",
    "match": "Shared",
    "action": "Main",
    "title": "Bipartite Graph (DFS)",
    "mainItemIds": [
      "track-main-item-205"
    ],
    "advItemId": "track-advance-item-317"
  },
  {
    "id": "cmp-316",
    "topic": "Graphs",
    "mainRow": "319",
    "advRow": "456",
    "match": "Shared",
    "action": "Main",
    "title": "Cycle Detection in Directed Graph (DFS)",
    "mainItemIds": [
      "track-main-item-206"
    ],
    "advItemId": "track-advance-item-318"
  },
  {
    "id": "cmp-317",
    "topic": "Graphs",
    "mainRow": "323",
    "advRow": "460",
    "match": "Shared",
    "action": "Main",
    "title": "Topo Sort",
    "mainItemIds": [
      "track-main-item-207"
    ],
    "advItemId": "track-advance-item-319"
  },
  {
    "id": "cmp-318",
    "topic": "Graphs",
    "mainRow": "324",
    "advRow": "461",
    "match": "Shared",
    "action": "Main",
    "title": "Kahn's Algorithm",
    "mainItemIds": [
      "track-main-item-208"
    ],
    "advItemId": "track-advance-item-320"
  },
  {
    "id": "cmp-319",
    "topic": "Graphs",
    "mainRow": "325",
    "advRow": "462",
    "match": "Shared",
    "action": "Main",
    "title": "Cycle Detection in Directed Graph (BFS)",
    "mainItemIds": [
      "track-main-item-209"
    ],
    "advItemId": "track-advance-item-321"
  },
  {
    "id": "cmp-320",
    "topic": "Graphs",
    "mainRow": "326",
    "advRow": "463",
    "match": "Shared",
    "action": "Main",
    "title": "Course Schedule - I",
    "mainItemIds": [
      "track-main-item-210"
    ],
    "advItemId": "track-advance-item-322"
  },
  {
    "id": "cmp-321",
    "topic": "Graphs",
    "mainRow": "327",
    "advRow": "464",
    "match": "Shared",
    "action": "Main",
    "title": "Course Schedule - II",
    "mainItemIds": [
      "track-main-item-211"
    ],
    "advItemId": "track-advance-item-323"
  },
  {
    "id": "cmp-322",
    "topic": "Graphs",
    "mainRow": "328–329",
    "advRow": "465",
    "match": "Shared",
    "action": "Main",
    "title": "Find eventual safe states",
    "notes": "Main 328 and 329 split the same exercise into BFS and DFS.",
    "mainItemIds": [
      "track-main-item-212",
      "track-main-item-213"
    ],
    "advItemId": "track-advance-item-324"
  },
  {
    "id": "cmp-323",
    "topic": "Graphs",
    "mainRow": "330",
    "advRow": "466",
    "match": "Shared",
    "action": "Main",
    "title": "Alien dictionary",
    "mainItemIds": [
      "track-main-item-214"
    ],
    "advItemId": "track-advance-item-325"
  },
  {
    "id": "cmp-324",
    "topic": "Graphs",
    "mainRow": "334",
    "advRow": "470",
    "match": "Shared",
    "action": "Main",
    "title": "Shortest Path in UG with unit weights",
    "mainItemIds": [
      "track-main-item-215"
    ],
    "advItemId": "track-advance-item-326"
  },
  {
    "id": "cmp-325",
    "topic": "Graphs",
    "mainRow": "335",
    "advRow": "471",
    "match": "Shared",
    "action": "Main",
    "title": "Shortest Path in DAG",
    "mainItemIds": [
      "track-main-item-216"
    ],
    "advItemId": "track-advance-item-327"
  },
  {
    "id": "cmp-326",
    "topic": "Graphs",
    "mainRow": "336–337",
    "advRow": "472",
    "match": "Shared",
    "action": "Main",
    "title": "Djisktra's Algorithm",
    "notes": "Main 336 and 337 separate priority-queue and set implementations.",
    "mainItemIds": [
      "track-main-item-217",
      "track-main-item-218"
    ],
    "advItemId": "track-advance-item-328"
  },
  {
    "id": "cmp-327",
    "topic": "Graphs",
    "mainRow": "338",
    "advRow": "473",
    "match": "Shared",
    "action": "Main",
    "title": "Why priority Queue is used in Djisktra's Algorithm",
    "mainItemIds": [
      "track-main-item-219"
    ],
    "advItemId": "track-advance-item-329"
  },
  {
    "id": "cmp-328",
    "topic": "Graphs",
    "mainRow": "340",
    "advRow": "474",
    "match": "Shared",
    "action": "Main",
    "title": "Shortest path in a binary maze",
    "mainItemIds": [
      "track-main-item-221"
    ],
    "advItemId": "track-advance-item-330"
  },
  {
    "id": "cmp-329",
    "topic": "Graphs",
    "mainRow": "341",
    "advRow": "475",
    "match": "Shared",
    "action": "Main",
    "title": "Path with minimum effort",
    "mainItemIds": [
      "track-main-item-222"
    ],
    "advItemId": "track-advance-item-331"
  },
  {
    "id": "cmp-330",
    "topic": "Graphs",
    "mainRow": "342",
    "advRow": "476",
    "match": "Shared",
    "action": "Main",
    "title": "Cheapest flights within k stops",
    "mainItemIds": [
      "track-main-item-223"
    ],
    "advItemId": "track-advance-item-332"
  },
  {
    "id": "cmp-331",
    "topic": "Graphs",
    "advRow": "477",
    "match": "Extra",
    "action": "Later",
    "title": "Network Delay time",
    "advItemId": "track-advance-item-333"
  },
  {
    "id": "cmp-332",
    "topic": "Graphs",
    "mainRow": "344",
    "advRow": "478",
    "match": "Shared",
    "action": "Main",
    "title": "Number of ways to arrive at destination",
    "mainItemIds": [
      "track-main-item-225"
    ],
    "advItemId": "track-advance-item-334"
  },
  {
    "id": "cmp-333",
    "topic": "Graphs",
    "mainRow": "343",
    "advRow": "479",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum steps to reach end from start by performing multiplication and mod operations with array elements",
    "mainItemIds": [
      "track-main-item-224"
    ],
    "advItemId": "track-advance-item-335"
  },
  {
    "id": "cmp-334",
    "topic": "Graphs",
    "mainRow": "345",
    "advRow": "480",
    "match": "Shared",
    "action": "Main",
    "title": "Bellman Ford Algorithm",
    "mainItemIds": [
      "track-main-item-226"
    ],
    "advItemId": "track-advance-item-336"
  },
  {
    "id": "cmp-335",
    "topic": "Graphs",
    "mainRow": "346",
    "advRow": "481",
    "match": "Shared",
    "action": "Main",
    "title": "Floyd Warshal Algorithm",
    "mainItemIds": [
      "track-main-item-227"
    ],
    "advItemId": "track-advance-item-337"
  },
  {
    "id": "cmp-336",
    "topic": "Graphs",
    "mainRow": "347",
    "advRow": "482",
    "match": "Shared",
    "action": "Main",
    "title": "Find the city with the smallest number of neighbors in a threshold distance",
    "mainItemIds": [
      "track-main-item-228"
    ],
    "advItemId": "track-advance-item-338"
  },
  {
    "id": "cmp-337",
    "topic": "Graphs",
    "mainRow": "351",
    "advRow": "486",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum Spanning Tree",
    "mainItemIds": [
      "track-main-item-229"
    ],
    "advItemId": "track-advance-item-339"
  },
  {
    "id": "cmp-338",
    "topic": "Graphs",
    "mainRow": "352",
    "advRow": "487",
    "match": "Shared",
    "action": "Main",
    "title": "Prim's Algorithm",
    "mainItemIds": [
      "track-main-item-230"
    ],
    "advItemId": "track-advance-item-340"
  },
  {
    "id": "cmp-339",
    "topic": "Graphs",
    "mainRow": "353",
    "advRow": "488",
    "match": "Shared",
    "action": "Main",
    "title": "Disjoint Set [Union by Rank]",
    "mainItemIds": [
      "track-main-item-231"
    ],
    "advItemId": "track-advance-item-341"
  },
  {
    "id": "cmp-340",
    "topic": "Graphs",
    "mainRow": "354",
    "advRow": "489",
    "match": "Shared",
    "action": "Main",
    "title": "Disjoint Set [Union by Size]",
    "mainItemIds": [
      "track-main-item-232"
    ],
    "advItemId": "track-advance-item-342"
  },
  {
    "id": "cmp-341",
    "topic": "Graphs",
    "mainRow": "355",
    "advRow": "490",
    "match": "Shared",
    "action": "Main",
    "title": "Kruskal's Algorithm",
    "mainItemIds": [
      "track-main-item-233"
    ],
    "advItemId": "track-advance-item-343"
  },
  {
    "id": "cmp-342",
    "topic": "Graphs",
    "mainRow": "357",
    "advRow": "491",
    "match": "Shared",
    "action": "Main",
    "title": "Number of operations to make network connected",
    "mainItemIds": [
      "track-main-item-235"
    ],
    "advItemId": "track-advance-item-344"
  },
  {
    "id": "cmp-343",
    "topic": "Graphs",
    "advRow": "492",
    "match": "Extra",
    "action": "Later",
    "title": "Most stones removed with same rows or columns",
    "advItemId": "track-advance-item-345"
  },
  {
    "id": "cmp-344",
    "topic": "Graphs",
    "advRow": "493",
    "match": "Extra",
    "action": "Later",
    "title": "Accounts merge",
    "advItemId": "track-advance-item-346"
  },
  {
    "id": "cmp-345",
    "topic": "Graphs",
    "advRow": "494",
    "match": "Extra",
    "action": "Later",
    "title": "Number of island II",
    "advItemId": "track-advance-item-347"
  },
  {
    "id": "cmp-346",
    "topic": "Graphs",
    "advRow": "495",
    "match": "Extra",
    "action": "Later",
    "title": "Making a Large Island",
    "advItemId": "track-advance-item-348"
  },
  {
    "id": "cmp-347",
    "topic": "Graphs",
    "advRow": "496",
    "match": "Extra",
    "action": "Later",
    "title": "Swim in rising water",
    "advItemId": "track-advance-item-349"
  },
  {
    "id": "cmp-348",
    "topic": "Graphs",
    "advRow": "500",
    "match": "Extra",
    "action": "Later",
    "title": "Bridges in Graph",
    "advItemId": "track-advance-item-350"
  },
  {
    "id": "cmp-349",
    "topic": "Graphs",
    "advRow": "501",
    "match": "Extra",
    "action": "Later",
    "title": "Articulation Point",
    "advItemId": "track-advance-item-351"
  },
  {
    "id": "cmp-350",
    "topic": "Graphs",
    "advRow": "502",
    "match": "Extra",
    "action": "Later",
    "title": "Kosaraju's Algorithm",
    "advItemId": "track-advance-item-352"
  },
  {
    "id": "cmp-351",
    "topic": "Dynamic prog.",
    "mainRow": "362",
    "advRow": "507",
    "match": "Shared",
    "action": "Main",
    "title": "Dynamic Programming Introduction",
    "notes": "Same introductory DP topic. The two practice links differ.",
    "mainItemIds": [
      "track-main-item-236"
    ],
    "advItemId": "track-advance-item-353"
  },
  {
    "id": "cmp-352",
    "topic": "Dynamic prog.",
    "mainRow": "366",
    "advRow": "511",
    "match": "Shared",
    "action": "Main",
    "title": "Climbing Stars",
    "mainItemIds": [
      "track-main-item-237"
    ],
    "advItemId": "track-advance-item-354"
  },
  {
    "id": "cmp-353",
    "topic": "Dynamic prog.",
    "mainRow": "367",
    "advRow": "512",
    "match": "Shared",
    "action": "Main",
    "title": "Frog Jump",
    "mainItemIds": [
      "track-main-item-238"
    ],
    "advItemId": "track-advance-item-355"
  },
  {
    "id": "cmp-354",
    "topic": "Dynamic prog.",
    "advRow": "513",
    "match": "Extra",
    "action": "Later",
    "title": "Frog Jump with k distances",
    "advItemId": "track-advance-item-356"
  },
  {
    "id": "cmp-355",
    "topic": "Dynamic prog.",
    "mainRow": "368",
    "advRow": "514",
    "match": "Shared",
    "action": "Main",
    "title": "Maximum sum of non-adjacent elements",
    "mainItemIds": [
      "track-main-item-239"
    ],
    "advItemId": "track-advance-item-357"
  },
  {
    "id": "cmp-356",
    "topic": "Dynamic prog.",
    "mainRow": "369",
    "advRow": "515",
    "match": "Shared",
    "action": "Main",
    "title": "House Robber",
    "notes": "The linked problem is House Robber II, the circular version.",
    "mainItemIds": [
      "track-main-item-240"
    ],
    "advItemId": "track-advance-item-358"
  },
  {
    "id": "cmp-357",
    "topic": "Dynamic prog.",
    "mainRow": "373",
    "advRow": "519",
    "match": "Shared",
    "action": "Main",
    "title": "Ninja's Training",
    "mainItemIds": [
      "track-main-item-241"
    ],
    "advItemId": "track-advance-item-359"
  },
  {
    "id": "cmp-358",
    "topic": "Dynamic prog.",
    "mainRow": "374",
    "advRow": "520",
    "match": "Shared",
    "action": "Main",
    "title": "Grid Unique Paths : DP on Grids",
    "mainItemIds": [
      "track-main-item-242"
    ],
    "advItemId": "track-advance-item-360"
  },
  {
    "id": "cmp-359",
    "topic": "Dynamic prog.",
    "mainRow": "375",
    "advRow": "521",
    "match": "Shared",
    "action": "Main",
    "title": "Grid Unique Paths 2",
    "mainItemIds": [
      "track-main-item-243"
    ],
    "advItemId": "track-advance-item-361"
  },
  {
    "id": "cmp-360",
    "topic": "Dynamic prog.",
    "mainRow": "376",
    "advRow": "522",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum path sum in Grid",
    "mainItemIds": [
      "track-main-item-244"
    ],
    "advItemId": "track-advance-item-362"
  },
  {
    "id": "cmp-361",
    "topic": "Dynamic prog.",
    "mainRow": "377",
    "advRow": "523",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum path sum in Triangular Grid",
    "mainItemIds": [
      "track-main-item-245"
    ],
    "advItemId": "track-advance-item-363"
  },
  {
    "id": "cmp-362",
    "topic": "Dynamic prog.",
    "mainRow": "378",
    "advRow": "524",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum/Maximum Falling Path Sum",
    "mainItemIds": [
      "track-main-item-246"
    ],
    "advItemId": "track-advance-item-364"
  },
  {
    "id": "cmp-363",
    "topic": "Dynamic prog.",
    "mainRow": "379",
    "advRow": "525",
    "match": "Shared",
    "action": "Main",
    "title": "3-d DP : Ninja and his friends",
    "mainItemIds": [
      "track-main-item-247"
    ],
    "advItemId": "track-advance-item-365"
  },
  {
    "id": "cmp-364",
    "topic": "Dynamic prog.",
    "mainRow": "383",
    "advRow": "529",
    "match": "Shared",
    "action": "Main",
    "title": "Subset sum equal to target",
    "mainItemIds": [
      "track-main-item-248"
    ],
    "advItemId": "track-advance-item-366"
  },
  {
    "id": "cmp-365",
    "topic": "Dynamic prog.",
    "mainRow": "384",
    "advRow": "530",
    "match": "Shared",
    "action": "Main",
    "title": "Partition Equal Subset Sum",
    "mainItemIds": [
      "track-main-item-249"
    ],
    "advItemId": "track-advance-item-367"
  },
  {
    "id": "cmp-366",
    "topic": "Dynamic prog.",
    "mainRow": "385",
    "advRow": "531",
    "match": "Shared",
    "action": "Main",
    "title": "Partition Set Into 2 Subsets With Min Absolute Sum Diff",
    "mainItemIds": [
      "track-main-item-250"
    ],
    "advItemId": "track-advance-item-368"
  },
  {
    "id": "cmp-367",
    "topic": "Dynamic prog.",
    "mainRow": "386",
    "advRow": "532",
    "match": "Shared",
    "action": "Main",
    "title": "Count Subsets with Sum K",
    "mainItemIds": [
      "track-main-item-251"
    ],
    "advItemId": "track-advance-item-369"
  },
  {
    "id": "cmp-368",
    "topic": "Dynamic prog.",
    "mainRow": "387",
    "advRow": "533",
    "match": "Shared",
    "action": "Main",
    "title": "Count Partitions with Given Difference",
    "mainItemIds": [
      "track-main-item-252"
    ],
    "advItemId": "track-advance-item-370"
  },
  {
    "id": "cmp-369",
    "topic": "Dynamic prog.",
    "mainRow": "388",
    "advRow": "534",
    "match": "Shared",
    "action": "Main",
    "title": "0/1 Knapsack",
    "mainItemIds": [
      "track-main-item-253"
    ],
    "advItemId": "track-advance-item-371"
  },
  {
    "id": "cmp-370",
    "topic": "Dynamic prog.",
    "advRow": "535",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 10,
    "title": "Minimum Coins",
    "notes": "Model the smallest number of coins as a DP state.",
    "advItemId": "track-advance-item-372"
  },
  {
    "id": "cmp-371",
    "topic": "Dynamic prog.",
    "advRow": "536",
    "match": "Extra",
    "action": "Later",
    "title": "Target Sum",
    "advItemId": "track-advance-item-373"
  },
  {
    "id": "cmp-372",
    "topic": "Dynamic prog.",
    "advRow": "537",
    "match": "Extra",
    "action": "Later",
    "title": "Coin Change 2",
    "advItemId": "track-advance-item-374"
  },
  {
    "id": "cmp-373",
    "topic": "Dynamic prog.",
    "advRow": "538",
    "match": "Extra",
    "action": "Later",
    "title": "Unbounded Knapsack",
    "advItemId": "track-advance-item-375"
  },
  {
    "id": "cmp-374",
    "topic": "Dynamic prog.",
    "advRow": "539",
    "match": "Extra",
    "action": "Later",
    "title": "Rod Cutting Problem",
    "advItemId": "track-advance-item-376"
  },
  {
    "id": "cmp-375",
    "topic": "Dynamic prog.",
    "mainRow": "392",
    "advRow": "543",
    "match": "Shared",
    "action": "Main",
    "title": "Longest Common Subsequence",
    "mainItemIds": [
      "track-main-item-254"
    ],
    "advItemId": "track-advance-item-377"
  },
  {
    "id": "cmp-376",
    "topic": "Dynamic prog.",
    "mainRow": "393",
    "advRow": "544",
    "match": "Shared",
    "action": "Main",
    "title": "Print Longest Common Subsequence",
    "mainItemIds": [
      "track-main-item-255"
    ],
    "advItemId": "track-advance-item-378"
  },
  {
    "id": "cmp-377",
    "topic": "Dynamic prog.",
    "mainRow": "394",
    "advRow": "545",
    "match": "Shared",
    "action": "Main",
    "title": "Longest Common Substring",
    "mainItemIds": [
      "track-main-item-256"
    ],
    "advItemId": "track-advance-item-379"
  },
  {
    "id": "cmp-378",
    "topic": "Dynamic prog.",
    "mainRow": "395",
    "advRow": "546",
    "match": "Shared",
    "action": "Main",
    "title": "Longest Palindromic Subsequence",
    "mainItemIds": [
      "track-main-item-257"
    ],
    "advItemId": "track-advance-item-380"
  },
  {
    "id": "cmp-379",
    "topic": "Dynamic prog.",
    "mainRow": "396",
    "advRow": "547",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum insertions to make string palindrome",
    "mainItemIds": [
      "track-main-item-258"
    ],
    "advItemId": "track-advance-item-381"
  },
  {
    "id": "cmp-380",
    "topic": "Dynamic prog.",
    "mainRow": "397",
    "advRow": "548",
    "match": "Shared",
    "action": "Main",
    "title": "Minimum Insertions/Deletions to Convert String",
    "mainItemIds": [
      "track-main-item-259"
    ],
    "advItemId": "track-advance-item-382"
  },
  {
    "id": "cmp-381",
    "topic": "Dynamic prog.",
    "advRow": "549",
    "match": "Extra",
    "action": "Later",
    "title": "Shortest Common Supersequence",
    "advItemId": "track-advance-item-383"
  },
  {
    "id": "cmp-382",
    "topic": "Dynamic prog.",
    "advRow": "550",
    "match": "Extra",
    "action": "Later",
    "title": "Distinct Subsequences",
    "advItemId": "track-advance-item-384"
  },
  {
    "id": "cmp-383",
    "topic": "Dynamic prog.",
    "advRow": "551",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 11,
    "title": "Edit Distance",
    "notes": "Compare two string prefixes using insert, delete and replace.",
    "advItemId": "track-advance-item-385"
  },
  {
    "id": "cmp-384",
    "topic": "Dynamic prog.",
    "advRow": "552",
    "match": "Extra",
    "action": "Later",
    "title": "Wildcard Matching",
    "advItemId": "track-advance-item-386"
  },
  {
    "id": "cmp-385",
    "topic": "Dynamic prog.",
    "mainRow": "401",
    "advRow": "556",
    "match": "Shared",
    "action": "Main",
    "title": "Best Time to Buy and Sell Stock",
    "mainItemIds": [
      "track-main-item-260"
    ],
    "advItemId": "track-advance-item-387"
  },
  {
    "id": "cmp-386",
    "topic": "Dynamic prog.",
    "mainRow": "402",
    "advRow": "557",
    "match": "Shared",
    "action": "Main",
    "title": "Buy and Sell Stock - II",
    "mainItemIds": [
      "track-main-item-261"
    ],
    "advItemId": "track-advance-item-388"
  },
  {
    "id": "cmp-387",
    "topic": "Dynamic prog.",
    "mainRow": "403",
    "advRow": "558",
    "match": "Shared",
    "action": "Main",
    "title": "Buy and Sell Stocks III",
    "mainItemIds": [
      "track-main-item-262"
    ],
    "advItemId": "track-advance-item-389"
  },
  {
    "id": "cmp-388",
    "topic": "Dynamic prog.",
    "mainRow": "404",
    "advRow": "559",
    "match": "Shared",
    "action": "Main",
    "title": "Buy and Stock Sell IV",
    "mainItemIds": [
      "track-main-item-263"
    ],
    "advItemId": "track-advance-item-390"
  },
  {
    "id": "cmp-389",
    "topic": "Dynamic prog.",
    "advRow": "560",
    "match": "Extra",
    "action": "Later",
    "title": "Buy and Sell Stocks With Cooldown",
    "advItemId": "track-advance-item-391"
  },
  {
    "id": "cmp-390",
    "topic": "Dynamic prog.",
    "advRow": "561",
    "match": "Extra",
    "action": "Later",
    "title": "Buy and Sell Stocks With Transaction Fee",
    "advItemId": "track-advance-item-392"
  },
  {
    "id": "cmp-391",
    "topic": "Dynamic prog.",
    "advRow": "565",
    "match": "Extra",
    "action": "Pick",
    "pickNumber": 12,
    "title": "Longest Increasing Subsequence",
    "notes": "Compare quadratic DP with binary search on subsequence tails. See also 567.",
    "advItemId": "track-advance-item-393"
  },
  {
    "id": "cmp-392",
    "topic": "Dynamic prog.",
    "advRow": "566",
    "match": "Extra",
    "action": "Later",
    "title": "Printing Longest Increasing Subsequence",
    "advItemId": "track-advance-item-394"
  },
  {
    "id": "cmp-393",
    "topic": "Dynamic prog.",
    "advRow": "567",
    "match": "Extra",
    "action": "Repeat",
    "title": "Longest Increasing Subsequence",
    "notes": "Second LIS listing, on GFG. Try a faster method for a second pass.",
    "advItemId": "track-advance-item-395"
  },
  {
    "id": "cmp-394",
    "topic": "Dynamic prog.",
    "advRow": "568",
    "match": "Extra",
    "action": "Later",
    "title": "Largest Divisible Subset",
    "advItemId": "track-advance-item-396"
  },
  {
    "id": "cmp-395",
    "topic": "Dynamic prog.",
    "advRow": "569",
    "match": "Extra",
    "action": "Later",
    "title": "Longest String Chain",
    "advItemId": "track-advance-item-397"
  },
  {
    "id": "cmp-396",
    "topic": "Dynamic prog.",
    "advRow": "570",
    "match": "Extra",
    "action": "Later",
    "title": "Longest Bitonic Subsequence",
    "advItemId": "track-advance-item-398"
  },
  {
    "id": "cmp-397",
    "topic": "Dynamic prog.",
    "advRow": "571",
    "match": "Extra",
    "action": "Later",
    "title": "Number of Longest Increasing Subsequences",
    "advItemId": "track-advance-item-399"
  },
  {
    "id": "cmp-398",
    "topic": "Dynamic prog.",
    "advRow": "575",
    "match": "Extra",
    "action": "Later",
    "title": "Matrix Chain Multiplication",
    "advItemId": "track-advance-item-400"
  },
  {
    "id": "cmp-399",
    "topic": "Dynamic prog.",
    "advRow": "576",
    "match": "Extra",
    "action": "Later",
    "title": "Matrix Chain Multiplication | Bottom-Up",
    "notes": "Bottom-up approach to the exercise at Advanced 575.",
    "advItemId": "track-advance-item-401"
  },
  {
    "id": "cmp-400",
    "topic": "Dynamic prog.",
    "advRow": "577",
    "match": "Extra",
    "action": "Later",
    "title": "Minimum Cost to Cut the Stick",
    "advItemId": "track-advance-item-402"
  },
  {
    "id": "cmp-401",
    "topic": "Dynamic prog.",
    "advRow": "578",
    "match": "Extra",
    "action": "Later",
    "title": "Burst Balloons",
    "advItemId": "track-advance-item-403"
  },
  {
    "id": "cmp-402",
    "topic": "Dynamic prog.",
    "advRow": "579",
    "match": "Extra",
    "action": "Later",
    "title": "Evaluate Boolean Expression to True",
    "advItemId": "track-advance-item-404"
  },
  {
    "id": "cmp-403",
    "topic": "Dynamic prog.",
    "advRow": "580",
    "match": "Extra",
    "action": "Later",
    "title": "Palindrome Partitioning - II",
    "advItemId": "track-advance-item-405"
  },
  {
    "id": "cmp-404",
    "topic": "Dynamic prog.",
    "advRow": "581",
    "match": "Extra",
    "action": "Later",
    "title": "Partition Array for Maximum Sum",
    "advItemId": "track-advance-item-406"
  },
  {
    "id": "cmp-405",
    "topic": "Dynamic prog.",
    "advRow": "585",
    "match": "Extra",
    "action": "Repeat",
    "title": "Maximum Rectangle Area with all 1's",
    "notes": "Same Maximal Rectangle exercise as Advanced 288.",
    "advItemId": "track-advance-item-407"
  },
  {
    "id": "cmp-406",
    "topic": "Dynamic prog.",
    "advRow": "586",
    "match": "Extra",
    "action": "Later",
    "title": "Count Square Submatrices with All Ones",
    "advItemId": "track-advance-item-408"
  },
  {
    "id": "cmp-407",
    "topic": "Tries",
    "mainRow": "409",
    "advRow": "591",
    "match": "Shared",
    "action": "Main",
    "title": "Implement TRIE | INSERT | SEARCH | STARTSWITH",
    "mainItemIds": [
      "track-main-item-264"
    ],
    "advItemId": "track-advance-item-409"
  },
  {
    "id": "cmp-408",
    "topic": "Tries",
    "mainRow": "410",
    "advRow": "592",
    "match": "Shared",
    "action": "Main",
    "title": "Implement Trie - 2 (Prefix Tree)",
    "mainItemIds": [
      "track-main-item-265"
    ],
    "advItemId": "track-advance-item-410"
  },
  {
    "id": "cmp-409",
    "topic": "Tries",
    "mainRow": "411",
    "advRow": "593",
    "match": "Shared",
    "action": "Main",
    "title": "Longest String with All Prefixes",
    "mainItemIds": [
      "track-main-item-266"
    ],
    "advItemId": "track-advance-item-411"
  },
  {
    "id": "cmp-410",
    "topic": "Tries",
    "mainRow": "412",
    "advRow": "594",
    "match": "Shared",
    "action": "Main",
    "title": "Number of Distinct Substrings in a String",
    "mainItemIds": [
      "track-main-item-267"
    ],
    "advItemId": "track-advance-item-412"
  },
  {
    "id": "cmp-411",
    "topic": "Tries",
    "advRow": "595",
    "match": "Extra",
    "action": "Later",
    "title": "Bit PreRequisites for TRIE Problems",
    "advItemId": "track-advance-item-413"
  },
  {
    "id": "cmp-412",
    "topic": "Tries",
    "advRow": "596",
    "match": "Extra",
    "action": "Later",
    "title": "Maximum XOR of two numbers in an array",
    "advItemId": "track-advance-item-414"
  },
  {
    "id": "cmp-413",
    "topic": "Tries",
    "advRow": "597",
    "match": "Extra",
    "action": "Later",
    "title": "Maximum XOR With an Element From Array",
    "advItemId": "track-advance-item-415"
  },
  {
    "id": "cmp-414",
    "topic": "Basics",
    "mainRow": "7",
    "match": "Main only",
    "action": "Main",
    "title": "What is TLE Error?",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-2"
    ]
  },
  {
    "id": "cmp-415",
    "topic": "Basics",
    "mainRow": "8",
    "match": "Main only",
    "action": "Main",
    "title": "Time Complexity of Common Python Operations",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-3"
    ]
  },
  {
    "id": "cmp-416",
    "topic": "Basics",
    "mainRow": "21",
    "match": "Main only",
    "action": "Main",
    "title": "Introduction to Recursion",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-11"
    ]
  },
  {
    "id": "cmp-417",
    "topic": "Basics",
    "mainRow": "22",
    "match": "Main only",
    "action": "Main",
    "title": "Recursion using Parameters",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-12"
    ]
  },
  {
    "id": "cmp-418",
    "topic": "Basics",
    "mainRow": "23",
    "match": "Main only",
    "action": "Main",
    "title": "Functional Recursion",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-13"
    ]
  },
  {
    "id": "cmp-419",
    "topic": "Arrays",
    "mainRow": "72",
    "match": "Main only",
    "action": "Main",
    "title": "Learn 2D Matrix [Check video]",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-49"
    ]
  },
  {
    "id": "cmp-420",
    "topic": "Stacks & queues",
    "mainRow": "193",
    "match": "Main only",
    "action": "Main",
    "title": "Understand Deque in Python",
    "notes": "Use the deque lesson. Its practice link points to Count Digits.",
    "mainItemIds": [
      "track-main-item-122"
    ]
  },
  {
    "id": "cmp-421",
    "topic": "Heaps",
    "mainRow": "281",
    "match": "Main only",
    "action": "Main",
    "title": "Heapify Algorithm",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-177"
    ]
  },
  {
    "id": "cmp-422",
    "topic": "Heaps",
    "mainRow": "282",
    "match": "Main only",
    "action": "Main",
    "title": "Build Heap from a Given Array",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-178"
    ]
  },
  {
    "id": "cmp-423",
    "topic": "Heaps",
    "mainRow": "285",
    "match": "Main only",
    "action": "Main",
    "title": "Check if an Array Represents a Min Heap",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-181"
    ]
  },
  {
    "id": "cmp-424",
    "topic": "Graphs",
    "mainRow": "316",
    "match": "Main only",
    "action": "Main",
    "title": "Number of Islands",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-203"
    ]
  },
  {
    "id": "cmp-425",
    "topic": "Graphs",
    "mainRow": "339",
    "match": "Main only",
    "action": "Main",
    "title": "Print the Shortest Path",
    "notes": "Separate lesson in Main.",
    "mainItemIds": [
      "track-main-item-220"
    ]
  }
];
