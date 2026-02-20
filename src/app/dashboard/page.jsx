"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";

// ── FALLBACK (used if localStorage is empty) ─────────────────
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
  insights: [
    {
      tag: "Pricing",
      insight: "Your average margin of 12.4% is 5.6% below the Lagos provision store average of 18–22%.",
      action: "Review pricing on Peak Milk and Indomie — small increases of ₦20–₦50 per unit can close this gap without losing customers.",
    },
    {
      tag: "Dead Stock",
      insight: "Cowbell Sachet Milk contributes only 2.5% of revenue at a 4% margin — your worst performer.",
      action: "Reduce reorder quantity by 60% and redirect capital into Dettol Soap, your highest-margin product at 28%.",
    },
    {
      tag: "Seasonality",
      insight: "Your Nov–Jan revenue surge of 18% aligns with Lagos salary cycles and December festive spending.",
      action: "Stock up on high-margin items by mid-November. Increase Dettol and Milo inventory 40% before December.",
    },
    {
      tag: "Growth",
      insight: "Month-on-month growth of 8.3% is above the 5–6% typical for Lagos provision stores.",
      action: "Identify the top 3 products driving December growth and prioritize their stock year-round.",
    },
  ],
};

// ── HELPERS ──────────────────────────────────────────────────
function fmt(n) {
  if (n >= 1000000) return "₦" + (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return "₦" + (n / 1000).toFixed(0) + "K";
  return "₦" + n.toLocaleString();
}

function fmtFull(n) {
  return "₦" + Number(n).toLocaleString("en-NG");
}

const TAG_COLORS = {
  Pricing: "#EC2727",
  "Dead Stock": "#C9184A",
  Seasonality: "#1A7A4A",
  Growth: "#0077B6",
  Inventory: "#7B2FBE",
};

// ── CUSTOM TOOLTIP ────────────────────────────────────────────
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl px-4 py-3 border border-white/10 shadow-2xl"
      style={{ background: "#111" }}>
      <p className="text-gray-400 text-xs mb-1">{label}</p>
      <p className="text-white font-bold text-sm">{fmtFull(payload[0].value)}</p>
    </div>
  );
}

