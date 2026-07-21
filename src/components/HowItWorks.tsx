import React from 'react';
import { Database, BrainCircuit, Share2, Compass } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      idx: 'STEP 01',
      title: 'Connect your data',
      description: 'Link your help center, product database, FAQs, and ticket resolution history in a few secure clicks.',
      icon: <Database size={16} className="text-blue-400" />,
    },
    {
      idx: 'STEP 02',
      title: 'Train your bot',
      description: 'KLYRO ingests and maps your company policies, tone of voice, and guidelines for full human-in-the-loop validation.',
      icon: <BrainCircuit size={16} className="text-blue-400" />,
    },
    {
      idx: 'STEP 03',
      title: 'Deploy everywhere',
      description: 'Go live across web chats, WhatsApp, email channels, and ticketing stacks with a single light-weight snippet.',
      icon: <Share2 size={16} className="text-blue-400" />,
    },
    {
      idx: 'STEP 04',
      title: 'Monitor & scale',
      description: 'Optimize resolution criteria weekly using continuous conversational insights and satisfaction signals.',
      icon: <Compass size={16} className="text-blue-400" />,
    },
  ];

  return (
    <section id="how" className="py-20 px-6 border-t border-white/5 bg-zinc-950/20 scroll-mt-10">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Head */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold font-sora tracking-widest text-lime-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
            How It Works
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sora text-white tracking-tight leading-tight">
            Live in days, not quarters
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((s, i) => (
            <div key={s.idx} className="relative group space-y-4">
              {/* Horizontal / Vertical Line Connector indicator */}
              <div className="absolute -top-4 left-0 w-8 h-1 bg-lime-400 rounded-full" />
              
              <div className="flex items-center gap-2 pt-2">
                <span className="text-[11px] font-extrabold font-sora text-lime-400 tracking-wider">
                  {s.idx}
                </span>
                <span className="text-gray-600">•</span>
                <div className="p-1 rounded-md bg-zinc-900 border border-white/5 text-blue-400 group-hover:bg-blue-950/20 transition-all">
                  {s.icon}
                </div>
              </div>

              <h4 className="text-lg font-bold font-sora text-white tracking-tight">
                {s.title}
              </h4>
              
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
