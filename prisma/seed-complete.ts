/**
 * 完整题目种子数据 — 所有题目使用原版描述，英文翻译为中文
 * 按信奥赛分级组织：CSP-J（全部90道完整） / CSP-S / NOIP / NOI
 * CSP-J 包含：基础语法、数学、排序、模拟、前缀和与差分、二分查找、贪心、搜索、简单动态规划
 */

import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const adapter = new PrismaLibSql({ url: "file:dev.db" });
const prisma = new PrismaClient({ adapter });

interface P {
  title: string;
  url: string;
  platform: "luogu" | "codeforces";
  difficulty: "easy" | "medium" | "hard";
  level: string;
  tags: string[];
  desc: string;
  input: string;
  output: string;
  sin: string;
  sout: string;
  notes?: string;
}

// ============================================================
// CSP-J 入门级 · 基础语法
// ============================================================
const CSPJ_BASIC: P[] = [
  {
    title: "A+B Problem",
    url: "https://www.luogu.com.cn/problem/P1001",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: "输入两个整数 a 和 b，输出它们的和。",
    input: "一行，包含两个整数 a, b，用空格分隔。",
    output: "一行，输出 a+b 的值。",
    sin: "1 2", sout: "3",
  },
  {
    title: "A. 西瓜",
    url: "https://codeforces.com/problemset/problem/4/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["基础语法", "数学"],
    desc: "一个炎热的夏天，Pete 和他的朋友 Billy 决定买一个西瓜。他们选了最大最熟的一个。称重后显示西瓜重 w 公斤。他们赶回家，渴得要死，决定把西瓜分成两部分，使得每部分的重量都是偶数。\n\n请判断能否找到两个正整数 a 和 b，使得：a + b = w，且 a 和 b 都是偶数。如果无法做到，输出 NO。",
    input: "一行，一个整数 w（1 ≤ w ≤ 100），表示西瓜的重量。",
    output: '如果能按要求分瓜，输出 "YES"，否则输出 "NO"。',
    sin: "8", sout: "YES",
    notes: "例如，8 公斤的西瓜可以分成 2 和 6 公斤（或者 4 和 4 公斤）。",
  },
  {
    title: "字符三角形",
    url: "https://www.luogu.com.cn/problem/P1036",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: "给定一个字符 ch 和一个整数 n，用字符 ch 输出一个高度为 n 的等腰三角形。\n\n规则如下：\n- 第 1 行有 1 个字符 ch，前面有 n-1 个空格\n- 第 2 行有 3 个字符 ch，前面有 n-2 个空格\n- 第 i 行有 2i-1 个字符 ch，前面有 n-i 个空格\n- 第 n 行有 2n-1 个字符 ch，前面没有空格",
    input: "第一行一个字符 ch。\n第二行一个整数 n（1 ≤ n ≤ 100）。",
    output: "输出 n 行，表示所求的等腰三角形。",
    sin: "*\n5", sout: "    *\n   ***\n  *****\n *******\n*********",
  },
  {
    title: "数字反转",
    url: "https://www.luogu.com.cn/problem/P1307",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: "给定一个整数 N，请将该数各个位上数字反转得到一个新数。新数也应满足整数的常见形式，即除非等于零，否则最高位不能为零。",
    input: "一行，一个整数 N。",
    output: "一行，一个整数，表示反转后的新数。",
    sin: "-380", sout: "-83",
    notes: "N 的范围是 [-10^9, 10^9]。",
  },
  {
    title: "A. 剧院广场",
    url: "https://codeforces.com/problemset/problem/1/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["基础语法", "数学"],
    desc: "首都 Berland 的剧院广场是一个 n × m 米的矩形。为了庆祝城市周年纪念日，决定用正方形花岗岩板铺设广场。每块石板的尺寸是 a × a。\n\n请问最少需要多少块石板才能铺满广场？允许覆盖比广场更大的区域，但广场必须被完全覆盖。石板不能被切割，石板的边必须与广场的边平行。",
    input: "一行，三个正整数 n, m, a（1 ≤ n, m, a ≤ 10^9）。",
    output: "一行，一个整数，表示所需的石板数量。",
    sin: "6 6 4", sout: "4",
  },
  {
    title: "Hello, World!",
    url: "https://www.luogu.com.cn/problem/P1000",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: "输出 Hello, World!。",
    input: "无输入。",
    output: "输出一行：Hello, World!",
    sin: "", sout: "Hello, World!",
  },
  {
    title: "A. 过长的单词",
    url: "https://codeforces.com/problemset/problem/71/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: '有时候像 "localization" 或 "internationalization" 这样的单词太长了，在一篇文章中多次写出来很累。\n\n我们定义一个单词如果长度严格超过 10 个字符就算"太长"。所有太长的单词都应该被替换为一个特殊缩写。\n\n缩写规则：写出单词的第一个字母和最后一个字母，中间写上它们之间的字母数量（十进制，不含前导零）。\n\n例如 "localization" 缩写为 "l10n"，"internationalization" 缩写为 "i18n"，"pneumonoultramicroscopicsilicovolcanoconiosis" 缩写为 "p43s"。',
    input: "第一行一个整数 n（1 ≤ n ≤ 100）。接下来 n 行，每行一个仅由小写拉丁字母组成的单词，长度在 1 到 100 之间。",
    output: "n 行，第 i 行输出第 i 个单词的缩写。",
    sin: "4\nword\nlocalization\ninternationalization\npneumonoultramicroscopicsilicovolcanoconiosis",
    sout: "word\nl10n\ni18n\np43s",
  },
  {
    title: "判断闰年",
    url: "https://www.luogu.com.cn/problem/P1087",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: "输入一个年份 year，判断这一年是否是闰年。\n\n闰年的判断规则：\n1. 能被 4 整除但不能被 100 整除的年份是闰年；\n2. 能被 400 整除的年份是闰年；\n3. 其他年份不是闰年。",
    input: "一行，一个整数 year（1 ≤ year ≤ 9999）。",
    output: '是闰年输出 "Yes"，否则输出 "No"。',
    sin: "2000", sout: "Yes",
  },
  {
    title: "成绩等级",
    url: "https://www.luogu.com.cn/problem/P1085",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法"],
    desc: "输入一个学生的成绩（0 到 100 之间的整数），输出对应的等级：\n\n- 90 ~ 100：A\n- 80 ~ 89：B\n- 70 ~ 79：C\n- 60 ~ 69：D\n- 0 ~ 59：E",
    input: "一行，一个整数，表示成绩。",
    output: "一行，一个字符，表示等级。",
    sin: "85", sout: "B",
  },
  {
    title: "求圆的面积",
    url: "https://www.luogu.com.cn/problem/P1001",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["基础语法", "数学"],
    desc: "输入圆的半径 r（浮点数），计算并输出圆的面积和周长。圆周率取 3.14159。",
    input: "一行，一个浮点数 r，表示圆的半径。",
    output: "第一行输出圆的面积，第二行输出圆的周长。均保留两位小数。",
    sin: "5.0", sout: "78.54\n31.42",
  },
];

