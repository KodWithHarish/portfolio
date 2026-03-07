"use client";

import { useEffect, useMemo, useState } from "react";

type ChatMessage = {
  role: "user" | "ai" | "error";
  text: string;
};

export default function AIChatBot() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const storedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("theme")
        : null;
    const systemPrefersDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;

    const initialTheme =
      storedTheme === "dark" || storedTheme === "light"
        ? storedTheme
        : systemPrefersDark
        ? "dark"
        : "light";

    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const isDark = theme === "dark";

  const ui = useMemo(
    () =>
      isDark
        ? {
            shell:
              "max-w-3xl mx-auto mt-8 rounded-3xl border border-slate-700/70 bg-slate-900/70 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,0.45)] p-6 md:p-8",
            title: "text-slate-100",
            subtitle: "text-slate-300",
            panel:
              "h-96 overflow-y-auto rounded-2xl border border-slate-700/70 bg-slate-950/70 p-4 mb-4",
            input:
              "flex-1 rounded-xl border border-slate-700 bg-slate-900 text-slate-100 placeholder:text-slate-400 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-400",
            button:
              "rounded-xl bg-cyan-500 text-slate-950 px-5 py-3 font-semibold hover:bg-cyan-400 disabled:opacity-60 disabled:cursor-not-allowed transition-colors",
            typing: "text-cyan-300 text-sm",
            botBubble: "bg-slate-800 text-slate-100",
            userBubble: "bg-cyan-500 text-slate-950",
            errorBubble: "bg-rose-500/20 text-rose-200 border border-rose-400/50",
            toggle:
              "relative inline-flex h-7 w-14 items-center rounded-full border border-slate-600 bg-slate-800 transition-colors",
            knob:
              "absolute h-5 w-5 rounded-full bg-cyan-300 shadow-md transition-all duration-300 ease-out top-[3px] left-[3px] translate-x-7",
            moon: "text-slate-200 opacity-100",
            sun: "text-slate-400 opacity-40",
          }
        : {
            shell:
              "max-w-3xl mx-auto mt-8 rounded-3xl border border-slate-200 bg-white/85 backdrop-blur-xl shadow-[0_20px_70px_rgba(2,6,23,0.08)] p-6 md:p-8",
            title: "text-slate-900",
            subtitle: "text-slate-600",
            panel:
              "h-96 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-4 mb-4",
            input:
              "flex-1 rounded-xl border border-slate-300 bg-white text-slate-900 placeholder:text-slate-500 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500",
            button:
              "rounded-xl bg-blue-600 text-white px-5 py-3 font-semibold hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors",
            typing: "text-slate-500 text-sm",
            botBubble: "bg-white text-slate-900 border border-slate-200",
            userBubble: "bg-blue-600 text-white",
            errorBubble: "bg-rose-100 text-rose-800 border border-rose-200",
            toggle:
              "relative inline-flex h-7 w-14 items-center rounded-full border border-slate-300 bg-slate-100 transition-colors",
            knob:
              "absolute h-5 w-5 rounded-full bg-amber-400 shadow-md transition-all duration-300 ease-out top-[3px] left-[3px]",
            moon: "text-slate-500 opacity-45",
            sun: "text-amber-500 opacity-100",
          },
    [isDark]
  );

  const toggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    if (typeof window !== "undefined") {
      window.localStorage.setItem("theme", nextTheme);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;

    setChat((prev) => [...prev, { role: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await res.json();

      if (!res.ok) {
        setChat((prev) => [
          ...prev,
          { role: "error", text: data.reply || "Request failed." },
        ]);
        return;
      }

      setChat((prev) => [
        ...prev,
        { role: "ai", text: data.reply || "Error getting response." },
      ]);
    } catch {
      setChat((prev) => [
        ...prev,
        { role: "error", text: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className={ui.shell}>
      <header className="mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className={`text-2xl font-bold ${ui.title}`}>AI Chatbot</h2>
          <p className={`text-sm ${ui.subtitle}`}>
            Ask anything. Errors are shown clearly in-chat.
          </p>
        </div>

        <button
          onClick={toggleTheme}
          type="button"
          aria-label="Toggle light and dark mode"
          className={ui.toggle}
        >
          <span className={`absolute left-1 text-xs transition-opacity ${ui.sun}`}>
            ☀
          </span>
          <span className={`absolute right-1 text-xs transition-opacity ${ui.moon}`}>
            ☾
          </span>
          <span className={ui.knob} />
        </button>
      </header>

      <div className={ui.panel}>
        {chat.map((msg, i) => (
          <div
            key={i}
            className={`mb-3 flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`px-4 py-2 rounded-lg max-w-xs ${
                msg.role === "user"
                  ? ui.userBubble
                  : msg.role === "error"
                  ? ui.errorBubble
                  : ui.botBubble
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <p className={ui.typing}>AI is typing...</p>
        )}
      </div>

      <div className="flex gap-2">
        <input
          className={ui.input}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !loading) sendMessage();
          }}
          placeholder="Ask something..."
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          className={ui.button}
        >
          Send
        </button>
      </div>
    </section>
  );
}
