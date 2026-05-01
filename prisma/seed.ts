import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: "file:dev.db" });
const prisma = new PrismaClient({ adapter });

interface ProblemSeed {
  title: string;
  url: string;
  platform: "luogu" | "codeforces";
  difficulty: "easy" | "medium" | "hard";
  competitionLevel: string;
  algorithmTags: string[];
  description: string;
  inputFormat: string;
  outputFormat: string;
  sampleInput: string;
  sampleOutput: string;
  notes?: string;
}

const problems: ProblemSeed[] = [
  // ============================================================
  // CSP-J 入门级
  // ============================================================

  // --- 基础语法 ---
  {
    title: "A+B Problem",
    url: "https://www.luogu.com.cn/problem/P1001",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["基础语法"],
    description: "输入两个整数 a 和 b，输出它们的和。",
    inputFormat: "一行，包含两个整数 a, b。",
    outputFormat: "一行，输出 a+b 的值。",
    sampleInput: "1 2",
    sampleOutput: "3",
  },
  {
    title: "A. Watermelon",
    url: "https://codeforces.com/problemset/problem/4/A",
    platform: "codeforces",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["基础语法", "数学"],
    description:
      "给定一个重量为 w 千克的西瓜，判断能否将它分成两部分，使得每部分的重量都是偶数千克。",
    inputFormat: "一个整数 w (1 ≤ w ≤ 100)。",
    outputFormat: '如果可以分成两个偶数重量的部分，输出 "YES"，否则输出 "NO"。',
    sampleInput: "8",
    sampleOutput: "YES",
    notes: "注意：每部分的重量必须大于 0。",
  },
  {
    title: "字符三角形",
    url: "https://www.luogu.com.cn/problem/P1036",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["基础语法", "模拟"],
    description:
      "给定一个字符 ch 和一个整数 n，用字符 ch 输出一个高度为 n 的等腰三角形。",
    inputFormat: "第一行一个字符 ch，第二行一个整数 n (1 ≤ n ≤ 100)。",
    outputFormat: "输出 n 行，第 i 行有 2*i-1 个字符 ch，前面补空格形成等腰三角形。",
    sampleInput: "*\n5",
    sampleOutput: "    *\n   ***\n  *****\n *******\n*********",
  },

  // --- 数学 ---
  {
    title: "最大公约数和最小公倍数问题",
    url: "https://www.luogu.com.cn/problem/P1029",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["数学"],
    description:
      "输入两个正整数 x0 和 y0，求出满足下列条件的 P, Q 的个数：P 和 Q 的最大公约数是 x0，最小公倍数是 y0。",
    inputFormat: "一行两个正整数 x0 和 y0。",
    outputFormat: "一行一个整数，表示满足条件的 P, Q 的个数。",
    sampleInput: "3 60",
    sampleOutput: "4",
    notes: "P, Q 是正整数且 P ≤ Q。",
  },
  {
    title: "B. T-primes",
    url: "https://codeforces.com/problemset/problem/230/B",
    platform: "codeforces",
    difficulty: "medium",
    competitionLevel: "CSP-J",
    algorithmTags: ["数学"],
    description:
      "一个正整数被称为 T-prime，当且仅当它恰好有三个正因子。给定 n 个数，判断每个数是否是 T-prime。",
    inputFormat: "第一行一个整数 n (1 ≤ n ≤ 10^5)，第二行 n 个整数 xi (1 ≤ xi ≤ 10^12)。",
    outputFormat: "对每个数，如果是 T-prime 输出 YES，否则输出 NO。",
    sampleInput: "3\n4 5 6",
    sampleOutput: "YES\nNO\nNO",
    notes: "T-prime 就是某个质数的完全平方。",
  },
  {
    title: "质数筛",
    url: "https://www.luogu.com.cn/problem/P3383",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["数学"],
    description:
      "给定 n 和 m 个询问，每个询问给出一个整数 k，输出第 k 小的质数。",
    inputFormat: "第一行两个整数 n, m。接下来 m 行每行一个整数 k。",
    outputFormat: "m 行，每行一个整数表示第 k 小的质数。",
    sampleInput: "100 3\n1\n2\n3",
    sampleOutput: "2\n3\n5",
  },

  // --- 排序 ---
  {
    title: "排序",
    url: "https://www.luogu.com.cn/problem/P1177",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["排序"],
    description: "给定 n 个整数，将它们从小到大排序后输出。",
    inputFormat: "第一行一个整数 n (1 ≤ n ≤ 10^5)。第二行 n 个整数。",
    outputFormat: "一行 n 个整数，表示排序后的结果。",
    sampleInput: "5\n4 2 5 1 3",
    sampleOutput: "1 2 3 4 5",
  },
  {
    title: "A. Way Too Long Words",
    url: "https://codeforces.com/problemset/problem/71/A",
    platform: "codeforces",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["排序", "字符串"],
    description:
      '如果一个单词的长度超过 10 个字符，我们将其缩写为：第一个字母 + 中间字母的数量 + 最后一个字母。例如 "localization" 缩写为 "l10n"。如果单词长度不超过 10，则保持不变。',
    inputFormat: "第一行一个整数 n (1 ≤ n ≤ 100)。接下来 n 行每行一个单词。",
    outputFormat: "n 行，每行一个缩写后的单词。",
    sampleInput: "4\nword\nlocalization\ninternationalization\npneumonoultramicroscopicsilicovolcanoconiosis",
    sampleOutput: "word\nl10n\ni18n\np43s",
  },

  // --- 模拟 ---
  {
    title: "蛇形方阵",
    url: "https://www.luogu.com.cn/problem/P1008",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["模拟"],
    description:
      "输出一个 n×n 的蛇形方阵。方阵中每个数恰好出现一次，且每行、每列、两条对角线上的数之和都相等。",
    inputFormat: "一个整数 n (1 ≤ n ≤ 20)。",
    outputFormat: "n 行，每行 n 个整数，表示蛇形方阵。",
    sampleInput: "3",
    sampleOutput: "2 7 6\n9 5 1\n4 3 8",
    notes: "此题实际上是输出 n 阶幻方（奇数阶）。",
  },
  {
    title: "A. Theatre Square",
    url: "https://codeforces.com/problemset/problem/1/A",
    platform: "codeforces",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["模拟", "数学"],
    description:
      "一个 n×m 的矩形广场需要用 a×a 的石板铺满。石板不能切割，可以超出广场边界。求最少需要多少块石板。",
    inputFormat: "一行三个整数 n, m, a (1 ≤ n, m, a ≤ 10^9)。",
    outputFormat: "一行一个整数，表示最少需要的石板数量。",
    sampleInput: "6 6 4",
    sampleOutput: "4",
  },

  // --- 前缀和与差分 ---
  {
    title: "最大子段和",
    url: "https://www.luogu.com.cn/problem/P1115",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["前缀和与差分", "贪心"],
    description:
      "给定一个长度为 n 的整数序列，求其中一段连续子序列的和的最大值。子序列可以为空（和为 0）。",
    inputFormat: "第一行一个整数 n (1 ≤ n ≤ 2×10^5)。第二行 n 个整数。",
    outputFormat: "一行一个整数，表示最大子段和。",
    sampleInput: "7\n2 -4 3 -1 2 -4 3",
    sampleOutput: "4",
    notes: "子序列 3, -1, 2 的和为 4。",
  },
  {
    title: "差分",
    url: "https://www.luogu.com.cn/problem/P2367",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["前缀和与差分"],
    description:
      "给定一个长度为 n 的序列，进行 m 次操作，每次操作将 [l, r] 区间内的所有数加上 k。求操作完成后序列中的最小值。",
    inputFormat:
      "第一行两个整数 n, m。第二行 n 个整数。接下来 m 行每行三个整数 l, r, k。",
    outputFormat: "一行一个整数，表示操作后序列的最小值。",
    sampleInput: "5 3\n1 2 3 4 5\n1 3 2\n2 4 -1\n3 5 1",
    sampleOutput: "2",
  },

  // --- 二分查找 ---
  {
    title: "查找",
    url: "https://www.luogu.com.cn/problem/P2249",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["二分查找"],
    description:
      "给定一个长度为 n 的有序整数序列和 m 个询问，每个询问给出一个整数 k，求 k 第一次出现的位置（从 1 开始编号）。如果不存在输出 -1。",
    inputFormat:
      "第一行两个整数 n, m。第二行 n 个整数（升序）。接下来 m 行每行一个整数 k。",
    outputFormat: "m 行，每行一个整数表示答案。",
    sampleInput: "5 3\n1 2 3 4 5\n3\n1\n6",
    sampleOutput: "3\n1\n-1",
  },
  {
    title: "砍树",
    url: "https://www.luogu.com.cn/problem/P1873",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-J",
    algorithmTags: ["二分查找"],
    description:
      "有 n 棵树，高度分别为 hi。有一个锯片可以设定高度 H，高于 H 的部分会被锯下来。需要锯下至少 m 米木材，求 H 的最大值。",
    inputFormat: "第一行两个整数 n, m。第二行 n 个整数 hi。",
    outputFormat: "一行一个整数，表示 H 的最大值。",
    sampleInput: "4 7\n20 15 10 17",
    sampleOutput: "15",
    notes: "当 H=15 时，可锯下 5+2=7 米。",
  },

  // --- 贪心 ---
  {
    title: "排队接水",
    url: "https://www.luogu.com.cn/problem/P1223",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["贪心"],
    description:
      "n 个人排队接水，第 i 个人需要 ti 时间。求一种排队顺序使所有人等待时间的总和最小。",
    inputFormat: "第一行一个整数 n。第二行 n 个整数 ti。",
    outputFormat: "第一行输出排队顺序（人的编号），第二行输出平均等待时间（保留两位小数）。",
    sampleInput: "3\n2 5 8",
    sampleOutput: "1 2 3\n5.00",
    notes: "按接水时间从小到大排序即可。",
  },
  {
    title: "分糖果",
    url: "https://www.luogu.com.cn/problem/P1228",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-J",
    algorithmTags: ["贪心"],
    description:
      "n 个小朋友分 m 个糖果。每个小朋友有一个期望值 ai，如果得到的糖果数 < ai 则不开心。求不开心小朋友的最少数量。",
    inputFormat: "第一行两个整数 n, m。第二行 n 个整数 ai。",
    outputFormat: "一行一个整数。",
    sampleInput: "5 10\n3 2 5 1 4",
    sampleOutput: "1",
  },

  // --- 搜索 ---
  {
    title: "全排列问题",
    url: "https://www.luogu.com.cn/problem/P1706",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["搜索"],
    description: "输出 1 到 n 的所有全排列，按字典序输出。",
    inputFormat: "一个整数 n (1 ≤ n ≤ 9)。",
    outputFormat: "n! 行，每行 n 个整数。",
    sampleInput: "3",
    sampleOutput: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1",
  },
  {
    title: "迷宫",
    url: "https://www.luogu.com.cn/problem/P1605",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["搜索"],
    description:
      "给定一个 N×M 的迷宫，0 表示通路，1 表示障碍。从起点 (sx,sy) 到终点 (fx,fy) 有多少条不同的路径？只能上下左右移动。",
    inputFormat:
      "第一行两个整数 N, M。第二行四个整数 sx, sy, fx, fy。接下来 N 行每行 M 个整数。",
    outputFormat: "一行一个整数，表示路径数。",
    sampleInput: "2 2\n1 1 2 2\n0 1\n0 0",
    sampleOutput: "1",
  },
  {
    title: "填涂颜色",
    url: "https://www.luogu.com.cn/problem/P1162",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["搜索"],
    description:
      "有一个 n×n 的方格，0 表示白色，1 表示黑色。被黑色方格完全包围的白色方格需要涂成数字 2。输出涂色后的结果。",
    inputFormat: "第一行一个整数 n。接下来 n 行每行 n 个整数。",
    outputFormat: "n 行每行 n 个整数。",
    sampleInput: "5\n0 0 0 0 0\n0 1 1 1 0\n0 1 0 1 0\n0 1 1 1 0\n0 0 0 0 0",
    sampleOutput: "0 0 0 0 0\n0 1 1 1 0\n0 1 2 1 0\n0 1 1 1 0\n0 0 0 0 0",
  },

  // --- 简单动态规划 ---
  {
    title: "数字三角形",
    url: "https://www.luogu.com.cn/problem/P1216",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["简单动态规划"],
    description:
      "给定一个数字三角形，从顶到底找一条路径，使得路径上数字之和最大。每一步只能走到左下方或右下方的数字。",
    inputFormat: "第一行一个整数 r (行数)。接下来 r 行第 i 行有 i 个整数。",
    outputFormat: "一行一个整数，表示最大路径和。",
    sampleInput: "5\n7\n3 8\n8 1 0\n2 7 4 4\n4 5 2 6 5",
    sampleOutput: "30",
  },
  {
    title: "采药",
    url: "https://www.luogu.com.cn/problem/P1048",
    platform: "luogu",
    difficulty: "easy",
    competitionLevel: "CSP-J",
    algorithmTags: ["简单动态规划"],
    description:
      "辰辰有 T 时间采药，共有 m 株草药。每株草药采摘需要时间 ti，价值 vi。求在有限时间内能采到的草药总价值最大值。（01背包）",
    inputFormat: "第一行两个整数 T, m。接下来 m 行每行两个整数 ti, vi。",
    outputFormat: "一行一个整数，表示最大价值。",
    sampleInput: "70 3\n71 100\n69 1\n1 2",
    sampleOutput: "3",
  },
  {
    title: "过河卒",
    url: "https://www.luogu.com.cn/problem/P1002",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-J",
    algorithmTags: ["简单动态规划"],
    description:
      "棋盘上有一个卒从 (0,0) 走到 (n,m)，只能向右或向下走。棋盘上有一匹马在 (x,y)，马的控制点不能走。求路径总数。",
    inputFormat: "一行四个整数 n, m, x, y。",
    outputFormat: "一行一个整数，表示路径总数。",
    sampleInput: "6 6 3 2",
    sampleOutput: "17",
  },

  // ============================================================
  // CSP-S 提高级
  // ============================================================

  // --- 线段树与树状数组 ---
  {
    title: "线段树 1",
    url: "https://www.luogu.com.cn/problem/P3372",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["线段树与树状数组"],
    description:
      "给定一个长度为 n 的序列，进行 m 次操作：区间加（将 [l,r] 每个数加 k）或区间求和。",
    inputFormat:
      "第一行两个整数 n, m。第二行 n 个整数。接下来 m 行：1 l r k 表示区间加，2 l r 表示区间求和。",
    outputFormat: "对每个操作 2 输出一行结果。",
    sampleInput: "5 5\n1 5 4 2 3\n2 2 4\n1 2 3 2\n2 3 4\n1 1 5 1\n2 1 4",
    sampleOutput: "11\n8\n20",
  },
  {
    title: "树状数组 1",
    url: "https://www.luogu.com.cn/problem/P3374",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["线段树与树状数组"],
    description:
      "给定一个长度为 n 的序列，进行 m 次操作：单点修改（将第 x 个数加 k）或区间查询（求 [l,r] 的和）。",
    inputFormat:
      "第一行两个整数 n, m。第二行 n 个整数。接下来 m 行：1 x k 表示单点加，2 l r 表示区间求和。",
    outputFormat: "对每个操作 2 输出一行结果。",
    sampleInput: "5 5\n1 5 4 2 3\n1 1 3\n2 2 4\n1 3 -1\n2 1 5\n1 4 2",
    sampleOutput: "11\n14",
  },
  {
    title: "线段树 2",
    url: "https://www.luogu.com.cn/problem/P3373",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "CSP-S",
    algorithmTags: ["线段树与树状数组"],
    description:
      "给定一个长度为 n 的序列，支持三种操作：区间加、区间乘、区间求和。所有操作对 p 取模。",
    inputFormat:
      "第一行三个整数 n, m, p。第二行 n 个整数。接下来 m 行：1 l r k 表示区间乘，2 l r k 表示区间加，3 l r 表示区间求和。",
    outputFormat: "对每个操作 3 输出一行结果。",
    sampleInput: "5 5 100\n1 5 4 2 3\n2 2 4 1\n3 2 4\n1 2 3 2\n3 1 5\n1 1 5 2",
    sampleOutput: "12\n38",
  },

  // --- 图论 ---
  {
    title: "单源最短路径（标准版）",
    url: "https://www.luogu.com.cn/problem/P4779",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["图论"],
    description:
      "给定一个有向图，求从源点 s 到所有其他点的最短路径长度。（Dijkstra + 堆优化）",
    inputFormat: "第一行三个整数 n, m, s。接下来 m 行每行三个整数 u, v, w 表示一条有向边。",
    outputFormat: "一行 n 个整数，第 i 个表示 s 到 i 的最短距离。不可达输出 2^31-1。",
    sampleInput: "4 6 1\n1 2 2\n2 3 2\n3 4 1\n1 3 5\n1 4 4\n2 4 3",
    sampleOutput: "0 2 4 5",
  },
  {
    title: "最小生成树",
    url: "https://www.luogu.com.cn/problem/P3366",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["图论"],
    description: "给定一个无向图，求最小生成树的边权之和。如果不存在输出orz。",
    inputFormat: "第一行两个整数 n, m。接下来 m 行每行三个整数 u, v, w。",
    outputFormat: "一行一个整数，最小生成树的边权和，或 orz。",
    sampleInput: "4 5\n1 2 2\n1 3 2\n1 4 3\n2 3 4\n3 4 3",
    sampleOutput: "7",
  },
  {
    title: "拓扑排序",
    url: "https://www.luogu.com.cn/problem/P1347",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["图论"],
    description:
      "给定 n 个变量和 m 个大小关系（如 A < B），判断能否确定所有变量的大小顺序，或者是否存在矛盾。",
    inputFormat: "第一行两个整数 n, m。接下来 m 行每行格式为 A < B。",
    outputFormat:
      "如果能确定顺序，输出排序结果；如果有矛盾输出 Conflict；如果信息不足输出 Uncertain。",
    sampleInput: "3 2\nA < B\nA < C",
    sampleOutput: "Uncertain",
  },

  // --- 动态规划 ---
  {
    title: "装箱问题",
    url: "https://www.luogu.com.cn/problem/P1049",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["动态规划"],
    description:
      "有一个容量为 V 的箱子和 n 件物品，第 i 件物品体积为 vi。求箱子最多能装多少体积的物品。（01背包）",
    inputFormat: "第一行两个整数 V, n。第二行 n 个整数 vi。",
    outputFormat: "一行一个整数，表示剩余最小空间。",
    sampleInput: "24 8\n8 3 12 7 9 7 5 2",
    sampleOutput: "0",
  },
  {
    title: "石子合并",
    url: "https://www.luogu.com.cn/problem/P1880",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "CSP-S",
    algorithmTags: ["动态规划"],
    description:
      "n 堆石子排成一圈，每次可以合并相邻两堆，代价为两堆石子数之和。求合并成一堆的最小和最大代价。（区间DP）",
    inputFormat: "第一行一个整数 n。第二行 n 个整数。",
    outputFormat: "第一行最小代价，第二行最大代价。",
    sampleInput: "4\n4 5 9 4",
    sampleOutput: "43\n54",
  },
  {
    title: "最长公共子序列",
    url: "https://www.luogu.com.cn/problem/P1439",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["动态规划"],
    description:
      "给定两个长度为 n 的排列，求它们的最长公共子序列的长度。",
    inputFormat: "第一行一个整数 n。第二行第一个排列。第三行第二个排列。",
    outputFormat: "一行一个整数。",
    sampleInput: "5\n1 2 3 4 5\n3 2 1 5 4",
    sampleOutput: "2",
  },

  // --- 字符串 ---
  {
    title: "KMP 字符串匹配",
    url: "https://www.luogu.com.cn/problem/P3375",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["字符串"],
    description:
      "给定两个字符串 s1 和 s2，求 s2 在 s1 中所有出现的位置，并输出 s2 的 next 数组。",
    inputFormat: "两行，分别表示 s1 和 s2。",
    outputFormat:
      "若干行，每行一个整数表示 s2 在 s1 中出现的位置（从 1 开始）。最后一行输出 s2 的 next 数组。",
    sampleInput: "ABABABC\nABA",
    sampleOutput: "1\n3\n0 0 1",
  },
  {
    title: "前缀统计",
    url: "https://www.luogu.com.cn/problem/P2580",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["字符串"],
    description:
      "给定 n 个字符串和 m 个询问，每个询问给出一个字符串 t，求有多少个给定字符串是 t 的前缀。（Trie）",
    inputFormat: "第一行两个整数 n, m。接下来 n 行每行一个字符串。再接下来 m 行每行一个询问。",
    outputFormat: "m 行，每行一个整数。",
    sampleInput: "3 2\nab\nabc\nb\nabc\nab",
    sampleOutput: "2\n1",
  },

  // --- 数论 ---
  {
    title: "扩展欧几里得算法",
    url: "https://www.luogu.com.cn/problem/P1082",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["数论"],
    description: "给定 a, b，求 ax + by = gcd(a,b) 的一组整数解 x, y。",
    inputFormat: "一行两个整数 a, b。",
    outputFormat: "一行两个整数 x, y。",
    sampleInput: "3 5",
    sampleOutput: "2 -1",
    notes: "3×2 + 5×(-1) = 1 = gcd(3,5)",
  },
  {
    title: "快速幂",
    url: "https://www.luogu.com.cn/problem/P1226",
    platform: "luogu",
    difficulty: "medium",
    competitionLevel: "CSP-S",
    algorithmTags: ["数论"],
    description: "给定 a, b, p，求 a^b mod p。",
    inputFormat: "一行三个整数 a, b, p。",
    outputFormat: "一行，格式为 a^b mod p = 结果。",
    sampleInput: "2 10 9",
    sampleOutput: "2^10 mod 9 = 7",
  },

  // ============================================================
  // NOIP 省级联赛
  // ============================================================

  // --- 高级图论 ---
  {
    title: "最大流",
    url: "https://www.luogu.com.cn/problem/P3376",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOIP",
    algorithmTags: ["高级图论"],
    description:
      "给定一个有向图，每条边有容量限制。求从源点到汇点的最大流。",
    inputFormat: "第一行四个整数 n, m, s, t。接下来 m 行每行三个整数 u, v, w。",
    outputFormat: "一行一个整数，最大流。",
    sampleInput: "4 5 1 4\n1 2 40\n1 4 20\n2 4 20\n2 3 30\n3 4 10",
    sampleOutput: "50",
  },
  {
    title: "二分图最大匹配",
    url: "https://www.luogu.com.cn/problem/P3386",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOIP",
    algorithmTags: ["高级图论"],
    description:
      "给定一个二分图，左部 n 个点，右部 m 个点，求最大匹配数。",
    inputFormat: "第一行三个整数 n, m, e。接下来 e 行每行两个整数 u, v。",
    outputFormat: "一行一个整数。",
    sampleInput: "3 3 4\n1 1\n1 2\n2 2\n3 3",
    sampleOutput: "3",
  },

  // --- 高级数据结构 ---
  {
    title: "可持久化线段树",
    url: "https://www.luogu.com.cn/problem/P3834",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOIP",
    algorithmTags: ["高级数据结构"],
    description:
      "给定一个长度为 n 的序列，进行 m 次询问：求区间 [l,r] 内第 k 小的值。（主席树）",
    inputFormat: "第一行两个整数 n, m。第二行 n 个整数。接下来 m 行每行三个整数 l, r, k。",
    outputFormat: "m 行，每行一个整数。",
    sampleInput: "5 5\n25957 6405 15770 26287 26465\n2 2 1\n3 4 1\n4 5 1\n1 2 2\n4 4 1",
    sampleOutput: "25957\n15770\n26287\n25957\n26287",
  },

  // --- 博弈论 ---
  {
    title: "Nim 游戏",
    url: "https://www.luogu.com.cn/problem/P2197",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOIP",
    algorithmTags: ["博弈论"],
    description:
      "n 堆石子，两人轮流操作，每次从一堆中取走至少一个。取走最后一个石子的人赢。给定初始状态判断先手是否必胜。",
    inputFormat: "第一行一个整数 T。每组数据：第一行 n，第二行 n 个整数。",
    outputFormat: "T 行，先手必胜输出 Yes，否则 No。",
    sampleInput: "2\n3\n2 3 1\n2\n1 1",
    sampleOutput: "Yes\nNo",
  },

  // ============================================================
  // NOI 全国赛
  // ============================================================

  // --- FFT与NTT ---
  {
    title: "多项式乘法",
    url: "https://www.luogu.com.cn/problem/P3803",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOI",
    algorithmTags: ["FFT与NTT"],
    description:
      "给定两个多项式 A(x) 和 B(x)，求它们的乘积 C(x) = A(x) × B(x)。使用 FFT/NTT 优化。",
    inputFormat:
      "第一行两个整数 n, m。第二行 n+1 个整数表示 A 的系数。第三行 m+1 个整数表示 B 的系数。",
    outputFormat: "一行 n+m+1 个整数，表示 C 的系数。",
    sampleInput: "1 2\n1 2\n1 2 1",
    sampleOutput: "1 4 5 2",
    notes: "(1+2x)(1+2x+x²) = 1+4x+5x²+2x³",
  },

  // --- 动态规划优化 ---
  {
    title: "任务安排",
    url: "https://www.luogu.com.cn/problem/P2365",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOI",
    algorithmTags: ["动态规划优化"],
    description:
      "有 n 个任务，可以分成若干批连续执行。每批启动需要固定代价 S。第 i 个任务耗时 ti，费用系数 ci。总费用 = 启动费用 + 每个任务的费用系数 × 完成时间。求最小总费用。（斜率优化DP）",
    inputFormat: "第一行两个整数 n, S。接下来 n 行每行两个整数 ti, ci。",
    outputFormat: "一行一个整数。",
    sampleInput: "5 1\n1 3\n3 2\n4 3\n2 3\n1 4",
    sampleOutput: "153",
  },

  // --- 高级数据结构 ---
  {
    title: "树链剖分",
    url: "https://www.luogu.com.cn/problem/P3384",
    platform: "luogu",
    difficulty: "hard",
    competitionLevel: "NOI",
    algorithmTags: ["高级数据结构"],
    description:
      "给定一棵树，支持四种操作：路径加、路径求和、子树加、子树求和。",
    inputFormat:
      "第一行四个整数 n, m, r, p。第二行 n 个点权。接下来 n-1 行每条边。再接下来 m 行操作。",
    outputFormat: "对每个查询操作输出一行结果。",
    sampleInput: "5 5 2 24\n7 3 7 8 0\n1 2\n1 5\n3 1\n4 1\n3 4 2\n3 2 2\n4 5\n1 5 4\n3 3",
    sampleOutput: "2\n2",
  },
];

async function main() {
  console.log("Seeding database...");
  await prisma.problem.deleteMany();

  for (const p of problems) {
    await prisma.problem.create({
      data: {
        title: p.title,
        url: p.url,
        platform: p.platform,
        difficulty: p.difficulty,
        competitionLevel: p.competitionLevel,
        algorithmTags: JSON.stringify(p.algorithmTags),
        description: p.description,
        inputFormat: p.inputFormat,
        outputFormat: p.outputFormat,
        sampleInput: p.sampleInput,
        sampleOutput: p.sampleOutput,
        notes: p.notes ?? null,
      },
    });
  }

  console.log(`Seeded ${problems.length} problems.`);

  // 打印统计
  const stats: Record<string, number> = {};
  for (const p of problems) {
    stats[p.competitionLevel] = (stats[p.competitionLevel] || 0) + 1;
  }
  console.log("Statistics by competition level:");
  for (const [level, count] of Object.entries(stats)) {
    console.log(`  ${level}: ${count} problems`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
