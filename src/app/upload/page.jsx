"use client";
import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";

// ─────────────────────────────────────────────────────────────
// 🔧 TOGGLE: set to false when backend /api/analyze is ready
const DEMO_MODE = true;
// ─────────────────────────────────────────────────────────────

const MOCK_RESULT = {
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
      action: "Reduce reorder quantity by 60% and redirect that capital into Dettol Soap, your highest-margin product at 28%.",
    },
    {
      tag: "Seasonality",
      insight: "Your Nov–Jan revenue surge of 18% aligns with Lagos salary cycles and December festive spending.",
      action: "Stock up on high-margin items by mid-November. Increase Dettol and Milo inventory 40% before December.",
    },
    {
      tag: "Growth",
      insight: "Month-on-month growth of 8.3% is above the 5–6% typical for Lagos provision stores.",
      action: "Identify the top 3 products driving December growth and prioritize their stock year-round to maintain momentum.",
    },
  ],
};

const LOADING_STEPS = [
  { label: "Reading your sales data...", duration: 1200 },
  { label: "Detecting your business type...", duration: 1400 },
  { label: "Comparing with Nigerian industry benchmarks...", duration: 1600 },
  { label: "Generating AI profit insights...", duration: 1400 },
  { label: "Building your dashboard...", duration: 800 },
];

