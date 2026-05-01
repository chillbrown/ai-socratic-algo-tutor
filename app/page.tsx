import { prisma } from "@/app/lib/prisma";
import { ProblemSearch } from "@/components/problem-search";

export default async function HomePage() {
  const problems = await prisma.problem.findMany({
    orderBy: { id: "asc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 mb-2">
          题库
        </h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          按信奥赛难度分级，选择一道题目开始学习。
        </p>
      </div>

      <ProblemSearch problems={problems} />
    </div>
  );
}