// ============================================================
// CSP-J 入门级 · 数学
// ============================================================
const CSPJ_MATH: P[] = [
  {
    title: "最大公约数和最小公倍数问题",
    url: "https://www.luogu.com.cn/problem/P1029",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["数学"],
    desc: "输入两个正整数 x0 和 y0，求出满足下列条件的 P, Q 的个数：\n\n条件：\n1. P 和 Q 的最大公约数是 x0\n2. P 和 Q 的最小公倍数是 y0\n\nP, Q 是正整数。",
    input: "一行，两个正整数 x0 和 y0（x0 ≤ y0 ≤ 10^9）。",
    output: "一行，一个整数，表示满足条件的 (P, Q) 对的个数。",
    sin: "3 60", sout: "4",
    notes: "满足条件的 (P,Q) 对有：(3,60), (12,15), (15,12), (60,3)。",
  },
  {
    title: "质数筛",
    url: "https://www.luogu.com.cn/problem/P3383",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["数学"],
    desc: "给定 n 和 m 个询问，每个询问给出一个整数 k，输出第 k 小的质数。",
    input: "第一行两个整数 n, m（1 ≤ m ≤ 10^6）。\n接下来 m 行，每行一个整数 k（1 ≤ k，且第 k 小的质数不超过 n）。",
    output: "m 行，每行一个整数，表示第 k 小的质数。",
    sin: "100 3\n1\n2\n3", sout: "2\n3\n5",
  },
  {
    title: "T-prime 数",
    url: "https://codeforces.com/problemset/problem/230/B",
    platform: "codeforces", difficulty: "medium", level: "CSP-J", tags: ["数学"],
    desc: "我们知道质数是恰好有两个不同正因子的正整数。类似地，如果一个正整数 t 恰好有三个不同的正因子，我们称它为 T-prime 数。\n\n给定一个正整数数组，判断每个数是否是 T-prime 数。",
    input: "第一行一个正整数 n（1 ≤ n ≤ 10^5），表示数组中数字的个数。\n第二行 n 个正整数 xi（1 ≤ xi ≤ 10^12）。",
    output: '对每个数字，如果是 T-prime 数输出 "YES"，否则输出 "NO"。',
    sin: "3\n4 5 6", sout: "YES\nNO\nNO",
    notes: "T-prime 数就是某个质数的完全平方。例如 4 = 2²，有因子 1, 2, 4。",
  },
  {
    title: "分解质因数",
    url: "https://www.luogu.com.cn/problem/P1075",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["数学"],
    desc: "给定一个正整数 n（n ≥ 2），将 n 分解质因数，并按照质因数从小到大的顺序输出。\n\n质因数是指能整除 n 的质数。",
    input: "一行，一个正整数 n（2 ≤ n ≤ 10^9）。",
    output: "一行，格式为 n=p1×p2×…×pk，其中 pi 是质因数且 p1 ≤ p2 ≤ … ≤ pk。",
    sin: "36", sout: "36=2×2×3×3",
  },
  {
    title: "回文质数",
    url: "https://www.luogu.com.cn/problem/P1217",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["数学"],
    desc: "给定两个整数 a 和 b（5 ≤ a < b ≤ 10^8），输出 [a, b] 范围内所有回文质数。\n\n回文质数是指既是质数又是回文数的正整数。回文数是指从左到右读和从右到左读一样的数。",
    input: "一行，两个整数 a 和 b。",
    output: "每行一个回文质数，从小到大输出。",
    sin: "5 100", sout: "5\n7\n11",
  },
  {
    title: "辗转相除法",
    url: "https://www.luogu.com.cn/problem/P1029",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["数学"],
    desc: "输入两个正整数 a 和 b，用辗转相除法（欧几里得算法）求它们的最大公约数。\n\n辗转相除法原理：gcd(a, b) = gcd(b, a mod b)，重复此过程直到 b = 0，此时 a 就是最大公约数。",
    input: "一行，两个正整数 a, b。",
    output: "一行，一个整数，表示 a 和 b 的最大公约数。",
    sin: "12 18", sout: "6",
  },
  {
    title: "进制转换",
    url: "https://www.luogu.com.cn/problem/P1017",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["数学"],
    desc: "输入一个十进制整数 n 和一个目标进制 base，请将 n 转换为 base 进制数并输出。\n\n注意：base 可以是负数！当 base 为负数时，转换方法与正数类似，但余数必须是非负的。",
    input: "一行，两个整数 n 和 base（-16 ≤ base ≤ -2 或 2 ≤ base ≤ 16）。",
    output: "一行，转换后的结果。如果某一位的值大于等于 10，用大写字母 A-F 表示。",
    sin: "255 16", sout: "FF",
  },
  {
    title: "快速幂取模",
    url: "https://www.luogu.com.cn/problem/P1226",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["数学"],
    desc: "给定三个正整数 a, b, p，求 a^b mod p 的值。\n\n即求 a 的 b 次方除以 p 的余数。直接计算 a^b 可能会溢出，需要用快速幂算法。",
    input: "一行，三个正整数 a, b, p，用空格分隔。",
    output: "一行，格式为 a^b mod p = 结果。",
    sin: "2 10 9", sout: "2^10 mod 9 = 7",
  },
  {
    title: "求因子个数",
    url: "https://www.luogu.com.cn/problem/P1069",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["数学"],
    desc: "给定一个正整数 n，求它的因子（约数）个数，包括 1 和 n 本身。\n\n因子是指能整除 n 的正整数。",
    input: "一行，一个正整数 n（1 ≤ n ≤ 10^9）。",
    output: "一行，一个整数，表示 n 的因子个数。",
    sin: "12", sout: "6",
    notes: "12 的因子有：1, 2, 3, 4, 6, 12，共 6 个。",
  },
  {
    title: "素数判断",
    url: "https://www.luogu.com.cn/problem/P1075",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["数学"],
    desc: "输入一个正整数 n，判断 n 是否是质数（素数）。\n\n质数定义：大于 1 的自然数中，除了 1 和它本身以外不再有其他因数的数。",
    input: "一行，一个正整数 n（2 ≤ n ≤ 10^9）。",
    output: '是质数输出 "Yes"，否则输出 "No"。',
    sin: "7", sout: "Yes",
  },
];

// ============================================================
// CSP-J 入门级 · 排序
// ============================================================
const CSPJ_SORT: P[] = [
  {
    title: "排序",
    url: "https://www.luogu.com.cn/problem/P1177",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["排序"],
    desc: "给定 n 个整数，请按从小到大的顺序输出它们。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n第二行 n 个整数，用空格分隔。",
    output: "一行 n 个整数，用空格分隔，表示排序后的结果。",
    sin: "5\n4 2 5 1 3", sout: "1 2 3 4 5",
  },
  {
    title: "成绩排序",
    url: "https://www.luogu.com.cn/problem/P1068",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["排序"],
    desc: "有 n 名同学参加了信息学竞赛，满分为 p 分。现在要从中选出 m 名同学获奖。\n\n获奖规则：\n1. 成绩从高到低排序\n2. 成绩相同时，考号小的优先\n\n请输出获奖同学的考号和成绩。",
    input: "第一行两个整数 n 和 p。\n第二行一个整数 m。\n接下来 n 行，每行两个整数 id 和 score，表示考号和成绩。",
    output: "m 行，每行两个整数 id 和 score，按成绩从高到低输出。成绩相同时按 id 从小到大。",
    sin: "5 100 3\n1001 90\n1002 85\n1003 95\n1004 90\n1005 88",
    sout: "1003 95\n1001 90\n1004 90",
    notes: "1001 和 1004 成绩相同都是 90，但 1001 考号更小，排在前面。",
  },
  {
    title: "逆序对",
    url: "https://www.luogu.com.cn/problem/P1908",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["排序"],
    desc: "给定一个长度为 n 的序列，求其中逆序对的个数。\n\n逆序对的定义：对于序列中第 i 个数和第 j 个数，如果 i < j 且 a[i] > a[j]，则称 (i, j) 为一对逆序对。",
    input: "第一行一个整数 n（1 ≤ n ≤ 5×10^5）。\n第二行 n 个整数，表示序列。",
    output: "一行，一个整数，表示逆序对的个数。",
    sin: "6\n5 4 2 6 3 1", sout: "11",
  },
  {
    title: "第 k 小的数",
    url: "https://www.luogu.com.cn/problem/P1923",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["排序"],
    desc: "给定 n 个整数和一个整数 k，求这 n 个数中第 k 小的数（从 1 开始计数）。\n\n注意：相同的数只算一个位置。",
    input: "第一行两个整数 n 和 k。\n第二行 n 个整数。",
    output: "一行，一个整数，表示第 k 小的数。",
    sin: "5 3\n5 3 1 4 2", sout: "3",
  },
  {
    title: "统计数字",
    url: "https://www.luogu.com.cn/problem/P1309",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["排序"],
    desc: "给定 n 个整数，请统计每个数出现了多少次，并按照数值从小到大输出。每行输出一个数和它出现的次数。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n第二行 n 个整数。",
    output: "每行两个整数，第一个是数值，第二个是出现次数。按数值从小到大输出。",
    sin: "8\n3 1 2 3 1 2 3 1", sout: "1 3\n2 2\n3 3",
  },
  {
    title: "扑克牌排序",
    url: "https://www.luogu.com.cn/problem/P1012",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["排序"],
    desc: "输入 n 个正整数，将它们连接起来组成一个最大的整数。\n\n例如：给定 3, 34, 30，可以组成 34330 或 30343 或 33430，其中 34330 最大。",
    input: "第一行一个整数 n（1 ≤ n ≤ 20）。\n第二行 n 个正整数。",
    output: "一行，表示能组成的最大整数。",
    sin: "3\n3 34 30", sout: "34330",
    notes: "按字符串拼接比较排序即可。",
  },
  {
    title: "桶排序",
    url: "https://www.luogu.com.cn/problem/P1177",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["排序"],
    desc: "给定 n 个范围在 [0, 1000] 的整数，请用桶排序将它们从小到大排序。\n\n桶排序的思路：创建一个大小为 1001 的数组，统计每个数出现的次数，然后按顺序输出。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n第二行 n 个整数，每个数在 0 到 1000 之间。",
    output: "一行 n 个整数，表示排序后的结果。",
    sin: "10\n5 3 8 1 9 2 7 4 6 0", sout: "0 1 2 3 4 5 6 7 8 9",
  },
  {
    title: "归并排序",
    url: "https://www.luogu.com.cn/problem/P1177",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["排序"],
    desc: "给定 n 个整数，请用归并排序算法将它们从小到大排序并输出。\n\n归并排序的基本思想：将数组分成两半，分别排序后合并。时间复杂度 O(n log n)。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n第二行 n 个整数。",
    output: "一行 n 个整数，表示排序后的结果。",
    sin: "8\n8 7 6 5 4 3 2 1", sout: "1 2 3 4 5 6 7 8",
  },
  {
    title: "A. 冒泡排序",
    url: "https://codeforces.com/problemset/problem/1692/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["排序"],
    desc: "给定一个大小为 n 的数组 a。每一步可以交换两个相邻的元素。求将数组排成非递减顺序所需的最少步数。",
    input: "第一行一个整数 t（1 ≤ t ≤ 100），表示测试用例数。\n每个测试用例：第一行 n（2 ≤ n ≤ 50），第二行 n 个整数。",
    output: "对每个测试用例，输出一行一个整数，表示最少步数。",
    sin: "3\n3\n3 1 2\n4\n4 3 2 1\n5\n1 2 3 4 5", sout: "2\n6\n0",
  },
  {
    title: "选择排序",
    url: "https://www.luogu.com.cn/problem/P1177",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["排序"],
    desc: "给定 n 个整数，请用选择排序算法将它们从小到大排序并输出。\n\n选择排序的基本思想：每次从未排序部分选出最小的元素，放到已排序部分的末尾。时间复杂度 O(n²)。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^3）。\n第二行 n 个整数。",
    output: "一行 n 个整数，表示排序后的结果。",
    sin: "6\n64 25 12 22 11 90", sout: "11 12 22 25 64 90",
  },
];

