import React from 'react'

const Features = () => {

  const FEATURES = [
  {
    icon: "📊",
    title: "Instant Dashboard",
    desc: "Upload your sales file and get a full business intelligence report in seconds. No setup. No technical knowledge needed.",
  },
  {
    icon: "🎯",
    title: "Nigerian Benchmarks",
    desc: "See how your margins compare to real Lagos retail averages — by category. Provision stores, pharmacies, fashion retail and more.",
  },
  {
    icon: "🤖",
    title: "Ask Your AI Analyst",
    desc: "Type any question about your business. \"Which product should I restock?\" \"What was my best month?\" Get real answers from your data.",
  },
  {
    icon: "📈",
    title: "Revenue Trends",
    desc: "Spot growth patterns, dead stock, and seasonal spikes automatically. See what is driving your numbers — and what is dragging them down.",
  },
];
  return (
    <div>
      <section id="features" className="py-24 px-6" style={{ background: "#0a0a0a" }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "#EC2727" }}>What You Get</p>
            <h2 className="font-black text-4xl md:text-5xl text-white tracking-tight">Everything a Nigerian SME<br />needs to grow.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 group cursor-default"
                style={{ background: "#111" }}
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-white font-bold text-xl mb-3">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Features