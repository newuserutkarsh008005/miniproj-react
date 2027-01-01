import React, { useState } from 'react'
import First from './components/first/First'

const App = () => {
  const [isDark, setIsDark] = useState(false)

  return (
    <div className={`min-h-[400vh] transition-colors duration-700 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-900 text-slate-100'}`}>
      {/* Sticky Premium Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 backdrop-blur-xl bg-slate-950/40 border-b border-amber-500/10">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)] animate-pulse" />
          <span className="font-light text-lg tracking-[0.3em] uppercase bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-400">
            AURA
          </span>
        </div>
        <button
          onClick={() => setIsDark(!isDark)}
          className="px-4 py-1.5 rounded-full border border-amber-500/20 bg-slate-900/60 backdrop-blur-md hover:border-amber-500/50 transition-all text-xs tracking-widest uppercase text-amber-200/80"
          aria-label="Toggle Theme"
        >
          {isDark ? 'Light Mode' : 'Dark Mode'}
        </button>
      </header>

      {/* Sticky Viewport Container for Interactive Walking Character on Scroll */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-between py-16">
        {/* Subtle Ambient Glowing Background */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
          <div className="w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent blur-[120px]" />
        </div>

        {/* Top Minimalist Header Tagline */}
        <div className="relative z-10 text-center mt-12 opacity-80">
          <p className="text-xs tracking-[0.4em] uppercase text-amber-400/90 font-light">
            Journey Through Simplicity
          </p>
        </div>

        {/* Walking Figure Container */}
        <div className="relative z-10 flex flex-col items-center justify-center my-auto">
          <div className="relative w-24 h-44 flex flex-col items-center">
            {/* Head */}
            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-200 to-yellow-400 shadow-[0_0_15px_rgba(251,191,36,0.5)] mb-1 animate-bounce" style={{ animationDuration: '0.8s' }} />
            
            {/* Torso & Arms */}
            <div className="relative w-8 h-16 bg-gradient-to-b from-amber-100 to-amber-300/80 rounded-md shadow-sm">
              {/* Left Arm */}
              <div className="absolute top-1 -left-2 w-2 h-12 bg-amber-200 rounded-full origin-top animate-[spin_1.6s_ease-in-out_infinite_alternate]" />
              {/* Right Arm */}
              <div className="absolute top-1 -right-2 w-2 h-12 bg-amber-200 rounded-full origin-top animate-[spin_1.6s_ease-in-out_infinite_alternate-reverse]" />
            </div>

            {/* Legs with Walking Animation */}
            <div className="relative w-8 h-16 flex justify-around">
              {/* Left Leg */}
              <div className="w-2.5 h-16 bg-gradient-to-b from-amber-300 to-amber-500 rounded-full origin-top animate-[spin_0.8s_ease-in-out_infinite_alternate]" />
              {/* Right Leg */}
              <div className="w-2.5 h-16 bg-gradient-to-b from-amber-300 to-amber-500 rounded-full origin-top animate-[spin_0.8s_ease-in-out_infinite_alternate-reverse]" />
            </div>

            {/* Ground Shadow */}
            <div className="w-16 h-2 bg-amber-500/20 rounded-full blur-sm mt-1 animate-pulse" />
          </div>
        </div>

        {/* Scroll Indicator Prompt */}
        <div className="relative z-10 text-center mb-6 flex flex-col items-center gap-2">
          <span className="text-[10px] tracking-[0.5em] uppercase text-slate-400 font-light">
            Scroll To Walk
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-amber-400 to-transparent animate-pulse" />
        </div>
      </div>
    </div>
  )
}

export default App