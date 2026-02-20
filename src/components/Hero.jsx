import React from 'react'
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';


const Hero = () => {
   const [visible, setVisible] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();

   useEffect(() => {
    setVisible(true);
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div>
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16">

        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(#EC2727 1px, transparent 1px), linear-gradient(90deg, #EC2727 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Glow */}
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(circle, #EC2727, transparent)" }}
        />

        <div
          className="relative z-10 max-w-4xl mx-auto"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(32px)",
            transition: "all 0.8s cubic-bezier(0.16,1,0.3,1)",
          }}
        >
          {/* Badge */}
          {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs text-gray-400 mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "#EC2727" }} />
            Built for the 2026 Cavista Tech Hackathon
          </div> */}

          {/* Headline */}
          <h1 className="font-black leading-none tracking-tight mb-6" style={{ fontSize: "clamp(2.8rem, 7vw, 6rem)" }}>
            Your Sales Data
            <br />
            <span style={{ color: "#EC2727" }}>Finally Makes Sense.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Upload your spreadsheet. NairaIQ turns it into a full business intelligence dashboard with AI insights benchmarked against real Nigerian retail data.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={() => router.push("/upload")}
              className="group flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-2xl"
              style={{ background: "#EC2727", color: "white", boxShadow: "0 0 40px rgba(236,39,39,0.4)" }}
            >
              Upload Your Sales File
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={() => document.getElementById("how").scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 rounded-xl font-bold text-lg border border-white/20 text-gray-300 hover:text-white hover:border-white/40 transition-all duration-200"
            >
              See How It Works
            </button>
          </div>

          {/* Mock dashboard preview */}
          <div
            className="relative mx-auto max-w-3xl rounded-2xl overflow-hidden border border-white/10"
            style={{ background: "#0a0a0a", boxShadow: "0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.05)" }}
          >
            {/* Fake browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5" style={{ background: "#111" }}>
              <div className="w-3 h-3 rounded-full bg-red-500 opacity-60" />
              <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-60" />
              <div className="w-3 h-3 rounded-full bg-green-500 opacity-60" />
              <div className="flex-1 mx-4 bg-white/5 rounded-md px-3 py-1 text-xs text-gray-500">nairaiq.app/dashboard</div>
            </div>

            {/* Mock KPI cards */}
            <div className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                {[
                  { label: "Total Revenue", value: "₦487,350", delta: "+8.3%" },
                  { label: "Best Seller", value: "Indomie", delta: "₦98,400" },
                  { label: "Your Margin", value: "12.4%", delta: "▼ Below avg" },
                  { label: "Units Sold", value: "2,341", delta: "+124 units" },
                ].map((kpi, i) => (
                  <div key={i} className="rounded-xl p-3 border border-white/5" style={{ background: "#111" }}>
                    <p className="text-xs text-gray-500 mb-1">{kpi.label}</p>
                    <p className="text-white font-bold text-sm">{kpi.value}</p>
                    <p className="text-xs mt-1" style={{ color: kpi.delta.includes("▼") ? "#EC2727" : "#22c55e" }}>{kpi.delta}</p>
                  </div>
                ))}
              </div>

              {/* Mock benchmark card */}
              <div
                className="rounded-xl p-4 border text-left"
                style={{ background: "rgba(236,39,39,0.08)", borderColor: "rgba(236,39,39,0.3)" }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "#EC2727", color: "white" }}>BENCHMARK</span>
                  <span className="text-xs text-gray-400">Provision Store · Lagos</span>
                </div>
                <p className="text-sm text-white font-medium">
                  Your margin is <span style={{ color: "#EC2727" }}>12.4%</span> — the Lagos average is <span className="text-green-400">18–22%.</span>
                </p>
                <p className="text-xs text-gray-400 mt-1">You're leaving approximately ₦47,000/month on the table. Here's how to close the gap →</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Hero