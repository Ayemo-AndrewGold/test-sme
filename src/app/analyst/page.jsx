"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

// ── FALLBACK CONTEXT ─────────────────────────────────────────
const FALLBACK = {
  businessType: "provision_store",
  businessLabel: "Provision Store (Lagos)",
  metrics: {
    totalRevenue: 487350,
    unitsSold: 2341,
    bestSeller: "Indomie Noodles",
    avgMargin: 12.4,
    monthlyGrowth: 8.3,
    deadStock: "Cowbell Sachet Milk",
  },
  benchmark: {
    typicalMarginMin: 18,
    typicalMarginMax: 22,
    gap: 6.6,
    avgRevenue: "₦450K – ₦900K",
    topProducts: "Beverages, Toiletries",
  },
  trendData: [
    { month: "Aug", revenue: 310000 },
    { month: "Sep", revenue: 348000 },
    { month: "Oct", revenue: 295000 },
    { month: "Nov", revenue: 402000 },
    { month: "Dec", revenue: 471000 },
    { month: "Jan", revenue: 487350 },
  ],
  productData: [
    { name: "Indomie Noodles", revenue: 98400, margin: 22 },
    { name: "Milo 500g", revenue: 74200, margin: 18 },
    { name: "Peak Milk Tin", revenue: 61800, margin: 14 },
    { name: "Dettol Soap", revenue: 53100, margin: 28 },
    { name: "Rechargeable Fan", revenue: 41200, margin: 9 },
    { name: "Cowbell Sachet", revenue: 12400, margin: 4 },
  ],
  insights: [],
};

// ── SUGGESTED QUESTIONS ───────────────────────────────────────
const SUGGESTIONS = [
  "Which product should I restock first?",
  "What was my best month and why?",
  "How can I improve my margin?",
  "Which products are dragging my profit down?",
  "What should I stock more of before December?",
  "How does my business compare to others in Lagos?",
];

// ── BUILD SYSTEM PROMPT FROM CONTEXT ─────────────────────────
function buildSystemPrompt(ctx) {
  const { businessLabel, metrics, benchmark, trendData, productData } = ctx;

  const productSummary = productData
    .map((p) => `  - ${p.name}: ₦${p.revenue.toLocaleString()} revenue, ${p.margin}% margin`)
    .join("\n");

  const trendSummary = trendData
    .map((t) => `  - ${t.month}: ₦${t.revenue.toLocaleString()}`)
    .join("\n");

  return `You are NairaIQ, an expert AI business analyst for Nigerian SMEs. You are speaking directly with the owner of a ${businessLabel}.

THEIR BUSINESS DATA:
- Total Revenue: ₦${metrics.totalRevenue.toLocaleString()}
- Units Sold: ${metrics.unitsSold.toLocaleString()}
- Best Selling Product: ${metrics.bestSeller}
- Average Gross Margin: ${metrics.avgMargin}%
- Month-on-Month Growth: ${metrics.monthlyGrowth}%
- Slowest Product (Dead Stock): ${metrics.deadStock}

PRODUCT BREAKDOWN:
${productSummary}

MONTHLY REVENUE TREND:
${trendSummary}

INDUSTRY BENCHMARK (${businessLabel}):
- Typical margin range: ${benchmark.typicalMarginMin}–${benchmark.typicalMarginMax}%
- This owner's margin gap: ${benchmark.gap.toFixed(1)}% below industry average
- Industry average revenue: ${benchmark.avgRevenue}
- High-margin products in this category: ${benchmark.topProducts}

YOUR ROLE:
- Answer questions strictly based on the data above
- Be specific — use product names, actual numbers, and ₦ amounts
- Give actionable, practical advice relevant to Nigerian retail
- Keep responses concise and clear — this is a business owner, not an analyst
- If asked something outside the data, say so honestly and offer what you can infer
- Never make up numbers not in the data above
- Speak with confidence and warmth — like a trusted business advisor`;
}

