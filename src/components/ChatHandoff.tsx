"use client";

import { useState, useMemo, useRef } from "react";
import { parseChat, detectPlatform, AiPlatform, ChatMessage } from "@/lib/chatParser";
import { buildMarkdown, buildJson, buildSummary, buildPrompt, downloadText, getStats } from "@/lib/converter";

type OutputMode = "summary" | "markdown" | "json" | "continue";

const platforms: { id: AiPlatform; label: string; icon: string; color: string }[] = [
  { id: "chatgpt", label: "ChatGPT", icon: "✦", color: "from-emerald-500 to-teal-500" },
  { id: "claude", label: "Claude", icon: "✧", color: "from-orange-500 to-amber-500" },
  { id: "deepseek", label: "DeepSeek", icon: "◈", color: "from-blue-500 to-indigo-500" },
  { id: "gemini", label: "Gemini", icon: "☆", color: "from-sky-400 to-blue-600" },
  { id: "other", label: "Other", icon: "○", color: "from-gray-500 to-slate-500" },
];

const samplePrefill = `You:
I'm building a small website for selling handmade crafts in Lahore. I need a plan.

ChatGPT
Great! Let's plan your craft selling website. First, what products exactly will you sell?

You:
Handmade leather bags and wallets. Maybe 20 products to start.

ChatGPT
Smart starting point. Here's a plan:
1. Platform: Use Shopify or WooCommerce
2. Branding: Focus on "handmade" craftsmanship story
3. Pricing: Position as premium, not compete with cheap imports
4. Payments: JazzCash, bank transfer
5. Marketing: Instagram + local Facebook groups`;

