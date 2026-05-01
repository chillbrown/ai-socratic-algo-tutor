# 🤖 AI Socratic Algo Tutor (AI 启发式算法学习平台)

专注于 C++ 信奥教学与算法训练的智能辅助平台。本项目拒绝传统的“直接喂题解”模式，而是作为一个**“苏格拉底式 AI 导师”**，通过多轮对话、长链推理与核心难点提示，一步步引导做题者自行推导状态转移方程与逻辑边界。

## ✨ 核心特性 (Core Features)

* **🧠 启发式 AI 辅导 (Heuristic Guidance):** 采用严格的 System Prompt 护栏机制。当学生在洛谷、Codeforces 等平台的题目中卡壳时，AI 不会输出完整 C++ 代码，而是拆解认知步骤（读题拆解 -> 算法选型 -> 边界测试用例）进行提问引导。
* **📚 题库聚合大屏 (Problem Dashboard):** 自动化收集并结构化呈现经典算法题目。支持按照算法类型（如动态规划、线段树、图论）和难度标签进行过滤。
* **⚡ 极速交互体验:** 基于 Vercel AI SDK 构建的流式响应 (Streaming)，提供丝滑的沉浸式辅导对话体验。

## 🛠️ 技术栈 (Tech Stack)

* **前端框架:** Next.js (App Router) + TypeScript
* **UI 组件:** Tailwind CSS + Shadcn UI
* **数据库:** SQLite + Prisma ORM (轻量级，便于本地快速部署验证)
* **AI 集成:** Vercel AI SDK (多模型提供商灵活切换)

## 🚀 快速开始 (Getting Started)

### 1. 环境准备
确保你的本地已安装 Node.js (v18+) 和 npm/pnpm。

### 2. 克隆与安装依赖
```bash
git clone [https://github.com/chillbrown/ai-socratic-algo-tutor.git](https://github.com/chillbrown/ai-socratic-algo-tutor.git)
cd ai-socratic-algo-tutor
npm install