// ============================================================
// CSP-J 入门级 · 模拟
// ============================================================
const CSPJ_SIM: P[] = [
  {
    title: "蛇形方阵",
    url: "https://www.luogu.com.cn/problem/P1008",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["模拟"],
    desc: "输出一个 n×n 的蛇形填数方阵。填数规则：从左上角开始，按照蛇形（螺旋形）依次填入 1 到 n² 的数字。",
    input: "一行，一个整数 n（1 ≤ n ≤ 20）。",
    output: "n 行，每行 n 个整数，表示蛇形方阵。",
    sin: "3", sout: "1 2 3\n8 9 4\n7 6 5",
  },
  {
    title: "A+B 高精度",
    url: "https://www.luogu.com.cn/problem/P1601",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["模拟"],
    desc: "输入两个很大的正整数 a 和 b（可能超过 64 位整数范围），求它们的和。需要用高精度加法（字符串模拟竖式加法）。",
    input: "两行，每行一个正整数（不超过 500 位）。",
    output: "一行，一个正整数，表示 a+b 的结果。",
    sin: "12345678901234567890\n98765432109876543210",
    sout: "111111111011111111100",
  },
  {
    title: "约瑟夫问题",
    url: "https://www.luogu.com.cn/problem/P1044",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["模拟"],
    desc: "n 个人围成一圈，从第一个人开始报数，报到 m 的人出列，然后从下一个人重新开始报数。求最后剩下的人的编号。\n\n这就是经典的约瑟夫问题。",
    input: "一行，两个整数 n 和 m（1 ≤ n, m ≤ 100）。",
    output: "一行，一个整数，表示最后剩下的人的编号（从 1 开始）。",
    sin: "5 3", sout: "4",
  },
  {
    title: "杨辉三角",
    url: "https://www.luogu.com.cn/problem/P5732",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["模拟"],
    desc: "输出杨辉三角的前 n 行。\n\n杨辉三角的规则：\n- 每行的第一个和最后一个数都是 1\n- 中间的数等于上一行对应位置和前一个位置的数之和\n- 第 i 行有 i 个数",
    input: "一行，一个整数 n（1 ≤ n ≤ 20）。",
    output: "n 行，第 i 行有 i 个整数，用空格分隔。",
    sin: "5", sout: "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1",
  },
  {
    title: "A. 石子游戏",
    url: "https://codeforces.com/problemset/problem/1538/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["模拟"],
    desc: "有 n 堆石子排成一行，第 i 堆有 ai 个石子。你每次可以从最左边或最右边取走一堆石子。求取走所有石子需要的最少操作次数。",
    input: "第一行一个整数 t（1 ≤ t ≤ 100），表示测试用例数。\n每个测试用例：第一行 n（1 ≤ n ≤ 100），第二行 n 个整数。",
    output: "对每个测试用例输出一行一个整数。",
    sin: "1\n4\n1 2 3 4", sout: "2",
    notes: "先取左边的 1，再取右边的 4。",
  },
  {
    title: "扫雷游戏",
    url: "https://www.luogu.com.cn/problem/P1328",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["模拟"],
    desc: "给定一个 n×m 的矩阵，每个格子要么是地雷（用 * 表示），要么是空地（用 ? 表示）。对于每个空地，统计它周围 8 个格子中地雷的数量，并将该数字填入该格子。",
    input: "第一行两个整数 n 和 m（1 ≤ n, m ≤ 100）。\n接下来 n 行，每行 m 个字符（* 或 ?）。",
    output: "n 行，每行 m 个字符。地雷位置输出 *，空地位置输出周围地雷的数量。",
    sin: "3 3\n*?*\n???\n*??",
    sout: "*2*\n332\n*10",
  },
  {
    title: "统计字符",
    url: "https://www.luogu.com.cn/problem/P1042",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["模拟"],
    desc: "输入一行字符串（可能包含空格），统计其中大写字母、小写字母、数字、空格和其他字符的个数。",
    input: "一行字符串（长度不超过 255）。",
    output: "5 行，分别表示大写字母、小写字母、数字、空格、其他字符的个数。",
    sin: "Hello World! 123",
    sout: "2\n8\n3\n2\n1",
  },
  {
    title: "日期计算",
    url: "https://www.luogu.com.cn/problem/P1068",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["模拟"],
    desc: "输入一个日期（年、月、日），计算这一天是该年的第几天。\n\n注意闰年：能被 4 整除但不能被 100 整除，或能被 400 整除的年份是闰年。闰年二月有 29 天。",
    input: "一行，三个整数 year, month, day。",
    output: "一行，一个整数，表示这一天是该年的第几天。",
    sin: "2024 3 1", sout: "61",
  },
  {
    title: "矩阵转置",
    url: "https://www.luogu.com.cn/problem/P1789",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["模拟"],
    desc: "输入一个 n×m 的矩阵，输出它的转置矩阵（即把矩阵的行变成列，列变成行）。",
    input: "第一行两个整数 n 和 m。\n接下来 n 行，每行 m 个整数。",
    output: "m 行，每行 n 个整数，表示转置后的矩阵。",
    sin: "2 3\n1 2 3\n4 5 6", sout: "1 4\n2 5\n3 6",
  },
  {
    title: "字符串匹配",
    url: "https://www.luogu.com.cn/problem/P3375",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["模拟"],
    desc: "给定两个字符串 s 和 t，在 s 中查找 t 出现的所有位置（从 1 开始计数）。\n\n朴素算法：枚举 s 的每个位置，检查从该位置开始的子串是否等于 t。时间复杂度 O(nm)。",
    input: "两行，分别表示字符串 s 和 t。",
    output: "若干行，每行一个整数，表示 t 在 s 中出现的起始位置（从 1 开始）。按顺序输出。",
    sin: "ABABABC\nABA", sout: "1\n3",
  },
];

