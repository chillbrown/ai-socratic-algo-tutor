import { streamText } from "ai";
import { createOpenAI } from "@ai-sdk/openai";
import { prisma } from "@/app/lib/prisma";
import { buildSocraticPrompt } from "@/app/lib/prompts";

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages, problemId } = await req.json();

  // 获取题目信息
  const problem = await prisma.problem.findUnique({
    where: { id: Number(problemId) },
  });

  if (!problem) {
    return new Response("Problem not found", { status: 404 });
  }

  // 创建 OpenAI 兼容客户端（支持自定义 base_url）
  const openai = createOpenAI({
    apiKey: process.env.OPENAI_API_KEY ?? "",
    baseURL: process.env.OPENAI_BASE_URL || undefined,
  });

  const model = process.env.LLM_MODEL ?? "gpt-4o";

  const result = streamText({
    model: openai(model),
    system: buildSocraticPrompt(problem),
    messages,
    temperature: 0.7,
    maxOutputTokens: 1024,
  });

  return result.toUIMessageStreamResponse();
}
