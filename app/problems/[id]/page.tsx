import { prisma } from "@/app/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChatInterface } from "@/components/chat-interface";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  COMPETITION_LEVEL_COLORS,
  COMPETITION_LEVEL_LABELS,
  DIFFICULTY_COLORS,
  DIFFICULTY_LABELS,
  PLATFORM_LABELS,
} from "@/app/lib/constants";

export default async function ProblemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const problem = await prisma.problem.findUnique({
    where: { id: Number(id) },
  });

  if (!problem) notFound();

  const tags: string[] = JSON.parse(problem.algorithmTags);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <Link href="/">
        <Button variant="ghost" className="mb-4">
          &larr; 返回题库
        </Button>
      </Link>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* 左侧：完整题目信息 */}
        <div className="lg:w-2/5 shrink-0 space-y-4">
          {/* 题目基本信息 */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2 mb-2">
                <Badge
                  className={COMPETITION_LEVEL_COLORS[problem.competitionLevel] ?? ""}
                >
                  {COMPETITION_LEVEL_LABELS[problem.competitionLevel] ?? problem.competitionLevel}
                </Badge>
                <Badge variant="outline">
                  {PLATFORM_LABELS[problem.platform] ?? problem.platform}
                </Badge>
                <Badge className={DIFFICULTY_COLORS[problem.difficulty] ?? ""}>
                  {DIFFICULTY_LABELS[problem.difficulty] ?? problem.difficulty}
                </Badge>
              </div>
              <CardTitle className="text-xl">{problem.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1 mb-4">
                {tags.map((t) => (
                  <Badge key={t} variant="secondary">
                    {t}
                  </Badge>
                ))}
              </div>
              <a href={problem.url} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">
                  前往原站做题
                </Button>
              </a>
            </CardContent>
          </Card>

          {/* 题目描述 */}
          {problem.description && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">题目描述</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap leading-relaxed">
                  {problem.description}
                </p>
              </CardContent>
            </Card>
          )}

          {/* 输入格式 */}
          {problem.inputFormat && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">输入格式</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">
                  {problem.inputFormat}
                </p>
              </CardContent>
            </Card>
          )}

          {/* 输出格式 */}
          {problem.outputFormat && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">输出格式</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">
                  {problem.outputFormat}
                </p>
              </CardContent>
            </Card>
          )}

          {/* 样例 */}
          {(problem.sampleInput || problem.sampleOutput) && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">样例</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {problem.sampleInput && (
                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-1">
                      输入样例
                    </p>
                    <pre className="bg-zinc-100 dark:bg-zinc-800 rounded p-3 text-sm overflow-x-auto">
                      {problem.sampleInput}
                    </pre>
                  </div>
                )}
                {problem.sampleOutput && (
                  <div>
                    <p className="text-xs font-medium text-zinc-500 mb-1">
                      输出样例
                    </p>
                    <pre className="bg-zinc-100 dark:bg-zinc-800 rounded p-3 text-sm overflow-x-auto">
                      {problem.sampleOutput}
                    </pre>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* 特殊说明 */}
          {problem.notes && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">特殊说明</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-wrap">
                  {problem.notes}
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* 右侧：AI 辅导聊天区域 */}
        <div className="flex-1 min-h-0">
          <Card className="flex flex-col h-[calc(100vh-10rem)]">
            <CardHeader className="shrink-0">
              <CardTitle className="text-lg">智能辅导</CardTitle>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                智能导师将通过逐步引导帮助你思考，而不是直接给出答案。
              </p>
            </CardHeader>
            <Separator />
            <ChatInterface problemId={problem.id} />
          </Card>
        </div>
      </div>
    </div>
  );
}
