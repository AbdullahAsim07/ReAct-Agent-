
"use client";

import { useState, useRef, useEffect } from "react";
import {
  Search,
  Code2,
  Calculator,
  Sparkles,
  Send,
  Bot,
  User,
  LoaderCircle,
  Copy,
  Check,
} from "lucide-react";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

import API_URL from "@/lib/api";

const suggestions = [
  { label: "Research latest AI trends", icon: Search },
  { label: "Explain LangGraph", icon: Code2 },
  { label: "Solve a calculation", icon: Calculator },
  { label: "General question", icon: Sparkles },
];

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function FuturisticRobot() {
  return (
    <div className="relative mx-auto flex h-[150px] w-[230px] items-center justify-center">
      <div className="absolute h-28 w-28 rounded-full bg-blue-500/20 blur-[45px]" />

      <svg
        viewBox="0 0 230 150"
        className="relative z-10 h-full w-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="robotBody" x1="70" y1="30" x2="160" y2="115">
            <stop stopColor="#FFFFFF" />
            <stop offset="0.55" stopColor="#B9E5FF" />
            <stop offset="1" stopColor="#398BFF" />
          </linearGradient>

          <linearGradient id="orbitGradient" x1="30" y1="100" x2="200" y2="45">
            <stop stopColor="#A855F7" />
            <stop offset="0.5" stopColor="#168BFF" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>

          <filter id="robotGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="eyeGlow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse
          cx="115"
          cy="78"
          rx="106"
          ry="29"
          transform="rotate(-27 115 78)"
          stroke="url(#orbitGradient)"
          strokeWidth="4"
          filter="url(#robotGlow)"
        />

        <path
          d="M115 23 V39"
          stroke="#8BDFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />

        <circle cx="115" cy="18" r="9" fill="#C8F4FF" filter="url(#robotGlow)" />

        <path
          d="M49 62 H40 V88 H49 M181 62 H190 V88 H181"
          stroke="url(#robotBody)"
          strokeWidth="7"
          strokeLinecap="round"
        />

        <rect
          x="51"
          y="39"
          width="128"
          height="88"
          rx="35"
          fill="url(#robotBody)"
          filter="url(#robotGlow)"
        />

        <rect x="62" y="50" width="106" height="67" rx="27" fill="#06152B" />

        <circle cx="93" cy="83" r="11" fill="#22BFFF" filter="url(#eyeGlow)" />
        <circle cx="137" cy="83" r="11" fill="#22BFFF" filter="url(#eyeGlow)" />

        <circle cx="93" cy="80" r="3" fill="#C9F7FF" />
        <circle cx="137" cy="80" r="3" fill="#C9F7FF" />
      </svg>
    </div>
  );
}

