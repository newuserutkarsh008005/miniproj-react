import React, { useState } from 'react'
import First from './components/first/First'

const App = () => {
  const [isDark, setIsDark] = useState(false)

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDark ? 'bg-slate-900 text-white' : 'bg-[#ebf0fe] text-slate-900'}`}>
      {/* Sticky Header with Logo and Theme Toggle */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-white/30 dark:bg-slate-900/30 border-b border-gray-200/20">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-500 to-orange-400 flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/30 ring-2 ring-amber-300">
            ☀️
          </div>
          <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-amber-600 dark:from-amber-300 dark:to-orange-400">
            RisingSun
          </span>
        </div>
        <button
          onClick={() => setIsDark(!isDark)}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-slate-800/70 shadow-sm hover:shadow transition-all text-sm font-medium"
          aria-label="Toggle Theme"
        >
          {isDark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>

      {/* Landing Page Content with Revealing & Rising Sun Scroll Effect */}
      <main className="relative overflow-hidden">
        {/* Fixed Rising Sun Background Effect on Scroll */}
        <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-0 opacity-40">
          <div className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full bg-gradient-to-t from-orange-500 via-amber-400 to-yellow-200 blur-3xl animate-rising-sun transform translate-y-1/2" />
        </div>

        {/* Hero Revealing Section */}
        <section className="relative z-10 min-h-[80vh] flex flex-col items-center justify-center text-center px-4 animate-reveal">
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-orange-600 via-amber-500 to-yellow-500 dark:from-amber-200 dark:via-orange-400 dark:to-yellow-300 drop-shadow-sm">
            Experience the Sunrise
          </h1>
          <p className="max-w-xl text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 font-light">
            A modern revealing landing experience powered by theme switching and dynamic scroll effects.
          </p>
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold shadow-lg shadow-orange-500/30 hover:scale-105 transition-transform">
              Get Started
            </button>
          </div>
        </section>

        {/* Content Section */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 py-12 animate-reveal-slow">
          <First />
        </div>
      </main>
    </div>
  )
}

export default App