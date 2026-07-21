import React from 'react';
import { Zap, Users, Globe, Database, BarChart3, ShieldCheck } from 'lucide-react';

export default function Features() {
  const feats = [
    {
      title: 'Instant Resolutions',
      description: 'Answers pulled straight from your docs, FAQs, and real-time order data — resolved in seconds, not hours in a support queue.',
      icon: <Zap size={20} className="text-lime-400" />,
    },
    {
      title: 'Human Handoff',
      description: 'Escalates automatically with full structured conversation history, so your support team never asks the customer to repeat details.',
      icon: <Users size={20} className="text-lime-400" />,
    },
    {
      title: 'Omnichannel Brain',
      description: 'One single brain, synced everywhere — website widget, WhatsApp Business, Email, and Instagram DMs in a single unified dashboard.',
      icon: <Globe size={20} className="text-lime-400" />,
    },
    {
      title: 'Trained On Your Data',
      description: 'Simply point KLYRO at your help articles, catalog URLs, and historical support tickets. It learns your voice, policies, and edge cases.',
      icon: <Database size={20} className="text-lime-400" />,
    },
    {
      title: 'Real-Time Analytics',
      description: 'Instantly monitor deflection rates, customer satisfaction (CSAT), average resolution times, and handoff triggers in real-time.',
      icon: <BarChart3 size={20} className="text-lime-400" />,
    },
    {
      title: 'Enterprise-Grade Security',
      description: 'SOC 2-ready platform with end-to-end encryption. Your client data is isolated, never leaked, and kept strictly private.',
      icon: <ShieldCheck size={20} className="text-lime-400" />,
    },
  ];

  return (
    <section id="product" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-10">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold font-sora tracking-widest text-blue-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Product Suite
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sora text-white tracking-tight leading-tight">
            Everything your support desk wishes it had
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            KLYRO isn’t a simple rule-based decision tree. It's a highly trained AI assistant that deeply understands your company policies, resolve queries, and loops in humans gracefully when necessary.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {feats.map((f, i) => (
            <div
              key={f.title}
              className="group p-8 rounded-2xl border border-white/5 bg-zinc-900/40 hover:border-blue-500/35 hover:bg-zinc-900/60 transition-all duration-300 relative overflow-hidden"
            >
              {/* Card Accent Lines */}
              <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/0 group-hover:via-blue-500/50 transition-all duration-500" />
              
              {/* Icon Container */}
              <div className="w-11 h-11 rounded-xl bg-zinc-800 border border-white/5 flex items-center justify-center mb-5 group-hover:bg-blue-950/40 group-hover:border-blue-500/20 transition-all">
                {f.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-bold font-sora text-white mb-2 tracking-tight group-hover:text-blue-400 transition-colors">
                {f.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