const ACCEPTED_TYPES = [
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

const REQUIRED_COLUMNS = ["date", "product", "quantity", "price"];

function parseCSV(text) {
  const lines = text.trim().split("\n");
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase().replace(/['"]/g, ""));
  const rows = lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim().replace(/['"]/g, ""));
    return Object.fromEntries(headers.map((h, i) => [h, values[i]]));
  });
  return { headers, rows };
}

function validateHeaders(headers) {
  const missing = REQUIRED_COLUMNS.filter(
    (col) => !headers.some((h) => h.includes(col))
  );
  return missing;
}

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef(null);

  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [loadingDone, setLoadingDone] = useState(false);

  const handleFile = useCallback((f) => {
    setFileError("");
    setFile(null);

    if (!f) return;

    const ext = f.name.split(".").pop().toLowerCase();
    if (!["csv", "xlsx", "xls"].includes(ext)) {
      setFileError("Please upload a CSV or Excel file (.csv, .xlsx, .xls)");
      return;
    }

    if (f.size > 20 * 1024 * 1024) {
      setFileError("File size must be under 20MB.");
      return;
    }

    setFile(f);
  }, []);

  const onDrop = useCallback(
    (e) => {
      e.preventDefault();
      setDragOver(false);
      const f = e.dataTransfer.files[0];
      handleFile(f);
    },
    [handleFile]
  );

  const onFileChange = (e) => handleFile(e.target.files[0]);

  const runLoadingSteps = async () => {
    for (let i = 0; i < LOADING_STEPS.length; i++) {
      setLoadingStep(i);
      await new Promise((r) => setTimeout(r, LOADING_STEPS[i].duration));
    }
    setLoadingDone(true);
  };

  const handleAnalyze = async () => {
    if (!file) return;
    setLoading(true);
    setLoadingStep(0);
    setLoadingDone(false);

    try {
      let result;

      if (DEMO_MODE) {
        // ── DEMO MODE: simulate API delay + use mock data ──
        await runLoadingSteps();
        result = MOCK_RESULT;
      } else {
        // ── REAL MODE: call /api/analyze ──
        const text = await file.text();
        const { headers, rows } = parseCSV(text);

        const missing = validateHeaders(headers);
        if (missing.length > 0) {
          setFileError(`Missing required columns: ${missing.join(", ")}. Please check your file.`);
          setLoading(false);
          return;
        }

        // Start loading animation in parallel with API call
        runLoadingSteps();

        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rows }),
        });

        if (!res.ok) throw new Error("Analysis failed. Please try again.");
        result = await res.json();

        // Wait for loading steps to finish if API was fast
        await new Promise((r) => setTimeout(r, 800));
        setLoadingDone(true);
      }

      // Save to localStorage for dashboard + analyst pages
      localStorage.setItem("nairaiq_context", JSON.stringify(result));

      // Small pause to show completion state
      await new Promise((r) => setTimeout(r, 600));
      router.push("/dashboard");
    } catch (err) {
      setFileError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
      setLoadingDone(false);
    }
  };

  // ── LOADING SCREEN ─────────────────────────────────────────
  if (loading) {
    return (
      <main className="min-h-screen bg-black flex flex-col items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-12">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#EC2727" }}>
              <span className="text-white font-black text-sm">N</span>
            </div>
            <span className="font-black text-xl text-white">NairaIQ</span>
          </div>

          {/* Animated ring */}
          <div className="relative w-24 h-24 mx-auto mb-10">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 96 96">
              <circle cx="48" cy="48" r="40" fill="none" stroke="#1a1a1a" strokeWidth="6" />
              <circle
                cx="48" cy="48" r="40"
                fill="none"
                stroke="#EC2727"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 40}`}
                strokeDashoffset={`${2 * Math.PI * 40 * (1 - (loadingStep + 1) / LOADING_STEPS.length)}`}
                style={{ transition: "stroke-dashoffset 0.8s cubic-bezier(0.4,0,0.2,1)" }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              {loadingDone ? (
                <span className="text-2xl">✓</span>
              ) : (
                <span className="text-white font-black text-lg">
                  {Math.round(((loadingStep + 1) / LOADING_STEPS.length) * 100)}%
                </span>
              )}
            </div>
          </div>

          {/* Step label */}
          <p className="text-white font-semibold text-lg mb-3">
            {loadingDone ? "Dashboard ready!" : LOADING_STEPS[loadingStep]?.label}
          </p>
          <p className="text-gray-500 text-sm mb-10">
            {loadingDone ? "Redirecting you now..." : "Analyzing your Nigerian retail data..."}
          </p>

          {/* Step dots */}
          <div className="flex items-center justify-center gap-2">
            {LOADING_STEPS.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-500"
                style={{
                  width: i === loadingStep && !loadingDone ? "24px" : "8px",
                  height: "8px",
                  background: i <= loadingStep ? "#EC2727" : "#222",
                }}
              />
            ))}
          </div>

          {/* Steps list */}
          <div className="mt-10 text-left space-y-3">
            {LOADING_STEPS.map((step, i) => (
              <div key={i} className="flex items-center gap-3">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{
                    background: loadingDone || i < loadingStep ? "#EC2727" : i === loadingStep ? "rgba(236,39,39,0.2)" : "#111",
                    border: i === loadingStep && !loadingDone ? "1px solid #EC2727" : "none",
                  }}
                >
                  {(loadingDone || i < loadingStep) && (
                    <span className="text-white text-xs">✓</span>
                  )}
                  {i === loadingStep && !loadingDone && (
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#EC2727" }} />
                  )}
                </div>
                <span
                  className="text-sm transition-colors duration-300"
                  style={{ color: loadingDone || i <= loadingStep ? "#fff" : "#444" }}
                >
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>
    );
  }

  // ── UPLOAD SCREEN ──────────────────────────────────────────
  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12">

      {/* Back nav */}
      <div className="fixed top-0 left-0 right-0 z-50 px-6 h-16 flex items-center" style={{ borderBottom: "1px solid #111" }}>
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
        >
          ← Back
        </button>
        <div className="flex items-center gap-2 mx-auto">
          <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: "#EC2727" }}>
            <span className="text-white font-black text-xs">N</span>
          </div>
          <span className="font-black text-white">NairaIQ</span>
        </div>
        <div className="w-16" />
      </div>

      <div className="w-full max-w-xl pt-16">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-black text-4xl text-white mb-3 tracking-tight">
            Upload your sales file
          </h1>
          <p className="text-gray-400">
            CSV or Excel. We handle the rest — insights in under 30 seconds.
          </p>
        </div>

        {/* Drop zone */}
        <div
          onClick={() => !file && fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          className="relative rounded-2xl border-2 border-dashed transition-all duration-300 cursor-pointer mb-4 overflow-hidden"
          style={{
            borderColor: dragOver ? "#EC2727" : file ? "#EC2727" : "#333",
            background: dragOver ? "rgba(236,39,39,0.05)" : file ? "rgba(236,39,39,0.03)" : "#0a0a0a",
            minHeight: "220px",
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            className="hidden"
            onChange={onFileChange}
          />

          <div className="flex flex-col items-center justify-center p-10 text-center min-h-[220px]">
            {file ? (
              <>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: "rgba(236,39,39,0.1)" }}
                >
                  <span className="text-3xl">📄</span>
                </div>
                <p className="text-white font-bold text-lg mb-1">{file.name}</p>
                <p className="text-gray-400 text-sm mb-4">
                  {(file.size / 1024).toFixed(1)} KB · Ready to analyze
                </p>
                <button
                  onClick={(e) => { e.stopPropagation(); setFile(null); setFileError(""); }}
                  className="text-xs text-gray-500 hover:text-gray-300 underline transition-colors"
                >
                  Remove file
                </button>
              </>
            ) : (
              <>
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300"
                  style={{ background: dragOver ? "rgba(236,39,39,0.15)" : "#111" }}
                >
                  <span className="text-3xl">{dragOver ? "📂" : "📁"}</span>
                </div>
                <p className="text-white font-semibold text-lg mb-2">
                  {dragOver ? "Drop it here" : "Drag & drop your file here"}
                </p>
                <p className="text-gray-500 text-sm mb-4">or click to browse</p>
                <span
                  className="text-xs px-3 py-1 rounded-full border"
                  style={{ borderColor: "#333", color: "#666" }}
                >
                  CSV · XLSX · XLS · Max 20MB
                </span>
              </>
            )}
          </div>
        </div>

        {/* Error */}
        {fileError && (
          <div
            className="flex items-start gap-3 p-4 rounded-xl mb-4 text-sm"
            style={{ background: "rgba(236,39,39,0.1)", border: "1px solid rgba(236,39,39,0.3)" }}
          >
            <span>⚠️</span>
            <p style={{ color: "#EC2727" }}>{fileError}</p>
          </div>
        )}

        {/* Column guide */}
        <div className="rounded-xl p-4 mb-6 border border-white/5" style={{ background: "#0a0a0a" }}>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Expected columns in your file</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { col: "Date", note: "e.g. 2024-01-15", required: true },
              { col: "Product Name", note: "e.g. Indomie Noodles", required: true },
              { col: "Quantity", note: "Units sold", required: true },
              { col: "Unit Price", note: "Selling price", required: true },
              { col: "Cost Price", note: "What you paid", required: false },
            ].map((c) => (
              <div key={c.col} className="flex items-start gap-2">
                <span
                  className="text-xs px-1.5 py-0.5 rounded font-bold mt-0.5 flex-shrink-0"
                  style={{
                    background: c.required ? "rgba(236,39,39,0.15)" : "#1a1a1a",
                    color: c.required ? "#EC2727" : "#555",
                  }}
                >
                  {c.required ? "REQ" : "OPT"}
                </span>
                <div>
                  <p className="text-white text-xs font-semibold">{c.col}</p>
                  <p className="text-gray-600 text-xs">{c.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Analyze button */}
        <button
          onClick={handleAnalyze}
          disabled={!file}
          className="w-full py-4 rounded-xl font-bold text-lg transition-all duration-200 active:scale-95"
          style={{
            background: file ? "#EC2727" : "#1a1a1a",
            color: file ? "white" : "#444",
            cursor: file ? "pointer" : "not-allowed",
            boxShadow: file ? "0 0 40px rgba(236,39,39,0.3)" : "none",
          }}
        >
          {file ? "Analyze My Business →" : "Select a file to continue"}
        </button>

        {DEMO_MODE && (
          <p className="text-center text-xs text-gray-600 mt-3">
            🧪 Demo mode — upload any file to see the full experience
          </p>
        )}

        <p className="text-center text-xs text-gray-600 mt-3">
          Your data stays private. Nothing is stored on our servers.
        </p>
      </div>
    </main>
  );
}