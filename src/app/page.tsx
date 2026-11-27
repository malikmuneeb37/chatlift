import ChatHandoff from "@/components/ChatHandoff";
import Reveal from "@/components/Reveal";

const outputGuides = [
  {
    icon: "✨",
    title: "Key-Point Summary",
    desc: "A clean, readable summary of the whole conversation — topics covered, decisions made, next steps.",
    sample: "# Summary\n\n## Topics\n- Building a craft store site\n- Payments: JazzCash",
    color: "from-emerald-500 to-teal-500",
    border: "border-emerald-200 dark:border-emerald-800",
  },
  {
    icon: "📝",
    title: "Clean Markdown",
    desc: "The full chat converted to tidy Markdown. Paste into notes, Notion, or any editor.",
    sample: "## ChatGPT\n…startup plan…\n\n## You\n…follow-up…",
    color: "from-indigo-500 to-violet-500",
    border: "border-indigo-200 dark:border-indigo-800",
  },
  {
    icon: "🧩",
    title: "JSON Export",
    desc: "Structured conversation data for apps, scripts, or archives.",
    sample: '{\n  "platform": "chatgpt",\n  "messages": [\n    { "role": "user" }\n  ]\n}',
    color: "from-violet-500 to-fuchsia-500",
    border: "border-violet-200 dark:border-violet-800",
  },
  {
    icon: "🔁",
    title: "Continue File",
    desc: "One prompt that rebuilds the context — paste it into any other AI and keep going.",
    sample: "[CONTEXT]\nContinue this conversation…\n\n[TRANSCRIPT]\nYou: …",
    color: "from-fuchsia-500 to-pink-500",
    border: "border-fuchsia-200 dark:border-fuchsia-800",
  },
];

