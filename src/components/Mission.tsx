import React from 'react';
import { Bot, Users, TrendingUp } from 'lucide-react';

export default function Mission() {
  return (
    <section className="bg-gradient-to-r from-blue-950 via-zinc-950 to-indigo-950 text-white py-16 px-6 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="max-w-7xl mx-auto text-center space-y-12">
        {/* Section Head */}
        <div className="space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold font-sora tracking-widest text-lime-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
            Our Mission
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sora text-white tracking-tight leading-tight">
            Three words. One system for modern support.
          </h2>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 relative">
          {/* Connecting line between cards for desktop */}
          <div className="hidden md:block absolute top-[50px] left-[15%] right-[15%] h-px bg-gradient-to-r from-white/5 via-white/20 to-white/5 -z-10" />

          {/* Automate Card */}
          <div className="flex flex-col items-center text-center space-y-4 p-6 bg-zinc-900/40 border border-white/5 rounded-2xl backdrop-blur-sm hover:border-lime-500/20 transition-colors">
            <div className="w-14 h-14 rounded-full bg-blue-900/30 border-2 border-lime-400/80 flex items-center justify-center font-bold font-sora text-lime-400 text-lg relative z-10">
              01
            </div>
            <div className="flex items-center gap-2 text-white font-bold font-sora text-xl">
              <Bot size={18} className="text-lime-400" />
              Automate
            </div>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-xs">
              Deflect repetitive tickets instantly with an AI bot trained on your custom products, policies, and past history.
            </p>
          </div>

          {/* Assist Card */}
          <div className="flex flex-col items-center text-center space-y-4 p-6 bg-zinc-900/40 border border-white/5 rounded-2xl backdrop-blur-sm hover:border-lime-500/20 transition-colors">
            <div className="w-14 h-14 rounded-full bg-blue-900/30 border-2 border-lime-400/80 flex items-center justify-center font-bold font-sora text-lime-400 text-lg relative z-10">
              02
            </div>
            <div className="flex items-center gap-2 text-white font-bold font-sora text-xl">
              <Users size={18} className="text-lime-400" />
              Assist
            </div>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-xs">
              Provide flawless human handoff for edge cases or VIP queries with full structured chat history automatically synced.
            </p>
          </div>

          {/* Accelerate Card */}
          <div className="flex flex-col items-center text-center space-y-4 p-6 bg-zinc-900/40 border border-white/5 rounded-2xl backdrop-blur-sm hover:border-lime-500/20 transition-colors">
            <div className="w-14 h-14 rounded-full bg-blue-900/30 border-2 border-lime-400/80 flex items-center justify-center font-bold font-sora text-lime-400 text-lg relative z-10">
              03
            </div>
            <div className="flex items-center gap-2 text-white font-bold font-sora text-xl">
              <TrendingUp size={18} className="text-lime-400" />
              Accelerate
            </div>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-xs">
              Turn every support interaction into customer lifetime value, faster first response times, and optimized workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