/* Copyable Syntax Highlighted Code Block */
function CodeBlock({
  language,
  code,
}: {
  language: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const supportedLanguages = [
    "javascript",
    "js",
    "typescript",
    "ts",
    "jsx",
    "tsx",
    "python",
    "py",
    "bash",
    "sh",
    "json",
    "css",
    "html",
    "sql",
    "yaml",
    "markdown",
    "java",
    "go",
    "rust",
  ];

  const normalizedLanguage = language.toLowerCase();
  const selectedLanguage = supportedLanguages.includes(normalizedLanguage)
    ? normalizedLanguage
    : "plaintext";

  return (
    <div className="group relative my-5 overflow-hidden rounded-xl border border-white/10 bg-[#0b1020]">
      <div className="flex h-10 items-center justify-between border-b border-white/[0.08] bg-[#111827] px-4">
        <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
          {language || "Code"}
        </span>

        <button
          type="button"
          onClick={copyCode}
          className="flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-gray-400 transition hover:bg-white/10 hover:text-white"
          aria-label="Copy code"
        >
          {copied ? (
            <>
              <Check size={14} className="text-green-400" />
              <span className="text-green-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={14} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto">
        <SyntaxHighlighter
          language={selectedLanguage}
          style={oneDark}
          PreTag="div"
          customStyle={{
            margin: 0,
            padding: "18px",
            background: "#0b1020",
            fontSize: "13px",
            lineHeight: "1.7",
            minWidth: "100%",
          }}
          codeTagProps={{
            style: {
              fontFamily: "Consolas, Monaco, monospace",
            },
          }}
          wrapLongLines={false}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    </div>
  );
}

export default function ChatArea() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [threadId, setThreadId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(text = message) {
    const userMessage = text.trim();

    if (!userMessage || loading) return;

    setMessage("");
    setError("");

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setLoading(true);

    // Backend requires a non-empty thread_id.
    const activeThreadId = threadId || crypto.randomUUID();

    if (!threadId) {
      setThreadId(activeThreadId);
    }

    try {
      const response = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          thread_id: activeThreadId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        throw new Error(
          errorData?.detail || `Server error: ${response.status}`
        );
      }

      const data: {
        response: string;
        thread_id: string;
      } = await response.json();

      if (typeof data.response !== "string") {
        throw new Error("Invalid response received from AI server.");
      }

      if (data.thread_id) {
        setThreadId(data.thread_id);
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.response },
      ]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to connect to AI server."
      );
    } finally {
      setLoading(false);
    }
  }

  const hasMessages = messages.length > 0;

  return (
    <section className="relative flex min-h-[calc(100vh-76px)] w-full flex-col items-center overflow-hidden px-5 pb-8 pt-10 sm:pt-16">
      {!hasMessages ? (
        <>
          <div className="relative z-10 w-full text-center">
            <div className="mb-5 sm:mb-6">
              <FuturisticRobot />
            </div>

            <h1 className="text-[42px] font-bold leading-tight tracking-[-2px] text-white sm:text-6xl lg:text-[80px]">
              ReAct{" "}
              <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Agent
              </span>
            </h1>

            <h2 className="mt-4 text-xl font-medium text-gray-100 sm:text-[30px]">
              Your Intelligent AI Assistant
            </h2>

            <p className="mx-auto mt-4 max-w-[620px] text-sm leading-7 text-gray-400 sm:text-[23px]">
              Ask anything, and I’ll help you with research, coding,
              <br className="hidden sm:block" /> calculations and more.
            </p>
          </div>

          <div className="relative z-10 mt-10 flex w-full max-w-[1100px] flex-wrap justify-center gap-3 sm:mt-14 sm:gap-5">
            {suggestions.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setMessage(item.label)}
                  className="flex items-center justify-center gap-2.5 rounded-full border border-white/[0.10] bg-[#111827]/75 px-5 py-3 text-sm font-medium text-gray-200 backdrop-blur-xl transition-all duration-300 hover:border-blue-400/50 hover:bg-[#17233a] sm:px-5 sm:py-3.5 sm:text-sm"
                >
                  <Icon size={18} className="shrink-0 text-blue-400/80" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="relative z-10 w-full max-w-[1000px] flex-1 space-y-6 overflow-y-auto pb-8">
          {messages.map((item, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                item.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {item.role === "assistant" && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-400">
                  <Bot size={20} />
                </div>
              )}

              <div
                className={`max-w-[85%] min-w-0 break-words rounded-2xl px-5 py-4 text-sm leading-7 sm:text-base ${
                  item.role === "user"
                    ? "whitespace-pre-wrap border border-blue-400/20 bg-blue-500/15 text-white"
                    : [
                        "border border-white/10 bg-white/[0.04] text-gray-200",
                        "[&_h1]:mb-4 [&_h1]:mt-5 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-white",
                        "[&_h2]:mb-3 [&_h2]:mt-5 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white",
                        "[&_h3]:mb-2 [&_h3]:mt-4 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-sky-300",
                        "[&_p]:my-3 [&_p]:leading-7",
                        "[&_strong]:font-semibold [&_strong]:text-white",
                        "[&_em]:italic [&_em]:text-gray-300",
                        "[&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6",
                        "[&_ol]:my-3 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6",
                        "[&_li]:pl-1",
                        "[&_a]:text-sky-400 [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-sky-300",
                        "[&_blockquote]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-blue-400 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-400",
                        "[&_pre]:my-0 [&_pre]:overflow-visible",
                        "[&_p_code]:rounded-md [&_p_code]:bg-blue-500/10 [&_p_code]:px-1.5 [&_p_code]:py-0.5 [&_p_code]:text-sky-300",
                        "[&_table]:my-4 [&_table]:w-full [&_table]:border-collapse [&_table]:text-left",
                        "[&_th]:border [&_th]:border-white/10 [&_th]:bg-white/[0.06] [&_th]:px-3 [&_th]:py-2 [&_th]:font-semibold [&_th]:text-white",
                        "[&_td]:border [&_td]:border-white/10 [&_td]:px-3 [&_td]:py-2",
                        "[&_hr]:my-5 [&_hr]:border-white/10",
                        "[&_del]:text-gray-500",
                      ].join(" ")
                }`}
              >
                {item.role === "user" ? (
                  item.content
                ) : (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      code({ className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || "");
                        const code = String(children).replace(/\n$/, "");

                        if (match) {
                          return (
                            <CodeBlock
                              language={match[1]}
                              code={code}
                            />
                          );
                        }

                        return (
                          <code
                            className="rounded-md bg-blue-500/10 px-1.5 py-0.5 font-mono text-sm text-sky-300"
                            {...props}
                          >
                            {children}
                          </code>
                        );
                      },
                    }}
                  >
                    {item.content}
                  </ReactMarkdown>
                )}
              </div>

              {item.role === "user" && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-purple-500/15 text-purple-300">
                  <User size={20} />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-3 text-sm text-blue-300">
              <LoaderCircle size={20} className="animate-spin" />
              ReAct Agent is thinking...
            </div>
          )}

          {error && (
            <p className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
              {error}
            </p>
          )}

          <div ref={bottomRef} />
        </div>
      )}

      {/* Chat Input */}
      <div className="relative z-10 mt-auto w-full max-w-[900px] pt-8">
        <div className="flex h-[68px] items-center gap-3 rounded-full border border-blue-300/25 bg-gradient-to-r from-[#111b2e]/95 via-[#111827]/95 to-[#15112d]/95 px-5 shadow-[0_0_25px_rgba(37,99,235,0.07)] backdrop-blur-2xl transition-all focus-within:border-blue-400/50 sm:px-6">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void sendMessage();
              }
            }}
            placeholder="Ask ReAct Agent anything..."
            disabled={loading}
            className="min-w-0 flex-1 bg-transparent py-3 text-base text-white outline-none placeholder:text-gray-500 sm:text-lg"
          />

          <button
            type="button"
            onClick={() => void sendMessage()}
            disabled={!message.trim() || loading}
            aria-label="Send message"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 via-blue-600 to-purple-600 text-white shadow-[0_0_18px_rgba(99,102,241,0.30)] transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? (
              <LoaderCircle size={20} className="animate-spin" />
            ) : (
              <Send size={20} />
            )}
          </button>
        </div>

        <p className="mt-4 text-center text-sm text-gray-500">
          Powered by <span className="text-gray-300">LangGraph</span>
          <span className="mx-2">•</span>
          <span className="text-gray-300">Groq LLM</span>
        </p>
      </div>
    </section>
  );
}
