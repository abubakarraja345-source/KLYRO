import React from 'react';
import { MessageCircle, Calendar } from 'lucide-react';

interface CTAProps {
  onOpenDemo: () => void;
}

export default function CTA({ onOpenDemo }: CTAProps) {
  // Pre-configured sales message for the "Talk to Sales" WhatsApp button
  const salesWaUrl = 'https://wa.me/923315123911?text=' + encodeURIComponent(
    'Hello KLYRO Sales Team! I visited your website and would like to learn more about your AI chatbot integration capabilities, custom onboarding, and plans/pricing.'
  );

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-r from-blue-950 via-zinc-950 to-indigo-950 p-8 md:p-12 text-center relative overflow-hidden shadow-2xl">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-600/10 rounded-full filter blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[10px] font-bold font-sora tracking-widest text-lime-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
            Get Started
          </div>

          <h2 className="text-3xl md:text-4xl font-extrabold font-sora text-white tracking-tight leading-tight">
            Ready to put your support on autopilot?
          </h2>

          <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-md mx-auto">
            Book a 20-minute live call to see KLYRO trained on your company's own catalog, FAQs, and ticket history in real time.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <button
              onClick={onOpenDemo}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black text-xs font-bold uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(163,230,53,0.15)] cursor-pointer"
            >
              <Calendar size={14} />
              Book a Demo
            </button>
            <a
              href={salesWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-bold uppercase tracking-wider text-white transition-all"
            >
              <MessageCircle size={14} className="text-emerald-400" />
              Talk to Sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