export default function Home() {
  return (
    <div className="bg-white dark:bg-gray-950">
      {/* Compact banner */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-fuchsia-500/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-fuchsia-400/20 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-violet-200 bg-white/70 px-4 py-1.5 text-xs font-semibold text-violet-700 shadow-sm backdrop-blur dark:border-violet-800 dark:bg-gray-900/70 dark:text-violet-300">
              100% Free · In-Browser · No Uploads
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-4xl md:text-5xl">
              Take your AI conversation{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                anywhere.
              </span>
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-sm text-gray-600 dark:text-gray-400 sm:text-base">
              Paste any ChatGPT, Claude, DeepSeek, or Gemini chat — get a clean
              summary, a structured export, or a file that continues the chat on a
              different AI.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-medium uppercase tracking-wide text-xs">Works with</span>
              {[
                { label: "ChatGPT", icon: "✦", color: "bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400" },
                { label: "Claude", icon: "✧", color: "bg-orange-50 text-orange-600 dark:bg-orange-950 dark:text-orange-400" },
                { label: "DeepSeek", icon: "◈", color: "bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400" },
                { label: "Gemini", icon: "☆", color: "bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400" },
                { label: "Others", icon: "○", color: "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400" },
              ].map((p) => (
                <span key={p.label} className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${p.color}`}>
                  <span className="text-sm">{p.icon}</span> {p.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Split: tool + output guide */}
      <section id="tool" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-start">
          {/* Left: the tool */}
          <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-2xl shadow-violet-500/10 dark:border-gray-700 dark:bg-gray-900 sm:p-6">
            <ChatHandoff />
          </div>

          {/* Right: output types guide */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-gray-200 bg-gray-50/80 p-5 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">What you get out</h2>
              <p className="mt-1 text-sm text-gray-500">Four formats, one paste. Pick the one that fits your next step.</p>
            </div>

            {outputGuides.map((g) => (
              <div key={g.title} className={`rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-lg dark:bg-gray-950 ${g.border}`}>
                <div className="flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${g.color} text-base text-white shadow-md`}>
                    {g.icon}
                  </span>
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white">{g.title}</h3>
                </div>
                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{g.desc}</p>
                <pre className="mt-3 overflow-x-auto rounded-xl bg-gray-950 p-3 font-mono text-[10px] leading-relaxed text-emerald-300">
                  {g.sample}
                </pre>
              </div>
            ))}

            <div className="rounded-2xl border border-violet-200 bg-gradient-to-br from-indigo-50 to-fuchsia-50 p-5 dark:border-violet-800 dark:from-indigo-950/40 dark:to-fuchsia-950/40">
              <p className="text-sm font-semibold text-gray-900 dark:text-white">🔒 The privacy edge</p>
              <p className="mt-1.5 text-xs text-gray-600 dark:text-gray-400">
                No AI is used. Summary and structure are extracted locally — so your private chats never get sent anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works — vertical timeline */}
      <section id="how-it-works" className="border-t border-gray-100 bg-gray-50/80 py-16 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              How It Works
            </h2>
            <p className="mt-2 text-center text-sm text-gray-500">
              Three steps. No account, no download, no risk.
            </p>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mx-auto mt-12 max-w-2xl">
            <div className="absolute bottom-6 left-7 top-2 w-0.5 bg-gradient-to-b from-violet-300 via-fuchsia-300 to-indigo-300 dark:from-violet-800 dark:via-fuchsia-800 dark:to-indigo-800" />
            {[
              {
                step: "1",
                icon: "📋",
                title: "Paste Your Chat",
                desc: "Copy any conversation from ChatGPT, Claude, DeepSeek, or Gemini and paste it in. We auto-detect the format.",
                grad: "from-emerald-500 to-teal-500",
              },
              {
                step: "2",
                icon: "✨",
                title: "Pick Your Output",
                desc: "Choose a key-points summary, a clean Markdown/JSON export, or a context file that continues the chat elsewhere.",
                grad: "from-violet-500 to-fuchsia-500",
              },
              {
                step: "3",
                icon: "🚀",
                title: "Copy or Download",
                desc: "Copy straight to your clipboard or download a ready file. Nothing is ever uploaded or stored.",
                grad: "from-indigo-500 to-violet-500",
              },
            ].map((item) => (
              <div key={item.step} className="relative flex gap-6 pb-8 last:pb-0">
                <div className="relative z-10">
                  <span className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.grad} text-xl text-white shadow-lg ring-4 ring-gray-50 dark:ring-gray-900`}>
                    {item.icon}
                  </span>
                </div>
                <div className="pt-1">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest bg-gradient-to-r from-indigo-600 to-fuchsia-600 bg-clip-text text-transparent">
                    Step {item.step}
                  </span>
                  <h3 className="mt-0.5 text-lg font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Who Is This For?
            </h2>
            <p className="mt-2 text-center text-sm text-gray-500">
              Real reasons people need their conversations to travel.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: "🛒", title: "Shoppers", desc: "Compare prices & ideas across ChatGPT, Gemini, and more without retyping everything." },
              { icon: "💻", title: "Developers", desc: "Move a debugging session from ChatGPT to Claude and keep all the context." },
              { icon: "🎓", title: "Students", desc: "Save research conversations as clean notes you can keep, print, or share." },
              { icon: "💼", title: "Professionals", desc: "Archive important strategy or planning chats as tidy documents." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 p-6 text-center transition hover:border-violet-300 hover:shadow-lg dark:border-gray-700 dark:hover:border-violet-600">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-50 to-fuchsia-50 text-2xl dark:from-indigo-950 dark:to-fuchsia-950">
                  {item.icon}
                </div>
                <h3 className="mt-3 font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
          </Reveal>
        </div>
      </section>

      {/* Privacy banner */}
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-8 text-center text-white shadow-2xl shadow-violet-500/30 sm:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
            <div className="relative">
              <div className="text-4xl">🔒</div>
              <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                100% Private. By Design.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-violet-100 sm:text-base">
                ChatLift runs entirely in your browser. Your conversations
                never touch a server, never get stored, and never get tracked.
                No cookies. No accounts. No data.
              </p>
            </div>
          </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-gray-100 bg-gray-50/80 py-16 dark:border-gray-800 dark:bg-gray-900">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-center text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <div className="mt-8 space-y-4">
            {[
              {
                q: "Is ChatLift really free?",
                a: "Yes. No sign-up, no limits, no hidden costs. It's free forever.",
              },
              {
                q: "Are my conversations uploaded to a server?",
                a: "No. Everything is processed locally in your browser. Your chats never leave your device.",
              },
              {
                q: "How does the Continue File work?",
                a: "It packages your entire conversation into a single prompt. Paste that into any other AI and it will understand everything from your previous chat and continue naturally.",
              },
              {
                q: "Which platforms are supported?",
                a: "ChatGPT, Claude, DeepSeek, Gemini, and any chat format using standard 'User:' and 'Assistant:' labels. Auto-detection is built in.",
              },
              {
                q: "Can I download the output?",
                a: "Yes. You can copy it or download as .md (summary/export), .json (structured data), or .txt (continue file).",
              },
              {
                q: "Does the summary use AI?",
                a: "No — that's the point. ChatLift extracts structure, topics, questions, and progress summaries locally without sending your data to any AI. It stays 100% private.",
              },
            ].map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-violet-300 dark:border-gray-700 dark:bg-gray-950 dark:hover:border-violet-600"
              >
                <summary className="flex cursor-pointer items-center justify-between text-sm font-semibold text-gray-900 dark:text-white">
                  {faq.q}
                  <svg
                    className="ml-2 h-4 w-4 flex-shrink-0 text-gray-400 transition group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{faq.a}</p>
              </details>
            ))}
          </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}