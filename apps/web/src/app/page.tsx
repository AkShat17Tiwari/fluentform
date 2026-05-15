'use client';

import Link from 'next/link';
import { formatScore } from '@fluentform/utils';

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Ambient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[rgb(var(--gradient-start))] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[rgb(var(--gradient-end))] opacity-[0.04] blur-[120px]" />
      </div>

      {/* Nav */}
      <nav className="glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold tracking-tight">FluentForm</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="px-4 py-2 text-sm font-medium text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--text-primary))] transition-colors">
              Sign in
            </Link>
            <Link href="/register" className="btn-primary text-sm !px-5 !py-2.5">
              Get Started →
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-32 md:pt-32 md:pb-40 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <span className="text-xs font-semibold text-[rgb(var(--text-secondary))]">
              ⚡ POWERED BY EDGE AI & AZURE SPEECH
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight">
            Master Your<br />
            <span className="gradient-text">Pronunciation</span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-[rgb(var(--text-secondary))] max-w-2xl mx-auto leading-relaxed">
            AI-powered pronunciation coaching with real-time phoneme analysis.
            Get instant feedback, track your progress, and achieve native-level fluency — even offline.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register" className="btn-primary text-base px-8 py-4 glow">
              Start Free Practice →
            </Link>
            <Link href="#features" className="btn-secondary text-base px-8 py-4">
              🔊 See How It Works
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
            {[
              { value: '40+', label: 'Languages' },
              { value: '<50ms', label: 'Latency' },
              { value: formatScore(99.2), label: 'Accuracy' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-black gradient-text">{stat.value}</div>
                <div className="text-xs text-[rgb(var(--text-muted))] mt-1 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 pb-32">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black">
            Built for <span className="gradient-text">Serious Learners</span>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            { icon: '🎙️', title: 'Real-Time Feedback', desc: 'Instant phoneme-level pronunciation analysis as you speak.' },
            { icon: '🧠', title: 'Edge AI Inference', desc: 'On-device ML models via ONNX Runtime for ultra-low latency.' },
            { icon: '🌍', title: 'Multi-Language', desc: 'Practice in 40+ languages with native-quality speech models.' },
            { icon: '📴', title: 'Offline First', desc: 'Keep practicing without internet. Syncs when you reconnect.' },
            { icon: '📊', title: 'Deep Analytics', desc: 'Track accuracy, fluency, prosody, and completeness over time.' },
            { icon: '🔒', title: 'Enterprise Security', desc: 'JWT auth, rate limiting, and end-to-end encryption.' },
          ].map((f) => (
            <div key={f.title} className="card p-6">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-bold mb-2">{f.title}</h3>
              <p className="text-sm text-[rgb(var(--text-secondary))] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 pb-32">
        <div className="rounded-3xl gradient-bg p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black text-white">Ready to Sound Perfect?</h2>
            <p className="mt-4 text-white/70 text-lg max-w-lg mx-auto">
              Join thousands of learners achieving fluency with FluentForm.
            </p>
            <Link href="/register" className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-gray-900 font-bold text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Get Started Free →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[rgb(var(--border-color))]">
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between">
          <span className="text-sm font-semibold">⚡ FluentForm</span>
          <p className="text-xs text-[rgb(var(--text-muted))]">© 2026 FluentForm. Built with AI.</p>
        </div>
      </footer>
    </div>
  );
}
