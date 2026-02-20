import React from 'react'

const Stats = () => {

  const STATS = [
  { value: "40M+", label: "Nigerian SMEs with no analytics" },
  { value: "< 30s", label: "Time to your first insight" },
  { value: "5", label: "Business categories supported" },
  { value: "100%", label: "Built for Nigerian retail" },
];
  return (
    <div>
      <section className="py-16 px-6 border-y border-white/5" style={{ background: "#0a0a0a" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <div key={i} className="text-center">
            <div className="font-black text-4xl md:text-5xl mb-2" style={{ color: "#EC2727" }}>{s.value}</div>
            <div className="text-sm text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Stats