// 竞赛级别
export const COMPETITION_LEVELS = [
  "CSP-J",
  "CSP-S",
  "NOIP",
  "NOI",
] as const;

export const COMPETITION_LEVEL_LABELS: Record<string, string> = {
  "CSP-J": "CSP-J 入门级",
  "CSP-S": "CSP-S 提高级",
  "NOIP": "NOIP 省级联赛",
  "NOI": "NOI 全国赛",
};

export const COMPETITION_LEVEL_COLORS: Record<string, string> = {
  "CSP-J": "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  "CSP-S": "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  "NOIP": "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  "NOI": "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

// 各竞赛级别的算法分类
export const ALGORITHM_CATEGORIES: Record<string, string[]> = {
  "CSP-J": [
    "基础语法",
    "数学",
    "排序",
    "模拟",
    "前缀和与差分",
    "二分查找",
    "贪心",
    "搜索",
    "简单动态规划",
  ],
  "CSP-S": [
    "线段树与树状数组",
    "图论",
    "动态规划",
    "字符串",
    "数论",
    "平衡树",
  ],
  "NOIP": [
    "高级图论",
    "高级数据结构",
    "高级字符串",
    "博弈论",
    "计算几何",
  ],
  "NOI": [
    "LCT",
    "后缀自动机",
    "FFT与NTT",
    "动态规划优化",
    "高级数据结构",
  ],
};

// 获取所有算法标签（去重）
export function getAllAlgorithmTags(): string[] {
  const tags = new Set<string>();
  for (const levelTags of Object.values(ALGORITHM_CATEGORIES)) {
    for (const tag of levelTags) {
      tags.add(tag);
    }
  }
  return Array.from(tags);
}

// 难度
export const DIFFICULTY_COLORS: Record<string, string> = {
  easy: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  hard: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export const DIFFICULTY_LABELS: Record<string, string> = {
  easy: "入门",
  medium: "普及",
  hard: "提高",
};

export const PLATFORM_LABELS: Record<string, string> = {
  luogu: "洛谷",
  codeforces: "Codeforces",
};

export const DIFFICULTY_ORDER: Record<string, number> = {
  easy: 1,
  medium: 2,
  hard: 3,
};
