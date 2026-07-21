import React from 'react';
import { ArrowUpRight, Star } from 'lucide-react';
import InteractiveConsole from './InteractiveConsole';

interface HeroProps {
  onOpenDemo: () => void;
}

export default function Hero({ onOpenDemo }: HeroProps) {
  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-20 md:pt-24 md:pb-28 max-w-7xl mx-auto">
      {/* Background Radial Accents */}
      <div className="absolute top-12 right-0 -z-10 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-12 -z-10 w-[450px] h-[450px] bg-lime-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Copywriting */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/15 bg-blue-500/5 text-xs font-bold font-sora tracking-wider text-blue-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse" />
            AI Customer Support, Built To Ship
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold font-sora text-white leading-[1.08] tracking-tight">
            Automate.<br />
            Assist.<br />
            <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-lime-300 bg-clip-text text-transparent">
              Accelerate.
            </span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
            KLYRO builds custom AI chatbots that resolve support tickets instantly, hand off to your team when it matters, and turn every conversation into a growth signal.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={onOpenDemo}
              className="px-6 py-4 rounded-xl bg-lime-400 hover:bg-lime-300 text-black text-xs font-bold uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(163,230,53,0.15)] hover:shadow-[0_4px_25px_rgba(163,230,53,0.3)] cursor-pointer"
            >
              Book a Demo
            </button>
            <a
              href="#how"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-white transition-all"
            >
              See How It Works
              <ArrowUpRight size={14} className="text-gray-400" />
            </a>
          </div>

          {/* Social Proof */}
          <div className="flex items-center gap-4 pt-6 border-t border-white/5 max-w-lg">
            <div className="flex -space-x-2.5">
              <span className="w-9 h-9 rounded-full bg-blue-900 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">SM</span>
              <span className="w-9 h-9 rounded-full bg-indigo-950 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">DC</span>
              <span className="w-9 h-9 rounded-full bg-emerald-950 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">MG</span>
              <span className="w-9 h-9 rounded-full bg-zinc-800 border-2 border-black flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">JW</span>
            </div>
            <div>
              <div className="flex items-center gap-0.5 text-lime-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Trusted by <span className="font-semibold text-white">40+ support teams</span> across the US
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Console Preview with Floating Badges */}
        <div className="lg:col-span-5 relative w-full">
          {/* Floating Metrics Badge 1 */}
          <div className="absolute -top-6 -left-4 z-10 bg-zinc-900/90 border border-white/10 p-4 rounded-xl shadow-xl flex flex-col gap-1 backdrop-blur-sm">
            <span className="text-2xl font-extrabold font-sora text-blue-400 leading-none">98%</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">CSAT Score</span>
          </div>

          {/* Floating Metrics Badge 2 */}
          <div className="absolute -bottom-6 -right-4 z-10 bg-zinc-900/90 border border-white/10 p-4 rounded-xl shadow-xl flex flex-col gap-1 backdrop-blur-sm">
            <span className="text-2xl font-extrabold font-sora text-lime-400 leading-none">12s</span>
            <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Avg. Resolution</span>
          </div>

          <InteractiveConsole />
        </div>
      </div>
    </section>
  );
}