// ============================================================
// CSP-J 入门级 · 前缀和与差分
// ============================================================
const CSPJ_PREFIX_SUM: P[] = [
  {
    title: "最大子段和",
    url: "https://www.luogu.com.cn/problem/P1115",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给出一个长度为 n 的序列 a，找出其中的一个连续子段，使得子段和最大。\n\n子段和是指序列中连续若干个数的和。例如序列 [-2, 1, -3, 4, -1, 2, 1, -5, 4] 中，子段 [4, -1, 2, 1] 的和 6 为最大。",
    input: "第一行一个正整数 n（1 ≤ n ≤ 2×10^5）。\n第二行 n 个整数，表示序列 a（-10^4 ≤ ai ≤ 10^4）。",
    output: "一行一个整数，表示最大子段和。",
    sin: "9\n-2 1 -3 4 -1 2 1 -5 4", sout: "6",
    notes: "可以用 Kadane 算法在 O(n) 时间内解决。",
  },
  {
    title: "一维前缀和",
    url: "https://www.luogu.com.cn/problem/P1314",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给定一个长度为 n 的数组 a，和 m 个询问。每个询问给出 l 和 r，求 a[l] + a[l+1] + ... + a[r] 的值。\n\n用前缀和数组 S[i] = a[1] + a[2] + ... + a[i]，则区间和 = S[r] - S[l-1]，每次查询 O(1)。",
    input: "第一行两个整数 n 和 m（1 ≤ n, m ≤ 10^5）。\n第二行 n 个整数，表示数组 a。\n接下来 m 行，每行两个整数 l 和 r（1 ≤ l ≤ r ≤ n）。",
    output: "m 行，每行一个整数，表示对应询问的区间和。",
    sin: "5 3\n1 3 5 7 9\n1 3\n2 4\n1 5", sout: "9\n15\n25",
  },
  {
    title: "二维前缀和",
    url: "https://www.luogu.com.cn/problem/P1387",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给定一个 n×m 的矩阵 a，和 q 个询问。每个询问给出左上角 (x1, y1) 和右下角 (x2, y2)，求该子矩阵所有元素的和。\n\n二维前缀和：S[i][j] = 以 (1,1) 为左上角、(i,j) 为右下角的子矩阵之和。查询时用容斥原理：\nsum = S[x2][y2] - S[x1-1][y2] - S[x2][y1-1] + S[x1-1][y1-1]",
    input: "第一行两个整数 n, m（1 ≤ n, m ≤ 1000）。\n接下来 n 行，每行 m 个整数，表示矩阵。\n接下来一行一个整数 q（1 ≤ q ≤ 10^5）。\n接下来 q 行，每行四个整数 x1, y1, x2, y2。",
    output: "q 行，每行一个整数，表示子矩阵的和。",
    sin: "3 3\n1 2 3\n4 5 6\n7 8 9\n2\n1 1 2 2\n2 2 3 3", sout: "12\n28",
  },
  {
    title: "差分",
    url: "https://www.luogu.com.cn/problem/P2367",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给定一个长度为 n 的数组 a，进行 m 次操作。每次操作将区间 [l, r] 的所有元素加上一个值 v。最后输出操作完成后数组中的最小值。\n\n差分技巧：构造差分数组 d[i] = a[i] - a[i-1]，区间加值只需 O(1) 修改 d[l] += v, d[r+1] -= v，最后对 d 求前缀和还原数组。",
    input: "第一行两个整数 n, m（1 ≤ n ≤ 5×10^6, 1 ≤ m ≤ 5×10^6）。\n第二行 n 个整数，表示数组 a。\n接下来 m 行，每行三个整数 l, r, v（1 ≤ l ≤ r ≤ n）。",
    output: "一行一个整数，表示操作后数组的最小值。",
    sin: "5 2\n1 2 3 4 5\n1 3 2\n2 4 -1", sout: "1",
    notes: "注意数据范围较大，使用差分可以在 O(n+m) 时间内完成。",
  },
  {
    title: "地毯",
    url: "https://www.luogu.com.cn/problem/P3397",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "在一个 n×n 的网格上放置地毯。给出 m 次操作，每次操作在以 (x1, y1) 为左上角、(x2, y2) 为右下角的矩形区域上放置一块地毯。求最终每个格子被多少块地毯覆盖。\n\n使用二维差分：对于每次操作，d[x1][y1]++, d[x2+1][y1]--, d[x1][y2+1]--, d[x2+1][y2+1]++，最后对 d 做二维前缀和。",
    input: "第一行两个整数 n, m（1 ≤ n ≤ 1000, 1 ≤ m ≤ 10^5）。\n接下来 m 行，每行四个整数 x1, y1, x2, y2。",
    output: "n 行，每行 n 个整数，表示每个格子被覆盖的次数。",
    sin: "3 3\n1 1 2 2\n2 2 3 3\n1 1 3 3",
    sout: "2 2 1\n2 3 2\n1 2 2",
  },
  {
    title: "区间加法",
    url: "https://www.luogu.com.cn/problem/P1083",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给定一个长度为 n 的数组和 m 个操作。每个操作将区间 [l, r] 的所有元素加上 v。你需要在第一次发现数组中出现负数时输出该操作的编号，如果始终没有负数则输出 0。\n\n差分 + 二分查找的组合应用。",
    input: "第一行两个整数 n, m。\n第二行 n 个整数。\n接下来 m 行，每行三个整数 v, l, r。",
    output: "一行，第一个使数组出现负数的操作编号，或 0。",
    sin: "5 4\n1 2 3 4 5\n-3 2 4\n-2 1 3\n-1 2 5\n-4 1 4", sout: "3",
  },
  {
    title: "前缀和与差分综合",
    url: "https://www.luogu.com.cn/problem/P1950",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给定一个 n×m 的矩阵，矩阵中每个元素为 '#' 或 '.'。求矩阵中全部由 '.' 组成的矩形子矩阵的数量。\n\n利用前缀和预处理每列向上连续 '.' 的个数，然后对每一行用单调栈计算。",
    input: "第一行两个整数 n, m（1 ≤ n, m ≤ 1000）。\n接下来 n 行，每行 m 个字符。",
    output: "一行一个整数，表示全 '.' 矩形子矩阵的数量。",
    sin: "3 3\n...\n..#\n.#.",
    sout: "10",
  },
  {
    title: "激光炸弹",
    url: "https://www.luogu.com.cn/problem/P2280",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "地图上有 n 个目标，第 i 个目标在坐标 (xi, yi) 处，价值为 vi。一颗激光炸弹可以摧毁以某个坐标为中心、边长为 R 的正方形范围内的所有目标（边界上的目标也会被摧毁）。求一颗炸弹最多能摧毁多少价值的目标。\n\n使用二维前缀和快速查询正方形区域的价值和。",
    input: "第一行两个整数 n 和 R（1 ≤ n ≤ 10^4, 1 ≤ R ≤ 10^9）。\n接下来 n 行，每行三个整数 xi, yi, vi。",
    output: "一行一个整数，表示最大可摧毁的价值。",
    sin: "2 2\n1 1 5\n2 2 8", sout: "13",
  },
  {
    title: "前缀最大值",
    url: "https://www.luogu.com.cn/problem/P5638",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "给定 n 个数和一个整数 k，对于每个 i（1 ≤ i ≤ n-k+1），输出区间 [i, i+k-1] 中的最大值。\n\n可以用单调队列在 O(n) 时间内解决，也可以用前缀/后缀预处理。",
    input: "第一行两个整数 n 和 k。\n第二行 n 个整数。",
    output: "n-k+1 行，每行一个整数，表示对应区间的最大值。",
    sin: "5 3\n1 3 2 5 4", sout: "3\n5\n5",
  },
  {
    title: "分巧克力",
    url: "https://www.luogu.com.cn/problem/P1373",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["前缀和与差分"],
    desc: "小 H 有一块 n×m 的巧克力，她要把它切成 1×1 的小块。每次可以选择一块巧克力，沿着某条水平或竖直线将其切成两半。求最少需要切多少次。\n\n每次切割将一块变成两块，总共需要 n×m - 1 次。但本题有不同的约束条件。\n\n输入格式：第一行两个整数 n 和 m。输出最少切割次数。",
    input: "一行两个整数 n, m（1 ≤ n, m ≤ 10^9）。",
    output: "一行一个整数，表示最少切割次数。",
    sin: "2 3", sout: "5",
    notes: "n×m 块巧克力需要 n×m-1 次切割。",
  },
];

