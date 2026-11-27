import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ChatLift — Take Your AI Conversation Anywhere",
    short_name: "ChatLift",
    description:
      "Summarize, export & continue ChatGPT, Claude, DeepSeek and Gemini chats. 100% free and private.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#8b5cf6",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}