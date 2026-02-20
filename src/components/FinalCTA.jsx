import React from 'react'
import { useRouter } from 'next/navigation';

const FinalCTA = () => {
  const router = useRouter();

  return (
    <div>
      <section className="py-32 px-6 relative overflow-hidden" style={{ background: "#0a0a0a" }}>
        <div
          className="absolute inset-0 opacity-20"
          style={{ background: "radial-gradient(ellipse at center, rgba(236,39,39,0.3) 0%, transparent 70%)" }}
        />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <h2 className="font-black text-5xl md:text-6xl text-white tracking-tight mb-6">
            Your business data<br />
            <span style={{ color: "#EC2727" }}>deserves answers.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
            Join the SME owners who finally understand their numbers. Upload your sales file and get your first insight in under 30 seconds.
          </p>
          <button
            onClick={() => router.push("/upload")}
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-xl font-bold text-xl transition-all duration-200 hover:scale-105 active:scale-95"
            style={{ background: "#EC2727", color: "white", boxShadow: "0 0 60px rgba(236,39,39,0.5)" }}
          >
            Upload Your Sales File
            <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
          </button>
          <p className="text-gray-600 text-sm mt-4">Free. No account needed. Works with any CSV or Excel file.</p>
        </div>
      </section>
    </div>
  )
}

export default FinalCTA