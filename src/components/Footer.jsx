import React from 'react'

const Footer = () => {
  return (
          <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded flex items-center justify-center" style={{ background: "#EC2727" }}>
              <span className="text-white font-black text-xs">N</span>
            </div>
            <span className="font-black text-white">NairaIQ</span>
          </div>
          <p className="text-gray-600 text-sm">Built for the 2026 Cavista Tech Hackathon · Real solutions for real people.</p>
          <p className="text-gray-600 text-sm">Made with ❤️ From ZionX Team</p>
        </div>
      </footer>
  )
}

export default Footer