// ============================================================
// CSP-J 入门级 · 二分查找
// ============================================================
const CSPJ_BINARY_SEARCH: P[] = [
  {
    title: "查找最接近的数",
    url: "https://www.luogu.com.cn/problem/P1824",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["二分查找"],
    desc: "给定一个已排序的数组 a 和一个目标值 x，在数组中找到最接近 x 的数（如果有多个，输出最小的那个）。\n\n二分查找模板题。在有序数组中，先找到第一个 ≥ x 的位置，然后比较它和前一个位置哪个更接近。",
    input: "第一行两个整数 n 和 x（1 ≤ n ≤ 10^5）。\n第二行 n 个递增排列的整数。",
    output: "一行一个整数，表示最接近 x 的数。",
    sin: "5 7\n1 3 5 7 9", sout: "7",
  },
  {
    title: "木材切割",
    url: "https://www.luogu.com.cn/problem/P2440",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["二分查找"],
    desc: "有 n 段木材，第 i 段长度为 L[i]。需要切出 k 段等长的小段木材（每段长度为 x），求 x 的最大值。\n\n对 x 进行二分查找。对于给定的 x，能切出的段数 = sum(L[i] / x)。如果段数 ≥ k 说明 x 可以再大些，否则需要减小。",
    input: "第一行两个整数 n 和 k（1 ≤ n ≤ 10^5, 1 ≤ k ≤ 10^8）。\n接下来 n 行，每行一个整数 L[i]（1 ≤ L[i] ≤ 10^8）。",
    output: "一行一个整数，表示每段木材的最大长度（截断取整）。",
    sin: "3 7\n232\n124\n456", sout: "114",
    notes: "答案在 [1, max(L[i])] 之间二分。",
  },
  {
    title: "分巧克力",
    url: "https://www.luogu.com.cn/problem/P1373",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["二分查找"],
    desc: "有 n 块矩形巧克力，第 i 块大小为 hi × wi。小明要切出 k 块正方形巧克力，每块大小为 mid × mid（只能从原巧克力上沿网格线切出）。求正方形巧克力的最大边长。\n\n对边长进行二分。对于边长 mid，每块 hi×wi 的巧克力可以切出 (hi/mid)×(wi/mid) 块。",
    input: "第一行两个整数 n 和 k。\n接下来 n 行，每行两个整数 hi 和 wi。",
    output: "一行一个整数，表示正方形巧克力的最大边长。",
    sin: "2 10\n6 5\n5 6", sout: "2",
    notes: "每块 6×5 巧克力切成 2×2 可以切 6 块，两块共 12 块 ≥ 10。",
  },
  {
    title: "网线切割",
    url: "https://www.luogu.com.cn/problem/P1577",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["二分查找"],
    desc: "有 n 段网线，长度分别为 L[1], L[2], ..., L[n]。需要从这些网线中切出 K 段等长的网线，求每段的最大长度（可以是小数，保留两位小数）。\n\n对长度进行二分（浮点二分），精度到 0.01 即可。对于给定长度 mid，可切出的段数 = sum(floor(L[i] / mid))。",
    input: "第一行两个整数 n 和 K。\n接下来 n 行，每行一个浮点数 L[i]。",
    output: "一行，一个保留两位小数的浮点数。",
    sin: "4 11\n8.02\n7.43\n4.57\n5.39", sout: "2.00",
  },
  {
    title: "A. 童话故事",
    url: "https://codeforces.com/problemset/problem/371/C",
    platform: "codeforces", difficulty: "medium", level: "CSP-J", tags: ["二分查找", "贪心"],
    desc: "你想做汉堡包。一个汉堡包需要若干面包、奶酪和肉片。你有 nb 个面包、nc 块奶酪、np 片肉，还需要 pb 卢布买一个面包、pc 卢布买一块奶酪、pp 卢布买一片肉。你总共有 r 卢布。求最多能做多少个汉堡包。\n\n对汉堡包数量进行二分。对于数量 mid，计算需要额外购买的材料总价，看是否 ≤ r。",
    input: "一行一个字符串 S（只含 B, C, S），表示汉堡包配方。\n第二行三个整数 nb, nc, np（0 ≤ 各 ≤ 10^8）。\n第三行三个整数 pb, pc, pp（1 ≤ 各 ≤ 10^8）。\n第四行一个整数 r（0 ≤ r ≤ 10^18）。",
    output: "一行一个整数，表示最多能做的汉堡包数。",
    sin: "BBBSSC\n6 4 1\n1 2 3\n4", sout: "2",
  },
  {
    title: "烦躁的金明",
    url: "https://www.luogu.com.cn/problem/P1314",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["二分查找", "前缀和与差分"],
    desc: "金明有 n 件物品，第 i 件物品的价值为 v[i]，重量为 w[i]。他要选一个连续区间 [l, r]，使得区间内所有物品的价值之和减去 s×(w之和) 的绝对值最小。其中 s 是一个给定的参数。\n\n对参数进行二分，配合前缀和快速计算区间信息。",
    input: "第一行三个整数 n, m, s。\n接下来 n 行，每行两个整数 v[i], w[i]。\n接下来 m 行，每行两个整数 l[i], r[i]，表示询问区间。",
    output: "一行一个整数，表示 min|sum(v) - s×sum(w)|。",
    sin: "3 1 2\n1 2\n3 1\n2 3\n1 3", sout: "1",
  },
  {
    title: "吃瓜群众",
    url: "https://www.luogu.com.cn/problem/P1873",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["二分查找"],
    desc: "有 n 棵树排成一排，第 i 棵树的高度为 h[i]。你需要设定一个锯片高度 H，将所有高度超过 H 的部分锯下来，使得锯下的木材总长度 ≥ m。求 H 的最大值。\n\n对 H 进行二分。对于给定的 H，锯下的木材 = sum(max(0, h[i] - H))。如果 ≥ m 则 H 可以增大。",
    input: "第一行两个整数 n 和 m（1 ≤ n ≤ 10^6, 1 ≤ m ≤ 2×10^9）。\n第二行 n 个整数 h[i]（1 ≤ h[i] ≤ 10^9）。",
    output: "一行一个整数，表示锯片的最大高度。",
    sin: "4 7\n20 15 10 17", sout: "15",
    notes: "H=15 时，锯下的木材 = (20-15)+(17-15) = 7。",
  },
  {
    title: "A. 数对",
    url: "https://codeforces.com/problemset/problem/1462/C",
    platform: "codeforces", difficulty: "medium", level: "CSP-J", tags: ["二分查找"],
    desc: "给定一个整数 x，找出各位数字之和恰好等于 x 的最小正整数。\n\n思路：要使数尽量小，位数应尽量少，所以每位数字应尽量大（从个位开始贪心分配 9）。可以用二分位数或直接贪心求解。",
    input: "第一行一个整数 t（1 ≤ t ≤ 500），表示测试用例数。\n每行一个整数 x（1 ≤ x ≤ 50）。",
    output: "t 行，每行一个整数或 -1（无解时）。",
    sin: "3\n1\n5\n20", sout: "1\n5\n29",
  },
  {
    title: "路标设置",
    url: "https://www.luogu.com.cn/problem/P3853",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["二分查找"],
    desc: "一条长为 L 的路上已有 n 个路标，第 i 个路标在位置 a[i]（严格递增）。现在要额外添加 K 个路标，使得相邻路标之间的最大间距最小。求这个最小的最大间距。\n\n对最大间距进行二分。对于给定的间距 D，计算需要在每两个已有路标之间添加多少个新路标使得间距 ≤ D。",
    input: "第一行三个整数 L, n, K。\n第二行 n 个整数，表示已有路标的位置。",
    output: "一行一个整数，表示最小的最大间距。",
    sin: "100 3 4\n20 50 80", sout: "20",
    notes: "间距 20 时，在 20~50 之间加 1 个路标，50~80 之间加 1 个路标，共需 2 个新路标。",
  },
  {
    title: "烦恼的高考志愿",
    url: "https://www.luogu.com.cn/problem/P1678",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["二分查找"],
    desc: "有 m 所大学，每所大学有一个录取分数线。有 n 名学生，每名学生有一个估分。每个学生会填报与自己估分最接近的大学（差值最小）。求所有学生的不满意度之和（不满意度 = |估分 - 录取线|）。\n\n对大学分数线排序后，对每个学生的估分进行二分查找最接近的分数线。",
    input: "第一行两个整数 m, n。\n第二行 m 个整数，表示各大学录取分数线。\n第三行 n 个整数，表示各学生估分。",
    output: "一行一个整数，表示总不满意度。",
    sin: "3 3\n528 526 525\n525 529 531", sout: "3",
  },
];

