"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  COMPETITION_LEVELS,
  COMPETITION_LEVEL_LABELS,
  COMPETITION_LEVEL_COLORS,
  ALGORITHM_CATEGORIES,
  DIFFICULTY_COLORS,
  DIFFICULTY_LABELS,
  PLATFORM_LABELS,
  DIFFICULTY_ORDER,
} from "@/app/lib/constants";

interface Problem {
  id: number;
  title: string;
  url: string;
  platform: string;
  difficulty: string;
  competitionLevel: string;
  algorithmTags: string;
  description: string | null;
}

interface ProblemSearchProps {
  problems: Problem[];
}

export function ProblemSearch({ problems }: ProblemSearchProps) {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("全部");
  const [algorithmTag, setAlgorithmTag] = useState("全部");
  const [difficulty, setDifficulty] = useState("全部难度");
  const [sortBy, setSortBy] = useState("默认排序");

  // 获取当前级别下的算法标签
  const availableTags = useMemo(() => {
    if (level === "全部") {
      const all = new Set<string>();
      for (const tags of Object.values(ALGORITHM_CATEGORIES)) {
        tags.forEach((t) => all.add(t));
      }
      return Array.from(all);
    }
    return ALGORITHM_CATEGORIES[level] ?? [];
  }, [level]);

  const filtered = useMemo(() => {
    let result = problems;

    // 按竞赛级别过滤
    if (level !== "全部") {
      result = result.filter((p) => p.competitionLevel === level);
    }

    // 按算法标签过滤
    if (algorithmTag !== "全部") {
      result = result.filter((p) => {
        const tags: string[] = JSON.parse(p.algorithmTags);
        return tags.includes(algorithmTag);
      });
    }

    // 按难度过滤
    const difficultyMap: Record<string, string> = {
      "入门": "easy",
      "普及": "medium",
      "提高": "hard",
    };
    if (difficulty !== "全部难度" && difficultyMap[difficulty]) {
      result = result.filter((p) => p.difficulty === difficultyMap[difficulty]);
    }

    // 按搜索关键词过滤
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q)
      );
    }

    // 排序
    if (sortBy === "按难度") {
      result = [...result].sort(
        (a, b) =>
          (DIFFICULTY_ORDER[a.difficulty] ?? 0) -
          (DIFFICULTY_ORDER[b.difficulty] ?? 0)
      );
    }

    return result;
  }, [problems, level, algorithmTag, difficulty, search, sortBy]);

  // 统计每个级别的题目数
  const levelCounts = useMemo(() => {
    const counts: Record<string, number> = { "全部": problems.length };
    for (const l of COMPETITION_LEVELS) {
      counts[l] = problems.filter((p) => p.competitionLevel === l).length;
    }
    return counts;
  }, [problems]);

  return (
    <>
      {/* 竞赛级别标签 */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Badge
          variant={level === "全部" ? "default" : "outline"}
          className="cursor-pointer text-sm px-3 py-1"
          onClick={() => {
            setLevel("全部");
            setAlgorithmTag("全部");
          }}
        >
          全部
          <span className="ml-1 opacity-60">{levelCounts["全部"]}</span>
        </Badge>
        {COMPETITION_LEVELS.map((l) => (
          <Badge
            key={l}
            variant={level === l ? "default" : "outline"}
            className={`cursor-pointer text-sm px-3 py-1 ${level === l ? COMPETITION_LEVEL_COLORS[l] : ""}`}
            onClick={() => {
              setLevel(l);
              setAlgorithmTag("全部");
            }}
          >
            {COMPETITION_LEVEL_LABELS[l]}
            <span className="ml-1 opacity-60">{levelCounts[l]}</span>
          </Badge>
        ))}
      </div>

      {/* 搜索和筛选栏 */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <Input
          placeholder="搜索题目..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="sm:max-w-xs"
        />
        <Select
          value={algorithmTag}
          onValueChange={(v) => setAlgorithmTag(v ?? "全部")}
        >
          <SelectTrigger className="sm:w-40">
            <SelectValue placeholder="算法分类" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="全部">全部算法</SelectItem>
            {availableTags.map((t) => (
              <SelectItem key={t} value={t}>
                {t}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={difficulty}
          onValueChange={(v) => setDifficulty(v ?? "全部难度")}
        >
          <SelectTrigger className="sm:w-32">
            <SelectValue placeholder="难度" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="全部难度">全部难度</SelectItem>
            <SelectItem value="入门">入门</SelectItem>
            <SelectItem value="普及">普及</SelectItem>
            <SelectItem value="提高">提高</SelectItem>
          </SelectContent>
        </Select>
        <Select
          value={sortBy}
          onValueChange={(v) => setSortBy(v ?? "默认排序")}
        >
          <SelectTrigger className="sm:w-32">
            <SelectValue placeholder="排序" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="默认排序">默认排序</SelectItem>
            <SelectItem value="按难度">按难度</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* 统计信息 */}
      <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
        共 {filtered.length} 道题目
        {level !== "全部" && ` · ${COMPETITION_LEVEL_LABELS[level]}`}
        {algorithmTag !== "全部" && ` · ${algorithmTag}`}
        {difficulty !== "全部难度" && ` · ${difficulty}`}
      </p>

      {/* 题目列表 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((problem) => {
          const tags: string[] = JSON.parse(problem.algorithmTags);
          return (
            <Link key={problem.id} href={`/problems/${problem.id}`}>
              <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div className="flex gap-1">
                      <Badge
                        className={`text-xs shrink-0 ${COMPETITION_LEVEL_COLORS[problem.competitionLevel] ?? ""}`}
                      >
                        {problem.competitionLevel}
                      </Badge>
                      <Badge variant="outline" className="text-xs shrink-0">
                        {PLATFORM_LABELS[problem.platform] ?? problem.platform}
                      </Badge>
                    </div>
                    <Badge
                      className={`text-xs shrink-0 ${DIFFICULTY_COLORS[problem.difficulty] ?? ""}`}
                    >
                      {DIFFICULTY_LABELS[problem.difficulty] ?? problem.difficulty}
                    </Badge>
                  </div>
                  <CardTitle className="text-base leading-tight">
                    {problem.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {tags.map((t) => (
                      <Badge key={t} variant="secondary" className="text-xs">
                        {t}
                      </Badge>
                    ))}
                  </div>
                  {problem.description && (
                    <CardDescription className="mt-2 text-sm line-clamp-2">
                      {problem.description}
                    </CardDescription>
                  )}
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-zinc-500">
          没有找到匹配的题目。
        </div>
      )}
    </>
  );
}
