import React from 'react'

const DemoInsight = () => {
  return (
    <div>
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-widest uppercase mb-6" style={{ color: "#EC2727" }}>Real Insight Example</p>
          <div
            className="rounded-2xl p-8 md:p-12 border text-left"
            style={{ background: "#0f0f0f", borderColor: "rgba(236,39,39,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ background: "rgba(236,39,39,0.1)" }}>🤖</div>
              <div>
                <p className="text-white font-bold text-sm">NairaIQ AI Analyst</p>
                <p className="text-gray-500 text-xs">Responding to: "Why is my margin low?"</p>
              </div>
            </div>

            <p className="text-white text-lg leading-relaxed mb-4">
              Your current gross margin is <span style={{ color: "#EC2727" }} className="font-bold">12.4%</span>. The typical provision store in Lagos runs <span className="text-green-400 font-bold">18–22%</span>.
            </p>
            <p className="text-gray-300 leading-relaxed mb-4">
              The main drag is <strong className="text-white">Cowbell Sachet Milk</strong> — generating only ₦12,400 revenue at a 4% margin. Meanwhile your highest-margin product, <strong className="text-white">Dettol Soap at 28%</strong>, is undersupplied.
            </p>
            <p className="text-gray-400 leading-relaxed text-sm">
              Recommendation: Cut Cowbell reorder by 60%, redirect that capital into Dettol and Milo. Estimated margin improvement: <span className="text-green-400 font-bold">+4.2% in 60 days.</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DemoInsight