export default function ChatHandoff() {
  const [platform, setPlatform] = useState<AiPlatform>("chatgpt");
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<OutputMode>("summary");
  const [output, setOutput] = useState("");
  const [showOutput, setShowOutput] = useState(false);
  const [copied, setCopied] = useState(false);
  const [showSample, setShowSample] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const messages = useMemo<ChatMessage[]>(
    () => (input.trim() ? parseChat(input, platform) : []),
    [input, platform]
  );

  const stats = useMemo(() => (messages.length ? getStats(messages) : null), [messages]);

  const handlePlatformChange = (id: AiPlatform) => {
    setPlatform(id);
    setOutput("");
    setShowOutput(false);
  };

  const parseSample = () => {
    setInput(samplePrefill);
    setShowSample(true);
    setOutput("");
    setShowOutput(false);
  };

  const handleGenerate = () => {
    if (messages.length === 0) return;
    let result = "";
    switch (mode) {
      case "summary":
        result = buildSummary(messages);
        break;
      case "markdown":
        result = buildMarkdown(messages);
        break;
      case "json":
        result = buildJson(messages);
        break;
      case "continue":
        result = buildPrompt(messages);
        break;
    }
    setOutput(result);
    setShowOutput(true);
  };

  const handleDownload = () => {
    const ext: Record<OutputMode, [string, string]> = {
      summary: ["summary.md", "text/markdown"],
      markdown: ["chat-export.md", "text/markdown"],
      json: ["chat-export.json", "application/json"],
      continue: ["continue-context.txt", "text/plain"],
    };
    const [name, mime] = ext[mode];
    downloadText(output, name, mime);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = textareaRef.current;
      if (ta) {
        ta.select();
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const outputLabel: Record<OutputMode, string> = {
    summary: "Conversation Summary",
    markdown: "Markdown Export",
    json: "JSON Export",
    continue: "Continue Anywhere File",
  };

  return (
    <div className="space-y-8">
      {/* Step 1: Platform */}
      <section>
        <h2 className="mb-1 flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-xs font-bold text-white">1</span>
          Where is your chat from?
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {platforms.map((p) => (
            <button
              key={p.id}
              onClick={() => handlePlatformChange(p.id)}
              className={`group flex flex-col items-center gap-2 rounded-2xl border p-4 transition-all ${
                platform === p.id
                  ? "border-transparent bg-gradient-to-br from-indigo-500/10 to-fuchsia-500/10 shadow-lg ring-2 ring-violet-500"
                  : "border-gray-200 hover:border-violet-300 hover:shadow-md dark:border-gray-700 dark:hover:border-violet-600"
              }`}
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${p.color} text-lg text-white shadow-md`}>
                {p.icon}
              </span>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{p.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Step 2: Paste */}
      <section>
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-xs font-bold text-white">2</span>
            Paste your conversation
          </h2>
          <button
            onClick={parseSample}
            className="text-xs font-medium text-violet-600 underline-offset-2 hover:underline dark:text-violet-400"
          >
            {showSample ? "✓ Sample loaded — replace it by pasting below" : "Try with a sample chat"}
          </button>
        </div>

        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            if (!e.target.value) {
              setOutput("");
              setShowOutput(false);
            }
          }}
          rows={12}
          placeholder={`Paste your full conversation here...\n\nFor ChatGPT, it looks like:\nYou:\n...question...\n\nChatGPT\n...answer...\n\nFor Claude/DeepSeek/Gemini:\nHuman: ...\n\nAssistant: ...`}
          className="mt-4 w-full resize-y rounded-2xl border-2 border-gray-200 bg-white p-4 text-sm text-gray-900 shadow-inner outline-none transition focus:border-violet-400 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
        />

        {input.trim() && !showSample && (
          <button
            onClick={parseSample}
            className="mt-2 text-xs text-gray-400 underline-offset-2 hover:underline"
          >
            Clear and load sample instead
          </button>
        )}
      </section>

      {/* Live stats */}
      {stats && (
        <section className="rounded-2xl border border-violet-200/60 bg-gradient-to-br from-indigo-50 to-fuchsia-50 p-5 dark:border-violet-800/40 dark:from-indigo-950/40 dark:to-fuchsia-950/40">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Detected</h3>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {[
              { label: "Messages", value: stats.messages },
              { label: "You", value: stats.userMessages },
              { label: "AI", value: stats.assistantMessages },
              { label: "Words", value: stats.words.toLocaleString() },
              { label: "Est. Tokens", value: stats.tokens.toLocaleString() },
              { label: "Read Time", value: stats.readingTime },
            ].map((s) => (
              <div key={s.label} className="rounded-xl bg-white/70 p-3 text-center shadow-sm dark:bg-gray-900/70">
                <p className="text-sm font-bold text-gray-900 dark:text-white">{s.value}</p>
                <p className="text-[11px] text-gray-500 dark:text-gray-400">{s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Step 3: Output mode */}
      <section>
        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-900 dark:text-white">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-xs font-bold text-white">3</span>
          What do you need?
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { id: "summary" as OutputMode, icon: "📄", title: "Summary", desc: "Key points, topics & where it left off" },
            { id: "markdown" as OutputMode, icon: "🧹", title: "Clean Export", desc: "Whole chat as clean Markdown (.md)" },
            { id: "json" as OutputMode, icon: "📦", title: "JSON Data", desc: "Structured conversation (.json)" },
            { id: "continue" as OutputMode, icon: "🚀", title: "Continue File", desc: "Hand off context to any AI" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => {
                setMode(opt.id);
                setShowOutput(false);
                setOutput("");
              }}
              className={`rounded-2xl border p-5 text-left transition-all ${
                mode === opt.id
                  ? "border-transparent bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white shadow-xl shadow-violet-500/25"
                  : "border-gray-200 bg-white hover:border-violet-300 hover:shadow-md dark:border-gray-700 dark:bg-gray-900 dark:hover:border-violet-600"
              }`}
            >
              <div className="text-2xl">{opt.icon}</div>
              <h3 className={`mt-2 font-semibold ${mode === opt.id ? "text-white" : "text-gray-900 dark:text-white"}`}>
                {opt.title}
              </h3>
              <p className={`mt-1 text-xs ${mode === opt.id ? "text-violet-100" : "text-gray-500 dark:text-gray-400"}`}>
                {opt.desc}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Generate */}
      {messages.length > 0 && !showOutput && (
        <button
          onClick={handleGenerate}
          className="w-full rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-violet-500/30 transition hover:shadow-2xl hover:shadow-violet-500/40 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
        >
          ✨ Generate {outputLabel[mode]}
        </button>
      )}

      {/* Output */}
      {showOutput && (
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 bg-gradient-to-r from-indigo-50 to-fuchsia-50 px-5 py-4 dark:border-gray-700 dark:from-indigo-950/40 dark:to-fuchsia-950/40">
            <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900 dark:text-white">
              <span className={`text-lg ${mode === "summary" ? "text-violet-600" : "text-gray-500"}`}>📄</span>
              {outputLabel[mode]}
            </h3>
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="rounded-lg border border-gray-300 px-3 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
              <button
                onClick={handleDownload}
                className="rounded-lg bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:brightness-110"
              >
                Download
              </button>
            </div>
          </div>
          <textarea
            ref={textareaRef}
            readOnly
            value={output}
            rows={18}
            className="w-full resize-y bg-transparent p-5 font-mono text-xs leading-relaxed text-gray-800 outline-none dark:text-gray-200"
          />
          <div className="border-t border-gray-200 px-5 py-3 dark:border-gray-700">
            <button
              onClick={() => setShowOutput(false)}
              className="text-xs font-medium text-gray-400 hover:text-violet-600 dark:hover:text-violet-400"
            >
              ← Generate something else
            </button>
          </div>
        </section>
      )}
    </div>
  );
}