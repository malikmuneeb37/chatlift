export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export type AiPlatform = "chatgpt" | "claude" | "deepseek" | "gemini" | "other";

export function parseChat(raw: string, platform: AiPlatform): ChatMessage[] {
  const text = raw.replace(/\r\n/g, "\n").trim();
  if (!text) return [];

  const lines = text.split("\n");
  const messages: ChatMessage[] = [];
  let current: ChatMessage | null = null;

  const rolePatterns: Record<AiPlatform | "generic", RegExp> = {
    chatgpt: /^(?:\[|> )?You(?: said)?[:：]?\s*$/i,
    claude: /^(?:Human|User|H)[:：]\s*/i,
    deepseek: /^(?:User|Human)[:：]\s*/i,
    gemini: /^(?:User|Me|A)[:：]\s*/i,
    other: /^(?:You|User|Human|Me)[:：]\s*/i,
    generic: /^(?:You|User|Human|Me)[:：]\s*/i,
  };

  const assistantPatterns: Record<AiPlatform | "generic", RegExp> = {
    chatgpt: /^(?:ChatGPT|AI|Assistant|Model)[:：\s]*$/i,
    claude: /^Assistant(?: \([\w\s]+\))?[:：]\s*/i,
    deepseek: /^(?:Assistant|AI)[:：]\s*/i,
    gemini: /^(?:Model|Assistant|AI|Gemini)[:：]\s*/i,
    other: /^(?:Assistant|AI|ChatGPT|Model)[:：]\s*/i,
    generic: /^(?:Assistant|AI|ChatGPT|Model|Model AI)[:：]\s*/i,
  };

  const userPattern = rolePatterns[platform];
  const assistantPattern = assistantPatterns[platform];

  for (const line of lines) {
    const trimmed = line.trim();

    // ChatGPT style: "You:" on its own line, then content
    if (/^(?:You|You said|User)[:：]*$/.test(trimmed) && platform === "chatgpt") {
      if (current) messages.push(current);
      current = { role: "user", content: "" };
      continue;
    }
    if (/^ChatGPT[:：]*$/.test(trimmed) && platform === "chatgpt") {
      if (current) messages.push(current);
      current = { role: "assistant", content: "" };
      continue;
    }

    if (userPattern.test(trimmed)) {
      if (current) messages.push(current);
      current = { role: "user", content: trimmed.replace(userPattern, "").trim() };
      continue;
    }

    if (assistantPattern.test(trimmed)) {
      if (current) messages.push(current);
      current = { role: "assistant", content: trimmed.replace(assistantPattern, "").trim() };
      continue;
    }

    if (current) {
      if (current.content) current.content += "\n";
      current.content += line;
    }
  }

  if (current) messages.push(current);

  return messages.filter((m) => m.content.trim().length > 0);
}

export function detectPlatform(raw: string): AiPlatform {
  const text = raw.slice(0, 2000);
  if (/You(?:\ssaid)?:\s*$/m.test(text) && /ChatGPT/m.test(raw)) return "chatgpt";
  if (/Human\s*:/m.test(raw) && /Assistant/m.test(raw)) return "claude";
  if (/User\s*:/m.test(raw) && /Assistant/m.test(raw)) return "deepseek";
  if (/User\s*:/m.test(raw) && /(?:Model|AI)\s*:/m.test(raw)) return "gemini";
  return "other";
}

export function countTokens(text: string): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.ceil(words * 1.3);
}

const stopWords = new Set([
  "the", "a", "an", "and", "or", "but", "if", "then", "than", "so", "to", "of", "in",
  "on", "at", "for", "with", "by", "from", "as", "is", "are", "was", "were", "be",
  "been", "being", "do", "does", "did", "will", "would", "can", "could", "should",
  "may", "might", "must", "have", "has", "had", "not", "this", "that", "these",
  "those", "it", "its", "we", "our", "you", "your", "they", "their", "them", "there",
  "what", "which", "who", "whom", "when", "where", "why", "how", "all", "any",
  "both", "each", "few", "more", "most", "other", "some", "such", "no", "nor",
  "only", "own", "same", "than", "too", "very", "just", "about", "into", "like",
  "please", "thanks", "thank", "yes", "no", "okay", "ok", "help", "want", "need",
  "make", "get", "use", "give", "know", "think", "tell", "say", "going", "want",
]);

export function extractTopics(messages: ChatMessage[], limit = 10): string[] {
  const frequencies = new Map<string, number>();

  for (const m of messages) {
    const words = m.content
      .toLowerCase()
      .replace(/[^a-z\s]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !stopWords.has(w));

    for (const word of words) {
      frequencies.set(word, (frequencies.get(word) ?? 0) + 1);
    }
  }

  return [...frequencies.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([word, count]) => `${word} (${count})`);
}

export function extractUserQuestions(messages: ChatMessage[]): string[] {
  const questions: string[] = [];
  for (const m of messages) {
    if (m.role !== "user") continue;
    const sentences = m.content.split(/(?<=[.?!])\s+/);
    for (const s of sentences) {
      const trimmed = s.trim();
      if (
        trimmed.length > 5 &&
        trimmed.length < 300 &&
        (trimmed.endsWith("?") || /\b(?:how|what|why|when|where|which|can|should|does|is|are)\b/i.test(trimmed))
      ) {
        questions.push(trimmed);
      }
    }
  }
  return questions.slice(0, 15);
}

export function estimateReadingTime(messages: ChatMessage[]): string {
  const words = messages.reduce((sum, m) => sum + m.content.split(/\s+/).length, 0);
  const minutes = Math.max(1, Math.round(words / 200));
  return minutes === 1 ? "~1 minute" : `~${minutes} minutes`;
}