import React from 'react'

const HowItWorks = () => {
  const STEPS = [
    { num: "01", title: "Upload your sales file", desc: "CSV or Excel. Just the basics — date, product, quantity, price." },
    { num: "02", title: "AI analyzes your business", desc: "We detect your business type, benchmark your margins, and generate insights." },
    { num: "03", title: "Get your dashboard", desc: "Revenue trends, best sellers, dead stock, and industry comparisons — instantly." },
    { num: "04", title: "Ask deeper questions", desc: "Use the AI Analyst to dig into anything. Your data, your questions, real answers." },
];
  return (
    <div>
      <section id="how" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: "#EC2727" }}>The Process</p>
            <h2 className="font-black text-4xl md:text-5xl text-white tracking-tight">From spreadsheet to insight<br />in four steps.</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {STEPS.map((s, i) => (
              <div
                key={i}
                className="relative p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 group"
                style={{ background: "#0a0a0a" }}
              >
                <div
                  className="text-6xl font-black mb-4 transition-colors duration-300"
                  style={{ color: "rgba(236,39,39,0.15)", lineHeight: 1 }}
                >
                  {s.num}
                </div>
                <h3 className="text-white font-bold text-xl mb-2 group-hover:text-white transition-colors">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                <div
                  className="absolute top-0 left-0 w-1 h-0 group-hover:h-full rounded-l-2xl transition-all duration-500"
                  style={{ background: "#EC2727" }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HowItWorks