// ── KPI CARD ─────────────────────────────────────────────────
function KPICard({ label, value, sub, subColor, icon, delay = 0 }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className="rounded-2xl p-5 border border-white/5 transition-all duration-500 hover:border-white/10 hover:-translate-y-0.5 group"
      style={{
        background: "#0a0a0a",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(16px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-gray-500 text-xs font-medium uppercase tracking-wider">{label}</p>
        <span className="text-lg">{icon}</span>
      </div>
      <p className="text-white font-black text-2xl mb-1 tracking-tight">{value}</p>
      {sub && (
        <p className="text-xs font-semibold" style={{ color: subColor || "#666" }}>{sub}</p>
      )}
    </div>
  );
}

// ── INSIGHT CARD ─────────────────────────────────────────────
function InsightCard({ tag, insight, action, index }) {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const color = TAG_COLORS[tag] || "#EC2727";

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 200 + index * 120);
    return () => clearTimeout(t);
  }, [index]);

  return (
    <div
      className="rounded-2xl border border-white/5 overflow-hidden transition-all duration-300 hover:border-white/10 cursor-pointer"
      style={{
        background: "#0a0a0a",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(12px)",
        transition: `opacity 0.4s ease ${200 + index * 120}ms, transform 0.4s ease ${200 + index * 120}ms`,
      }}
      onClick={() => setOpen((o) => !o)}
    >
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <span
            className="text-xs font-bold px-3 py-1 rounded-full"
            style={{ background: color + "20", color }}
          >
            {tag}
          </span>
          <span className="text-gray-600 text-sm transition-transform duration-200"
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>
            ▾
          </span>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed">{insight}</p>
      </div>

      {open && (
        <div
          className="px-5 pb-5 pt-0 border-t border-white/5"
          style={{ borderTopColor: color + "30" }}
        >
          <div className="flex items-start gap-2 pt-4">
            <span style={{ color }} className="text-sm mt-0.5 flex-shrink-0">→</span>
            <p className="text-sm leading-relaxed" style={{ color: "#aaa" }}>{action}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ── BENCHMARK CARD ────────────────────────────────────────────
function BenchmarkCard({ benchmark, metrics, businessLabel }) {
  const { typicalMarginMin, typicalMarginMax, gap, avgRevenue, topProducts } = benchmark;
  const userMargin = metrics.avgMargin;
  const midBenchmark = (typicalMarginMin + typicalMarginMax) / 2;
  const pct = Math.min((userMargin / typicalMarginMax) * 100, 100);
  const isBelow = userMargin < typicalMarginMin;
  const estimatedMonthlyLoss = Math.round((gap / 100) * metrics.totalRevenue);

  return (
    <div
      className="rounded-2xl border p-6 mb-6"
      style={{
        background: "rgba(236,39,39,0.05)",
        borderColor: "rgba(236,39,39,0.2)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(236,39,39,0.15)" }}>
            <span className="text-lg">🎯</span>
          </div>
          <div>
            <p className="text-white font-bold">Industry Benchmark</p>
            <p className="text-gray-500 text-xs">{businessLabel}</p>
          </div>
        </div>
        <span
          className="text-xs font-bold px-3 py-1.5 rounded-full"
          style={{
            background: isBelow ? "rgba(236,39,39,0.15)" : "rgba(26,122,74,0.15)",
            color: isBelow ? "#EC2727" : "#1A7A4A",
          }}
        >
          {isBelow ? "▼ Below Average" : "✓ On Target"}
        </span>
      </div>

      {/* Main insight */}
      <p className="text-white text-lg font-semibold leading-relaxed mb-5">
        Your margin is{" "}
        <span className="font-black" style={{ color: "#EC2727" }}>
          {userMargin}%
        </span>{" "}
        — the Lagos {businessLabel.toLowerCase()} average is{" "}
        <span className="font-black text-green-400">
          {typicalMarginMin}–{typicalMarginMax}%
        </span>
        .
      </p>

      {/* Margin bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>Your margin</span>
          <span>Industry range</span>
        </div>
        <div className="relative h-3 rounded-full overflow-hidden" style={{ background: "#1a1a1a" }}>
          {/* Benchmark zone */}
          <div
            className="absolute top-0 h-full rounded-full opacity-30"
            style={{
              left: `${(typicalMarginMin / 60) * 100}%`,
              width: `${((typicalMarginMax - typicalMarginMin) / 60) * 100}%`,
              background: "#1A7A4A",
            }}
          />
          {/* User bar */}
          <div
            className="absolute top-0 left-0 h-full rounded-full transition-all duration-1000"
            style={{
              width: `${(userMargin / 60) * 100}%`,
              background: isBelow ? "#EC2727" : "#1A7A4A",
            }}
          />
        </div>
        <div className="flex justify-between text-xs mt-1">
          <span style={{ color: isBelow ? "#EC2727" : "#1A7A4A" }}>{userMargin}%</span>
          <span className="text-green-400">{typicalMarginMin}–{typicalMarginMax}%</span>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl p-3 text-center" style={{ background: "#111" }}>
          <p className="text-xs text-gray-500 mb-1">Gap to close</p>
          <p className="font-black text-white">{gap.toFixed(1)}%</p>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "#111" }}>
          <p className="text-xs text-gray-500 mb-1">Est. monthly loss</p>
          <p className="font-black" style={{ color: "#EC2727" }}>{fmt(estimatedMonthlyLoss)}</p>
        </div>
        <div className="rounded-xl p-3 text-center" style={{ background: "#111" }}>
          <p className="text-xs text-gray-500 mb-1">Industry avg rev</p>
          <p className="font-black text-white text-xs">{avgRevenue}</p>
        </div>
      </div>

      {isBelow && (
        <p className="text-xs text-gray-500 mt-4 leading-relaxed">
          💡 Top margin products in your category: <span className="text-gray-300">{topProducts}</span>. See AI insights below for specific actions.
        </p>
      )}
    </div>
  );
}

// ── MAIN DASHBOARD ────────────────────────────────────────────
export default function DashboardPage() {
  const router = useRouter();
  const [ctx, setCtx] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("nairaiq_context");
    setCtx(saved ? JSON.parse(saved) : FALLBACK);
    setMounted(true);
  }, []);

  if (!mounted || !ctx) {
    return (
      <main className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex items-center gap-3 text-gray-400">
          <div className="w-5 h-5 border-2 border-gray-700 border-t-red-500 rounded-full animate-spin" />
          Loading your dashboard...
        </div>
      </main>
    );
  }

  const { metrics, benchmark, trendData, productData, insights, businessLabel } = ctx;
  const maxRevenue = Math.max(...productData.map((p) => p.revenue));

  return (
    <main className="min-h-screen bg-black text-white">

      {/* ── NAV ───────────────────────────────────────────── */}
      <nav
        className="sticky top-0 z-50 px-6 h-16 flex items-center justify-between border-b border-white/5"
        style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#EC2727" }}>
            <span className="text-white font-black text-xs">N</span>
          </div>
          <span className="font-black text-white">NairaIQ</span>
        </div>

        <div className="flex items-center gap-2 text-xs text-gray-500 bg-white/5 px-3 py-1.5 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          {businessLabel}
        </div>

        <button
          onClick={() => router.push("/analyst")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200 hover:opacity-90 active:scale-95"
          style={{ background: "#EC2727", color: "white" }}
        >
          <span>🤖</span> Ask AI Analyst
        </button>
      </nav>

      <div className="max-w-6xl mx-auto px-6 py-8">

        {/* ── PAGE HEADER ───────────────────────────────── */}
        <div className="mb-8">
          <h1 className="font-black text-3xl md:text-4xl text-white tracking-tight mb-1">
            Business Dashboard
          </h1>
          <p className="text-gray-500 text-sm">
            AI analysis complete · {businessLabel} · Last updated just now
          </p>
        </div>

        {/* ── KPI CARDS ─────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
          <KPICard
            label="Total Revenue"
            value={fmt(metrics.totalRevenue)}
            sub={`+${metrics.monthlyGrowth}% this month`}
            subColor="#22c55e"
            icon="💰"
            delay={0}
          />
          <KPICard
            label="Units Sold"
            value={metrics.unitsSold.toLocaleString()}
            sub="Total units"
            icon="📦"
            delay={80}
          />
          <KPICard
            label="Best Seller"
            value={metrics.bestSeller}
            sub="Top by revenue"
            subColor="#EC2727"
            icon="🏆"
            delay={160}
          />
          <KPICard
            label="Avg Margin"
            value={`${metrics.avgMargin}%`}
            sub={`${benchmark.gap.toFixed(1)}% below industry`}
            subColor="#EC2727"
            icon="📊"
            delay={240}
          />
          <KPICard
            label="Monthly Growth"
            value={`+${metrics.monthlyGrowth}%`}
            sub="vs last month"
            subColor="#22c55e"
            icon="📈"
            delay={320}
          />
        </div>

        {/* ── BENCHMARK CARD ────────────────────────────── */}
        <BenchmarkCard
          benchmark={benchmark}
          metrics={metrics}
          businessLabel={businessLabel}
        />

        {/* ── CHARTS ROW ────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-6 mb-8">

          {/* Revenue Trend */}
          <div className="rounded-2xl border border-white/5 p-6" style={{ background: "#0a0a0a" }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white font-bold text-lg">Revenue Trend</h2>
                <p className="text-gray-500 text-xs">Monthly performance</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full text-green-400 font-semibold"
                style={{ background: "rgba(34,197,94,0.1)" }}>
                +{metrics.monthlyGrowth}% ↑
              </span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={trendData} margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fill: "#555", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#555", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => fmt(v)}
                  width={55}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#EC2727"
                  strokeWidth={2.5}
                  dot={{ fill: "#EC2727", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "#EC2727", stroke: "#fff", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Product Performance */}
          <div className="rounded-2xl border border-white/5 p-6" style={{ background: "#0a0a0a" }}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white font-bold text-lg">Product Performance</h2>
                <p className="text-gray-500 text-xs">Revenue by product</p>
              </div>
              <span className="text-xs px-3 py-1 rounded-full text-gray-400 border border-white/10">
                {productData.length} products
              </span>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart
                data={productData}
                layout="vertical"
                margin={{ top: 0, right: 10, bottom: 0, left: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" horizontal={false} />
                <XAxis
                  type="number"
                  tick={{ fill: "#555", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v) => fmt(v)}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fill: "#888", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                  width={90}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" radius={[0, 6, 6, 0]} maxBarSize={24}>
                  {productData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.margin < 8 ? "#EC2727" : entry.margin >= 20 ? "#1A7A4A" : "#444"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm" style={{ background: "#1A7A4A" }} /> High margin
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm" style={{ background: "#444" }} /> Average
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm" style={{ background: "#EC2727" }} /> Dead stock
              </span>
            </div>
          </div>
        </div>

        {/* ── AI INSIGHTS ───────────────────────────────── */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-white font-bold text-xl">AI Profit Insights</h2>
              <p className="text-gray-500 text-xs">Click any card to see the recommended action</p>
            </div>
            <span
              className="text-xs px-3 py-1.5 rounded-full font-semibold"
              style={{ background: "rgba(236,39,39,0.1)", color: "#EC2727" }}
            >
              {insights.length} insights
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {insights.map((ins, i) => (
              <InsightCard key={i} {...ins} index={i} />
            ))}
          </div>
        </div>

        {/* ── CTA TO ANALYST ────────────────────────────── */}
        <div
          className="rounded-2xl p-8 text-center border"
          style={{
            background: "linear-gradient(135deg, #0a0a0a 0%, rgba(236,39,39,0.05) 100%)",
            borderColor: "rgba(236,39,39,0.15)",
          }}
        >
          <div className="text-4xl mb-4">🤖</div>
          <h3 className="text-white font-black text-2xl mb-2">Have a deeper question?</h3>
          <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
            Ask your AI Analyst anything about your business. "Which product should I restock?" "What drove my December spike?" Get answers from your actual data.
          </p>
          <button
            onClick={() => router.push("/analyst")}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: "#EC2727", color: "white", boxShadow: "0 0 40px rgba(236,39,39,0.3)" }}
          >
            Ask Your AI Analyst →
          </button>
        </div>

      </div>
    </main>
  );
}