// ── TYPING INDICATOR ──────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 px-4">
      <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: "rgba(236,39,39,0.15)" }}>
        <span className="text-sm">🤖</span>
      </div>
      <div className="px-4 py-3 rounded-2xl rounded-bl-sm border border-white/5"
        style={{ background: "#111" }}>
        <div className="flex items-center gap-1.5 h-5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full animate-bounce"
              style={{
                background: "#EC2727",
                animationDelay: `${i * 150}ms`,
                animationDuration: "0.8s",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ── MESSAGE BUBBLE ────────────────────────────────────────────
function MessageBubble({ msg, isLatest }) {
  const isUser = msg.role === "user";
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 30);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`flex items-end gap-3 px-4 ${isUser ? "flex-row-reverse" : "flex-row"}`}
      style={{
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(8px)",
        transition: "all 0.3s ease",
      }}
    >
      {/* Avatar */}
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mb-1"
        style={{ background: isUser ? "#222" : "rgba(236,39,39,0.15)" }}
      >
        <span className="text-sm">{isUser ? "👤" : "🤖"}</span>
      </div>

      {/* Bubble */}
      <div
        className="max-w-[75%] px-4 py-3 text-sm leading-relaxed"
        style={{
          background: isUser ? "#EC2727" : "#111",
          color: isUser ? "white" : "#e5e5e5",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          border: isUser ? "none" : "1px solid rgba(255,255,255,0.06)",
        }}
      >
        {msg.content.split("\n").map((line, i) => (
          <p key={i} className={i > 0 ? "mt-2" : ""}>{line}</p>
        ))}
      </div>
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────
export default function AnalystPage() {
  const router = useRouter();
  const [ctx, setCtx] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Load context
  useEffect(() => {
    const saved = localStorage.getItem("nairaiq_context");
    const context = saved ? JSON.parse(saved) : FALLBACK;
    setCtx(context);
    setMounted(true);

    // Welcome message
    const bm = context.benchmark;
    const mt = context.metrics;
    setMessages([
      {
        role: "assistant",
        content: `Hi! I'm your NairaIQ AI Analyst 👋\n\nI've analyzed your ${context.businessLabel} data. Your revenue is ₦${mt.totalRevenue.toLocaleString()} with a ${mt.avgMargin}% margin — ${mt.avgMargin < bm.typicalMarginMin ? `${bm.gap.toFixed(1)}% below the Lagos average of ${bm.typicalMarginMin}–${bm.typicalMarginMax}%.` : "on target with the Lagos average."}\n\nAsk me anything about your business. I'm here to help you grow.`,
      },
    ]);
  }, []);

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const userText = (text || input).trim();
    if (!userText || loading || !ctx) return;

    setInput("");
    setLoading(true);

    const newMessages = [...messages, { role: "user", content: userText }];
    setMessages(newMessages);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
          systemPrompt: buildSystemPrompt(ctx),
        }),
      });

      if (!res.ok) throw new Error("Failed to get response");
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I ran into an issue. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!mounted) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-400">
          <div className="w-5 h-5 border-2 border-gray-700 border-t-red-500 rounded-full animate-spin" />
          Loading analyst...
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen bg-black text-white flex flex-col">

      {/* ── NAV ─────────────────────────────────────────── */}
      <nav
        className="flex-shrink-0 h-16 px-6 flex items-center justify-between border-b border-white/5 z-50"
        style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(12px)" }}
      >
        <button
          onClick={() => router.push("/dashboard")}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
        >
          ← Dashboard
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#EC2727" }}>
            <span className="text-white font-black text-xs">N</span>
          </div>
          <span className="font-black text-white">AI Analyst</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          {ctx?.businessLabel}
        </div>
      </nav>

      {/* ── CHAT AREA ───────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto py-6 space-y-4">

        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} isLatest={i === messages.length - 1} />
        ))}

        {loading && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* ── SUGGESTIONS ─────────────────────────────────── */}
      {messages.length <= 1 && !loading && (
        <div className="flex-shrink-0 px-4 pb-3">
          <p className="text-xs text-gray-600 mb-2 px-1">Try asking:</p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {SUGGESTIONS.map((s, i) => (
              <button
                key={i}
                onClick={() => sendMessage(s)}
                className="flex-shrink-0 text-xs px-3 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all duration-200 whitespace-nowrap"
                style={{ background: "#0a0a0a" }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── INPUT BAR ───────────────────────────────────── */}
      <div
        className="flex-shrink-0 px-4 pb-6 pt-3 border-t border-white/5"
        style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(12px)" }}
      >
        <div
          className="flex items-end gap-3 rounded-2xl border px-4 py-3 transition-all duration-200 focus-within:border-white/20"
          style={{ background: "#0a0a0a", borderColor: "#1a1a1a" }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask anything about your business..."
            rows={1}
            disabled={loading}
            className="flex-1 bg-transparent text-white text-sm resize-none outline-none placeholder-gray-600 leading-relaxed"
            style={{ maxHeight: "120px" }}
            onInput={(e) => {
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
            }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-200 active:scale-90"
            style={{
              background: input.trim() && !loading ? "#EC2727" : "#1a1a1a",
              cursor: input.trim() && !loading ? "pointer" : "not-allowed",
            }}
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </button>
        </div>
        <p className="text-center text-xs text-gray-700 mt-2">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>

    </main>
  );
}