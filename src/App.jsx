import React, { useState } from 'react'
import {
  Sparkles,
  Zap,
  ShieldCheck,
  Layers,
  ArrowRight,
  CheckCircle2,
  Star,
  ChevronRight,
  Menu,
  X,
  Globe,
  Cpu,
  Moon,
  Sun
} from 'lucide-react'

const App = () => {
  const [isDark, setIsDark] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('monthly')

  const features = [
    {
      icon: <Zap className="w-6 h-6 text-amber-400" />,
      title: 'Ultra-Fast Performance',
      description: 'Built with cutting-edge edge engine technology ensuring lightning-fast loads and sub-millisecond responsiveness.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-amber-400" />,
      title: 'Enterprise Security',
      description: 'Bank-grade encryption, automated compliance checks, and real-time anomaly detection out of the box.'
    },
    {
      icon: <Layers className="w-6 h-6 text-amber-400" />,
      title: 'Modular Architecture',
      description: 'Seamlessly plug into your existing workflow with zero friction and hyper-scalable modular components.'
    },
    {
      icon: <Cpu className="w-6 h-6 text-amber-400" />,
      title: 'AI Automation',
      description: 'Smart automated insights powered by next-generation neural engines to maximize operational efficiency.'
    },
    {
      icon: <Globe className="w-6 h-6 text-amber-400" />,
      title: 'Global CDN Network',
      description: 'Distributed infrastructure spanning over 200 nodes worldwide to ensure 99.99% uptime anywhere.'
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-400" />,
      title: 'Intelligent Analytics',
      description: 'Deep visual data dashboards offering granular metrics and real-time actionable intelligence.'
    }
  ]

  const testimonials = [
    {
      quote: "AURA transformed our entire workflow in less than a week. The design standards and execution speed are unmatched.",
      author: "Elena Rostova",
      role: "Head of Product at Nexus Studio",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    },
    {
      quote: "The sheer elegance combined with high-grade security made AURA an instant choice for our engineering leads.",
      author: "Marcus Vance",
      role: "CTO at Hyperion Tech",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
    },
    {
      quote: "Exceptional UI/UX and smooth responsiveness across device sizes. It set a brand-new standard for our company.",
      author: "Sophia Chen",
      role: "Design Director at Pulse Interactive",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
    }
  ]

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ${isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      {/* Sticky Premium Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-colors border-b ${isDark ? 'bg-slate-950/70 border-amber-500/10' : 'bg-white/70 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)] animate-pulse" />
            <span className="font-bold text-xl tracking-[0.2em] uppercase bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500">
              AURA
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium opacity-90">
            <a href="#features" className="hover:text-amber-400 transition-colors">Features</a>
            <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
            <a href="#testimonials" className="hover:text-amber-400 transition-colors">Testimonials</a>
            <a href="#pricing" className="hover:text-amber-400 transition-colors">Pricing</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full border transition-all ${isDark ? 'border-amber-500/20 bg-slate-900/60 hover:border-amber-500/50 text-amber-300' : 'border-slate-300 bg-slate-100 hover:border-slate-400 text-slate-700'}`}
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href="#get-started"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-semibold text-sm shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all transform hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setIsDark(!isDark)}
              className={`p-2 rounded-full border ${isDark ? 'border-amber-500/20 bg-slate-900 text-amber-300' : 'border-slate-300 bg-slate-100 text-slate-700'}`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-amber-400 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className={`md:hidden border-b px-6 py-4 flex flex-col gap-4 text-sm font-medium ${isDark ? 'bg-slate-950/95 border-amber-500/10' : 'bg-white border-slate-200'}`}>
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#testimonials" onClick={() => setMobileMenuOpen(false)}>Testimonials</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <a
              href="#get-started"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center py-2.5 rounded-full bg-amber-500 text-slate-950 font-semibold"
            >
              Get Started
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 pb-24 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-30">
          <div className="w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-amber-500/20 via-orange-500/10 to-transparent blur-[140px] animate-pulse" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-semibold uppercase tracking-widest mb-8">
            <Sparkles className="w-3.5 h-3.5" /> Next-Gen Digital Platform
          </div>

          <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto mb-8">
            Empower Your Digital Vision with{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600">
              AURA Innovation
            </span>
          </h1>

          <p className={`text-base md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Experience seamless performance, unrivaled security, and elegant design tailored to elevate your product experience to unprecedented heights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 hover:from-amber-300 hover:to-amber-500 text-slate-950 font-bold text-base shadow-[0_0_35px_rgba(245,158,11,0.4)] transition-all flex items-center justify-center gap-2 group"
            >
              Start Free Trial <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className={`w-full sm:w-auto px-8 py-4 rounded-full border font-semibold text-base transition-all flex items-center justify-center gap-2 ${isDark ? 'border-slate-800 hover:border-amber-500/40 bg-slate-900/40 text-slate-200' : 'border-slate-300 hover:border-slate-400 bg-white text-slate-800'}`}
            >
              Explore Features
            </a>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-amber-500/10">
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-amber-400">99.99%</div>
              <div className={`text-xs md:text-sm mt-1 uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Uptime Rate</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-amber-400">10x</div>
              <div className={`text-xs md:text-sm mt-1 uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Faster Processing</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-amber-400">50K+</div>
              <div className={`text-xs md:text-sm mt-1 uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Active Users</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-extrabold text-amber-400">4.9/5</div>
              <div className={`text-xs md:text-sm mt-1 uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>Customer Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className={`py-24 border-t ${isDark ? 'border-slate-900 bg-slate-950/50' : 'border-slate-200 bg-slate-100/50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400 mb-3">Built For Excellence</h2>
            <p className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Everything you need to build at scale
            </p>
            <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Designed with precision to supercharge productivity, streamline developer operations, and deliver world-class digital experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${isDark ? 'bg-slate-900/50 border-amber-500/10 hover:border-amber-500/40' : 'bg-white border-slate-200 hover:border-amber-400 hover:shadow-xl'}`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isDark ? 'bg-amber-500/10' : 'bg-amber-100'}`}>
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400 mb-3">Loved By Leaders</h2>
            <p className="text-3xl md:text-4xl font-bold tracking-tight">
              Trusted by top creators and tech innovators worldwide
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className={`p-8 rounded-2xl border flex flex-col justify-between ${isDark ? 'bg-slate-900/40 border-amber-500/10' : 'bg-white border-slate-200 shadow-sm'}`}
              >
                <div className="mb-6">
                  <div className="flex gap-1 text-amber-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className={`italic text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <img src={t.avatar} alt={t.author} className="w-10 h-10 rounded-full object-cover border border-amber-500/30" />
                  <div>
                    <h4 className="text-sm font-bold">{t.author}</h4>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className={`py-24 border-t ${isDark ? 'border-slate-900 bg-slate-950/60' : 'border-slate-200 bg-slate-100/60'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-400 mb-3">Flexible Pricing</h2>
            <p className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
              Simple, transparent plans for teams of all sizes
            </p>
            <div className="inline-flex p-1 rounded-full border border-amber-500/20 bg-slate-900/80">
              <button
                onClick={() => setActiveTab('monthly')}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${activeTab === 'monthly' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setActiveTab('annual')}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase transition-all ${activeTab === 'annual' ? 'bg-amber-500 text-slate-950 shadow-md' : 'text-slate-400'}`}
              >
                Annual (Save 20%)
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {/* Starter */}
            <div className={`p-8 rounded-2xl border flex flex-col justify-between ${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div>
                <h3 className="text-lg font-bold mb-2">Starter</h3>
                <p className={`text-xs mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Ideal for individuals and small side projects.</p>
                <div className="text-4xl font-extrabold mb-6">
                  {activeTab === 'monthly' ? '$29' : '$23'}<span className="text-sm font-normal text-slate-400">/mo</span>
                </div>
                <ul className="space-y-3 text-sm mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Up to 5 Projects</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Basic Analytics</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Community Support</li>
                </ul>
              </div>
              <button className={`w-full py-3 rounded-xl border text-sm font-semibold transition-all ${isDark ? 'border-slate-700 hover:border-amber-400 text-slate-200' : 'border-slate-300 hover:border-slate-400 text-slate-800'}`}>
                Get Started
              </button>
            </div>

            {/* Pro (Highlighted) */}
            <div className={`p-8 rounded-2xl border relative flex flex-col justify-between transform md:-translate-y-2 ${isDark ? 'bg-slate-900/90 border-amber-500/50 shadow-[0_0_30px_rgba(245,158,11,0.15)]' : 'bg-white border-amber-400 shadow-xl'}`}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-amber-500 text-slate-950 font-bold text-[10px] uppercase tracking-widest rounded-full">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">Professional</h3>
                <p className={`text-xs mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Perfect for growing tech teams and agencies.</p>
                <div className="text-4xl font-extrabold mb-6">
                  {activeTab === 'monthly' ? '$79' : '$63'}<span className="text-sm font-normal text-slate-400">/mo</span>
                </div>
                <ul className="space-y-3 text-sm mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Unlimited Projects</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Advanced AI Insights</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Priority 24/7 Support</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Custom Integration Tools</li>
                </ul>
              </div>
              <button className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-sm font-bold shadow-md transition-all">
                Start 14-Day Free Trial
              </button>
            </div>

            {/* Enterprise */}
            <div className={`p-8 rounded-2xl border flex flex-col justify-between ${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div>
                <h3 className="text-lg font-bold mb-2">Enterprise</h3>
                <p className={`text-xs mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Dedicated setup for enterprise organizations.</p>
                <div className="text-4xl font-extrabold mb-6">
                  Custom
                </div>
                <ul className="space-y-3 text-sm mb-8">
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Custom Infrastructure</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Dedicated Account Manager</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Custom SLA Guarantees</li>
                  <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-amber-400" /> Tailored Security Audits</li>
                </ul>
              </div>
              <button className={`w-full py-3 rounded-xl border text-sm font-semibold transition-all ${isDark ? 'border-slate-700 hover:border-amber-400 text-slate-200' : 'border-slate-300 hover:border-slate-400 text-slate-800'}`}>
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer Section */}
      <section id="get-started" className="py-20 relative text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6">
            Ready to elevate your digital experience?
          </h2>
          <p className={`text-base md:text-lg max-w-xl mx-auto mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Join thousands of modern organizations pushing the boundaries of what's possible with AURA.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-slate-950 font-bold text-base shadow-[0_0_35px_rgba(245,158,11,0.4)] hover:scale-105 transition-all"
          >
            Get Started Free <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-12 ${isDark ? 'border-slate-900 bg-slate-950 text-slate-400' : 'border-slate-200 bg-slate-100 text-slate-600'}`}>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 mb-12 text-sm">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]" />
              <span className="font-bold text-lg tracking-[0.2em] text-slate-100 uppercase bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-500">
                AURA
              </span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed mb-4">
              The next generation platform designed for modern product creation, seamless scale, and uncompromising quality.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wider">Product</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-amber-400 transition-colors">Features</a></li>
              <li><a href="#pricing" className="hover:text-amber-400 transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Changelog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wider">Resources</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-amber-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#about" className="hover:text-amber-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 border-t border-slate-900/50 pt-6 text-center text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>&copy; {new Date().getFullYear()} AURA Technologies Inc. All rights reserved.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-400 transition-colors">Twitter</a>
            <a href="#" className="hover:text-amber-400 transition-colors">GitHub</a>
            <a href="#" className="hover:text-amber-400 transition-colors">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App