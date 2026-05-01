"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ChatInterfaceProps {
  problemId: number;
}

export function ChatInterface({ problemId }: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { problemId },
    }),
  });

  const isLoading = status === "streaming" || status === "submitted";

  // 自动滚动到底部
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* 消息区域 */}
      <ScrollArea className="flex-1 min-h-0">
        <div className="p-4 space-y-4">
          {/* 欢迎消息 */}
          <div className="flex gap-3">
            <div className="shrink-0 w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-sm font-medium">
              导
            </div>
            <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg px-4 py-3 text-sm max-w-[85%]">
              <p className="mb-2">你好！让我们一起来分析这道题目。</p>
              <p className="mb-2">首先，请你仔细阅读题目，告诉我：</p>
              <ul className="list-disc list-inside space-y-1 text-zinc-600 dark:text-zinc-400">
                <li>题目的输入是什么？输出是什么？</li>
                <li>数据范围是多少？这暗示了什么时间复杂度？</li>
                <li>你能找到什么关键约束条件？</li>
              </ul>
            </div>
          </div>

          {/* 消息列表 */}
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            // 从 parts 中提取文本内容
            const textParts = msg.parts?.filter((p) => p.type === "text") ?? [];
            const text = textParts.map((p: any) => p.text).join("");

            if (!text) return null;

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    isUser
                      ? "bg-blue-500 text-white"
                      : "bg-zinc-200 dark:bg-zinc-700"
                  }`}
                >
                  {isUser ? "你" : "导"}
                </div>
                <div
                  className={`rounded-lg px-4 py-3 text-sm max-w-[85%] ${
                    isUser
                      ? "bg-blue-500 text-white"
                      : "bg-zinc-100 dark:bg-zinc-800"
                  }`}
                >
                  <div className="whitespace-pre-wrap break-words">{text}</div>
                </div>
              </div>
            );
          })}

          {/* Loading 指示器 */}
          {isLoading && messages.length > 0 && messages[messages.length - 1]?.role === "user" && (
            <div className="flex gap-3">
              <div className="shrink-0 w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-sm font-medium">
                导
              </div>
              <div className="bg-zinc-100 dark:bg-zinc-800 rounded-lg px-4 py-3 text-sm">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 bg-zinc-400 rounded-full animate-bounce" />
                </div>
              </div>
            </div>
          )}

          {/* 错误提示 */}
          {error && (
            <div className="text-center text-sm text-red-500 py-2">
              出错了：{error.message}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      <Separator />

      {/* 输入框区域 */}
      <form onSubmit={handleSubmit} className="shrink-0 p-4">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="输入你的想法..."
            disabled={isLoading}
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <Button type="submit" disabled={isLoading || !input.trim()}>
            发送
          </Button>
        </div>
      </form>
    </div>
  );
}