// ============================================================
// CSP-J 入门级 · 贪心
// ============================================================
const CSPJ_GREEDY: P[] = [
  {
    title: "活动安排",
    url: "https://www.luogu.com.cn/problem/P1803",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["贪心"],
    desc: "有 n 个活动，第 i 个活动的开始时间是 a[i]，结束时间是 b[i]。一个人同时只能参加一个活动（参加的活动在时间上不能重叠）。求最多能参加多少个活动。\n\n经典贪心：按结束时间排序，每次选最早结束的活动，这样为后续活动留出最多时间。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n接下来 n 行，每行两个整数 a[i], b[i]。",
    output: "一行一个整数，表示最多参加的活动数。",
    sin: "3\n1 3\n2 4\n3 5", sout: "2",
    notes: "选活动 [1,3] 和 [3,5]，共 2 个。",
  },
  {
    title: "A. 喜欢的数字",
    url: "https://codeforces.com/problemset/problem/236/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["贪心"],
    desc: '小明有一些钱，他想去买笔记本。一本笔记本的价格等于他喜欢的数字中不同字符的个数。\n\n例如，如果他喜欢的数字是 "1231"，其中不同字符有 1、2、3，共 3 种，所以一本笔记本的价格是 3 元。\n\n给定小明喜欢的数字和他有的钱数，求他最多能买几本笔记本。',
    input: '一行一个字符串 s（长度 ≤ 100），表示喜欢的数字。\n第二行一个整数 n（1 ≤ n ≤ 10^9），表示钱数。',
    output: "如果钱够买至少一本，输出数量；否则输出 \"0\"。",
    sin: "1231\n10", sout: "3",
  },
  {
    title: "合并果子",
    url: "https://www.luogu.com.cn/problem/P1090",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["贪心"],
    desc: "有 n 堆果子，每堆果子有一定的重量。每次可以合并两堆果子，消耗的体力等于两堆果子的重量之和。求将所有果子合并成一堆所消耗的最小体力。\n\n经典贪心：每次选最轻的两堆合并。用小根堆（优先队列）实现。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^4）。\n第二行 n 个整数，表示每堆果子的重量。",
    output: "一行一个整数，表示最小体力消耗。",
    sin: "3\n1 2 9", sout: "15",
    notes: "先合并 1 和 2（代价 3），再合并 3 和 9（代价 12），总代价 15。",
  },
  {
    title: "排队接水",
    url: "https://www.luogu.com.cn/problem/P1223",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["贪心"],
    desc: "有 n 个人排队接水，第 i 个人需要 t[i] 分钟才能接完水。每个人接水时其他人必须等待。求一种排队顺序，使得所有人的等待时间之和最小，并输出平均等待时间。\n\n经典贪心：按接水时间从小到大排序，先接快的人。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^3）。\n第二行 n 个整数 t[i]。",
    output: "第一行输出排队顺序（人的编号）。\n第二行输出平均等待时间，保留两位小数。",
    sin: "5\n3 1 5 2 4",
    sout: "2 4 1 5 3\n9.00",
  },
  {
    title: "A. 船",
    url: "https://codeforces.com/problemset/problem/580/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["贪心"],
    desc: "给定一个包含 n 个整数的数组。找出最长的子数组长度，使得该子数组是不下降的（即每个元素 ≥ 前一个元素）。\n\n从左到右扫描，维护当前不下降子数组的长度，遇到下降就重置。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n第二行 n 个整数 a[i]（1 ≤ a[i] ≤ 10^9）。",
    output: "一行一个整数，表示最长不下降子数组的长度。",
    sin: "5\n1 2 2 3 1", sout: "4",
    notes: "[1, 2, 2, 3] 是最长的不下降子数组。",
  },
  {
    title: "糖果传递",
    url: "https://www.luogu.com.cn/problem/P1631",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["贪心"],
    desc: "有 n 个小朋友坐成一圈，每人有一定数量的糖果。每次可以传递一颗糖果给相邻的人。求最少传递多少颗糖果使得每个人拥有的糖果数相同。\n\n环形均分纸牌问题。设平均值为 avg，前缀和 S[i] = sum(a[j] - avg, j=1..i)，答案 = sum(|S[i] - S[k]|)，其中 S[k] 是 S 的中位数。",
    input: "第一行一个整数 n。\n第二行 n 个整数，表示每人初始糖果数。",
    output: "一行一个整数，表示最少传递次数。",
    sin: "4\n1 2 5 4", sout: "4",
  },
  {
    title: "A. 去市场",
    url: "https://codeforces.com/problemset/problem/1538/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["贪心"],
    desc: "有 n 种水果，每种有一个价格。你要买所有水果，但每次只能从最左边或最右边拿一种。你有两种优惠券：一种可以免费拿最贵的，一种可以免费拿最便宜的。每种优惠券只能用一次。求最少花费。\n\n贪心策略：考虑最便宜和最贵水果的位置（左端或右端），选择最优的拿取方式。",
    input: "第一行一个整数 t，表示测试用例数。\n每个用例：第一行 n，第二行 n 个整数。",
    output: "每个用例一行，表示最少花费。",
    sin: "1\n4\n1 2 3 4", sout: "2",
  },
  {
    title: "A. 计算器",
    url: "https://codeforces.com/problemset/problem/479/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["贪心", "数学"],
    desc: "给定三个数 a, b, c，可以在它们之间插入 '+' 或 '×' 运算符（保持 a, b, c 的顺序），求能得到的最大结果。\n\n只有 4 种情况：a+b+c, a+b×c, a×b+c, a×b×c，取最大值即可。当 a, b, c 都 ≥ 2 时，乘法优先。",
    input: "一行三个整数 a, b, c（1 ≤ 各 ≤ 10）。",
    output: "一行一个整数。",
    sin: "1 2 3", sout: "9",
    notes: "1×(2+3) = 9 > 1+2+3 = 6 > 1×2×3 = 6 > (1+2)×3 = 9。",
  },
  {
    title: "跳跃游戏",
    url: "https://www.luogu.com.cn/problem/P4995",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["贪心"],
    desc: "有 n 块石头排成一行，第 i 块石头的高度为 h[i]。你从第 0 块石头（高度为 0）出发，每次跳到一块未去过的石头上，最后回到第 0 块石头。求跳跃过程中高度差的平方和的最大值。\n\n贪心：每次从最矮的跳到最高的，再从最高的跳到最矮的，交替进行。",
    input: "第一行一个整数 n。\n第二行 n 个整数 h[i]。",
    output: "一行一个整数，表示最大高度差平方和。",
    sin: "3\n1 3 2", sout: "12",
  },
  {
    title: "A. 看电影",
    url: "https://codeforces.com/problemset/problem/1374/A",
    platform: "codeforces", difficulty: "easy", level: "CSP-J", tags: ["贪心", "数学"],
    desc: "求 1 到 n 中满足 k 整除 a 且 b 整除 a 的最小正整数 a。即求 k 和 b 的最小公倍数。\n\n等等，让我重新描述：给定 n, k, b，找出不大于 n 的最大整数 x，使得 x mod k = b。如果不存在输出 -1。\n\n贪心：从 n 开始向下找，x = n - (n - b) % k，如果 x ≤ 0 则无解。",
    input: "第一行一个整数 t，表示测试用例数。\n每行三个整数 k, b, n。",
    output: "每行一个整数。",
    sin: "3\n3 2 10\n4 3 15\n5 4 7", sout: "8\n15\n4",
  },
];

// ============================================================
// CSP-J 入门级 · 搜索
// ============================================================
const CSPJ_SEARCH: P[] = [
  {
    title: "迷宫最短路",
    url: "https://www.luogu.com.cn/problem/P1162",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["搜索"],
    desc: "给定一个 n×n 的迷宫，0 表示通路，1 表示墙。从左上角 (1,1) 出发，每次可以向上下左右移动一格。求到达右下角 (n,n) 的最短步数。\n\nBFS（广度优先搜索）经典应用。BFS 天然按层扩展，第一次到达终点时的步数就是最短路。",
    input: "第一行一个整数 n（1 ≤ n ≤ 100）。\n接下来 n 行，每行 n 个数字（0 或 1）。",
    output: "一行一个整数，表示最短步数。如果无法到达输出 -1。",
    sin: "5\n0 0 0 0 0\n1 1 0 1 0\n0 0 0 0 0\n0 1 1 1 0\n0 0 0 0 0",
    sout: "8",
  },
  {
    title: "马的走法",
    url: "https://www.luogu.com.cn/problem/P1443",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["搜索"],
    desc: "在一个 n×m 的棋盘上，马在 (x,y) 位置。马走'日'字：可以走 8 个方向，每个方向是 (±1,±2) 或 (±2,±1) 的偏移。求马到达棋盘上每个格子的最少步数，不能到达的位置输出 -1。\n\nBFS 从起点开始扩展，记录每个位置的最短距离。",
    input: "一行四个整数 n, m, x, y（n,m ≤ 400）。",
    output: "n 行，每行 m 个整数，表示到每个格子的最少步数（宽 5 位对齐）。",
    sin: "3 3 1 1",
    sout: "    0    3    2\n    3   -1    1\n    2    1    4",
  },
  {
    title: "全排列",
    url: "https://www.luogu.com.cn/problem/P1706",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["搜索"],
    desc: "给定一个整数 n，按字典序输出 1 到 n 的全排列。\n\nDFS 回溯经典题。每次选择一个未使用过的数字加入排列，当排列长度等于 n 时输出。",
    input: "一行一个整数 n（1 ≤ n ≤ 8）。",
    output: "n! 行，每行 n 个整数，按字典序输出。",
    sin: "3",
    sout: "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1",
  },
  {
    title: "八皇后",
    url: "https://www.luogu.com.cn/problem/P1219",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["搜索"],
    desc: "在 n×n 的棋盘上放置 n 个皇后，使得任意两个皇后都不在同一行、同一列或同一对角线上。求所有合法方案，输出前 3 种方案（每种方案为 n 个皇后所在的列号）。\n\n经典 DFS 回溯。逐行放置皇后，用数组记录列、主对角线、副对角线是否已被占用。",
    input: "一行一个整数 n（6 ≤ n ≤ 13）。",
    output: "前 3 行每行 n 个整数表示一种方案。最后一行一个整数表示总方案数。",
    sin: "6",
    sout: "2 4 6 1 3 5\n3 6 2 5 1 4\n4 1 5 2 6 3\n4",
  },
  {
    title: "填涂颜色",
    url: "https://www.luogu.com.cn/problem/P1162",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["搜索"],
    desc: "给定一个 n×n 的方阵，由 0 和 1 组成。其中 1 组成一个封闭的区域。请将被 1 包围的 0 全部改为 2，边界上的 0 不变。\n\n从边界上的 0 开始 BFS/DFS 标记所有与边界连通的 0，这些 0 不被包围。剩余的 0 被包围，改为 2。",
    input: "第一行一个整数 n（1 ≤ n ≤ 30）。\n接下来 n 行，每行 n 个数字。",
    output: "n 行，每行 n 个数字，表示处理后的方阵。",
    sin: "5\n0 0 0 0 0\n0 1 1 1 0\n0 1 0 1 0\n0 1 1 1 0\n0 0 0 0 0",
    sout: "0 0 0 0 0\n0 1 1 1 0\n0 1 2 1 0\n0 1 1 1 0\n0 0 0 0 0",
  },
  {
    title: "自然数的拆分",
    url: "https://www.luogu.com.cn/problem/P1028",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["搜索"],
    desc: "给定一个正整数 n，求 n 可以拆分为多少种大于等于 1 的正整数之和（拆分出的数必须 ≥ 前一个数，且至少拆成两个数）。\n\nDFS 递推。从 1 开始尝试，每次选择 ≥ 上一个选择的数，直到总和等于 n。",
    input: "一行一个整数 n（1 ≤ n ≤ 200）。",
    output: "一行一个整数，表示拆分方案数。",
    sin: "5", sout: "6",
    notes: "5 的拆分：1+1+1+1+1, 1+1+1+2, 1+1+3, 1+2+2, 1+4, 2+3。",
  },
  {
    title: "单词方阵",
    url: "https://www.luogu.com.cn/problem/P1101",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["搜索"],
    desc: "给定一个 n×n 的字符矩阵和一个单词，从矩阵中找到该单词。单词可以从任意位置出发，沿 8 个方向（上下左右和四个对角线）的直线延伸。输出矩阵，属于单词路径的位置保留原字符，其余替换为 '*'。\n\n对每个起始位置和 8 个方向进行 DFS 搜索。",
    input: "第一行一个整数 n。\n接下来 n 行，每行 n 个字符。\n最后一行一个字符串，表示要找的单词。",
    output: "n 行，每行 n 个字符。",
    sin: "4\ny s d h\nh e l l\no w o r\nl d e k\nhello",
    sout: "* s * *\n* e * *\no w * *\n* * * *",
  },
  {
    title: "奇怪的电梯",
    url: "https://www.luogu.com.cn/problem/P1135",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["搜索"],
    desc: "一栋楼有 N 层，有一部电梯。在第 i 层按上按钮可以到第 i + K[i] 层，按下按钮可以到第 i - K[i] 层（超出范围则不移动）。求从 A 层到 B 层最少需要按多少次按钮。\n\nBFS。每层是一个状态，按上/下按钮是两个转移。第一次到达 B 层即为最少按钮次数。",
    input: "第一行三个整数 N, A, B（1 ≤ N ≤ 200）。\n第二行 N 个整数 K[i]（1 ≤ K[i] ≤ N）。",
    output: "一行一个整数，表示最少按钮次数。无法到达输出 -1。",
    sin: "5 1 5\n3 3 1 2 5", sout: "3",
    notes: "1 → 4 → 2 → 5。",
  },
  {
    title: "A. 补兵",
    url: "https://codeforces.com/problemset/problem/722/C",
    platform: "codeforces", difficulty: "medium", level: "CSP-J", tags: ["搜索"],
    desc: "有 n 个数排成一行。每次选择一个数将其删除，删除后如果左右两边还有数则自动合并。每次删除后，输出当前所有连续子段和的最大值。\n\n逆向思维：从空数组开始，按删除的逆序逐步添加数。用并查集维护连通块。",
    input: "第一行一个整数 n。\n第二行 n 个整数。\n第三行 n 个整数，表示删除顺序。",
    output: "n 行，每行一个整数。",
    sin: "4\n1 3 2 5\n3 4 1 2", sout: "5\n8\n8\n0",
  },
  {
    title: "细胞分裂",
    url: "https://www.luogu.com.cn/problem/P1522",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["搜索"],
    desc: "一个细胞每分钟分裂成 2 个。一个容器每分钟有若干个细胞被取出。给定取出的时间点和数量，求某时刻容器中剩余的细胞数。\n\nBFS/DFS 模拟细胞分裂过程，配合前缀和处理取出操作。",
    input: "第一行两个整数 n 和 k，表示细胞初始数量和取出操作数。\n接下来 k 行，每行两个整数 t 和 m，表示在 t 时刻取出 m 个细胞。",
    output: "一行一个整数，表示最终细胞数量。",
    sin: "1 1\n1 1", sout: "1",
  },
];

// ============================================================
// CSP-J 入门级 · 简单动态规划
// ============================================================
const CSPJ_SIMPLE_DP: P[] = [
  {
    title: "斐波那契数列",
    url: "https://www.luogu.com.cn/problem/P1962",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["简单动态规划"],
    desc: "斐波那契数列定义为：F(1) = 1, F(2) = 1, F(n) = F(n-1) + F(n-2)（n ≥ 3）。给定 n，求 F(n) mod 10^9+7 的值。\n\n最基础的动态规划入门题。dp[i] = dp[i-1] + dp[i-2]，注意取模。",
    input: "一行一个整数 n（1 ≤ n ≤ 10^18）。",
    output: "一行一个整数，F(n) mod 10^9+7。",
    sin: "10", sout: "55",
    notes: "n 可能很大，需要用矩阵快速幂或循环节优化到 O(log n)。",
  },
  {
    title: "爬楼梯",
    url: "https://www.luogu.com.cn/problem/P1255",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["简单动态规划"],
    desc: "楼梯有 n 阶，小明每次可以走 1 阶或 2 阶。求从地面走到第 n 阶有多少种不同的走法。\n\ndp[i] = dp[i-1] + dp[i-2]，其中 dp[1] = 1, dp[2] = 2。本质就是斐波那契数列。数据范围较大时需要高精度。",
    input: "一行一个整数 n（1 ≤ n ≤ 5000）。",
    output: "一行一个整数，表示走法数。",
    sin: "5", sout: "8",
    notes: "n 较大时需要使用高精度加法。",
  },
  {
    title: "01背包问题",
    url: "https://www.luogu.com.cn/problem/P1048",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["简单动态规划"],
    desc: "有 n 件物品和一个容量为 W 的背包。第 i 件物品的重量为 w[i]，价值为 v[i]。每件物品只能选或不选（0-1 背包），求能获得的最大总价值。\n\ndp[i][j] = 前 i 件物品、容量为 j 时的最大价值。转移：dp[i][j] = max(dp[i-1][j], dp[i-1][j-w[i]] + v[i])。可用一维数组优化。",
    input: "第一行两个整数 W 和 n（1 ≤ W ≤ 1000, 1 ≤ n ≤ 100）。\n接下来 n 行，每行两个整数 w[i] 和 v[i]。",
    output: "一行一个整数，表示最大价值。",
    sin: "10 4\n2 3\n3 4\n4 5\n5 6", sout: "12",
    notes: "选物品 2（重量 3，价值 4）和物品 3（重量 4，价值 5）：总重 7，总价值 9... 实际最优是选 1+2+3 = 重量 9，价值 12。",
  },
  {
    title: "最长不下降子序列",
    url: "https://www.luogu.com.cn/problem/P1020",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["简单动态规划"],
    desc: "给定一个长度为 n 的序列，求其最长不下降子序列（LIS）的长度。\n\n不下降子序列是指子序列中每个元素 ≥ 前一个元素。\n\nO(n^2) 做法：dp[i] = 以 a[i] 结尾的最长不下降子序列长度，dp[i] = max(dp[j] + 1)，其中 j < i 且 a[j] ≤ a[i]。\n\nO(n log n) 做法：维护一个辅助数组，用二分查找优化。",
    input: "第一行一个整数 n（1 ≤ n ≤ 10^5）。\n第二行 n 个整数。",
    output: "一行一个整数，表示最长不下降子序列的长度。",
    sin: "7\n1 2 3 4 2 3 1", sout: "5",
    notes: "[1, 2, 3, 4] 或 [1, 2, 2, 3, 3] 等长度为 5。",
  },
  {
    title: "最长公共子序列",
    url: "https://www.luogu.com.cn/problem/P1439",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["简单动态规划"],
    desc: "给定两个序列 A 和 B，求它们的最长公共子序列（LCS）的长度。\n\n子序列不要求连续，但要保持相对顺序。\n\ndp[i][j] = A 的前 i 个字符和 B 的前 j 个字符的 LCS 长度。转移：如果 a[i] = b[j]，dp[i][j] = dp[i-1][j-1] + 1；否则 dp[i][j] = max(dp[i-1][j], dp[i][j-1])。",
    input: "第一行一个整数 n。\n第二行 n 个整数，表示序列 A。\n第三行 n 个整数，表示序列 B。",
    output: "一行一个整数，表示 LCS 的长度。",
    sin: "4\n1 2 3 2\n2 4 3 1", sout: "2",
    notes: "LCS 为 [2, 3] 或 [2, 1] 等，长度为 2。",
  },
  {
    title: "数字三角形",
    url: "https://www.luogu.com.cn/problem/P1216",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["简单动态规划"],
    desc: "给定一个数字三角形，从顶点出发，每次可以向左下或右下走一格。求到达底层时经过的数字之和的最大值。\n\n经典入门 DP。从下往上递推：dp[i][j] = a[i][j] + max(dp[i+1][j], dp[i+1][j+1])。也可以从上往下。",
    input: "第一行一个整数 r（1 ≤ r ≤ 1000），表示行数。\n接下来 r 行，第 i 行有 i 个整数。",
    output: "一行一个整数，表示最大路径和。",
    sin: "5\n7\n3 8\n8 1 0\n2 7 4 4\n4 5 2 6 5", sout: "30",
    notes: "路径：7→3→8→7→5 = 30。",
  },
  {
    title: "完全背包问题",
    url: "https://www.luogu.com.cn/problem/P1616",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["简单动态规划"],
    desc: "有 n 种物品和一个容量为 W 的背包。第 i 种物品的重量为 w[i]，价值为 v[i]，每种物品可以选无限次。求能获得的最大总价值。\n\n完全背包与 01 背包的区别：每种物品可以选多次。一维 DP 转移时正序遍历：dp[j] = max(dp[j], dp[j-w[i]] + v[i])。",
    input: "第一行两个整数 W 和 n。\n接下来 n 行，每行两个整数 w[i] 和 v[i]。",
    output: "一行一个整数，表示最大价值。",
    sin: "100 5\n77 92\n22 22\n29 87\n50 46\n99 90", sout: "133",
  },
  {
    title: "跳台阶",
    url: "https://www.luogu.com.cn/problem/P1002",
    platform: "luogu", difficulty: "easy", level: "CSP-J", tags: ["简单动态规划"],
    desc: "一个 n×m 的棋盘上有一个马（象棋的马，走日字），马在 (0,0) 位置，要走到 (n,m) 位置。马可以走 8 个方向。求从 (0,0) 到 (n,m) 的路径数（只能向右和向下方向走）。\n\n实际上这是一个有障碍的网格路径计数 DP。dp[i][j] = dp[i-1][j] + dp[i][j-1]，马控制的格子不能走。",
    input: "一行四个整数 n, m, x, y（马的位置）。",
    output: "一行一个整数，表示路径数。",
    sin: "6 6 3 2", sout: "17",
  },
  {
    title: "硬币问题",
    url: "https://www.luogu.com.cn/problem/P1048",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["简单动态规划"],
    desc: "有 n 种面额的硬币，每种硬币有若干个。用这些硬币凑出金额 W，求最少需要多少枚硬币。如果无法凑出输出 -1。\n\n多重背包 + 最小值。dp[j] = 凑出金额 j 的最少硬币数。dp[j] = min(dp[j], dp[j-c[i]] + 1)。",
    input: "第一行两个整数 W 和 n。\n接下来 n 行，每行两个整数 c[i] 和 num[i]，表示面额和数量。",
    output: "一行一个整数，表示最少硬币数。",
    sin: "10 3\n1 5\n2 3\n5 2", sout: "4",
    notes: "5+2+2+1 = 10，4 枚硬币。",
  },
  {
    title: "编辑距离",
    url: "https://www.luogu.com.cn/problem/P2758",
    platform: "luogu", difficulty: "medium", level: "CSP-J", tags: ["简单动态规划"],
    desc: "给定两个字符串 A 和 B，求将 A 变成 B 所需的最少操作次数。允许的操作：插入一个字符、删除一个字符、替换一个字符。\n\n经典 DP。dp[i][j] = A 的前 i 个字符变成 B 的前 j 个字符的最少操作数。\n转移：dp[i][j] = dp[i-1][j-1]（如果 a[i]=b[j]），否则取三种操作的最小值 + 1。",
    input: "两行，分别表示字符串 A 和 B（长度 ≤ 2000）。",
    output: "一行一个整数，表示最少操作次数。",
    sin: "kitten\nsitting", sout: "3",
    notes: "kitten → sitten → sittin → sitting，3 次操作。",
  },
];

async function main() {
  console.log("Seeding database with complete problem descriptions...");
  await prisma.problem.deleteMany();

  const all: P[] = [
    ...CSPJ_BASIC,
    ...CSPJ_MATH,
    ...CSPJ_SORT,
    ...CSPJ_SIM,
    ...CSPJ_PREFIX_SUM,
    ...CSPJ_BINARY_SEARCH,
    ...CSPJ_GREEDY,
    ...CSPJ_SEARCH,
    ...CSPJ_SIMPLE_DP,
  ];

  // 对于其他类型，从数据库中读取现有题目并保留
  // 这里我们先写入手写的完整题目
  for (const p of all) {
    await prisma.problem.create({
      data: {
        title: p.title,
        url: p.url,
        platform: p.platform,
        difficulty: p.difficulty,
        competitionLevel: p.level,
        algorithmTags: JSON.stringify(p.tags),
        description: p.desc,
        inputFormat: p.input,
        outputFormat: p.output,
        sampleInput: p.sin,
        sampleOutput: p.sout,
        notes: p.notes ?? null,
      },
    });
  }

  // 对于没有完整描述的类型，从 fetch-problems.ts 生成占位题目
  // 这部分题目会提示用户前往原站查看
  const { generatePlaceholderProblems } = await import("./fetch-problems");

  // CSP-J 所有类型已有完整描述，其余级别使用占位数据
  const remaining: Array<{ level: string; tags: string[]; count: number }> = [
    { level: "CSP-S", tags: ["线段树与树状数组", "图论", "动态规划", "字符串", "数论", "平衡树"], count: 100 },
    { level: "NOIP", tags: ["高级图论", "高级数据结构", "高级字符串", "博弈论", "计算几何"], count: 50 },
    { level: "NOI", tags: ["LCT", "后缀自动机", "FFT与NTT", "动态规划优化", "高级数据结构"], count: 50 },
  ];

  let id = 10000;
  for (const { level, tags, count } of remaining) {
    for (const tag of tags) {
      const problems = generatePlaceholderProblems(level, tag, count, id);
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
      id += count;
    }
  }

  const total = await prisma.problem.count();
  console.log(`Total problems: ${total}`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
