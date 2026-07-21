import React from 'react';
import { Star } from 'lucide-react';
import { TestimonialItem } from '../types';

export default function Testimonials() {
  const testimonials: TestimonialItem[] = [
    {
      name: 'Sarah Mitchell',
      role: 'Head of Customer Support, Brightwave Outdoors — Austin, TX',
      quote: 'We went from a 6-hour average response time to under a minute. KLYRO handles about 70% of our ticket volume before an agent ever has to see them.',
      initials: 'SM',
      color: 'bg-blue-600',
    },
    {
      name: 'Daniel Cho',
      role: 'VP of Operations, Fernway Home Goods — Seattle, WA',
      quote: 'The seamless handoff to our human agents is what sold us. No more customers repeating themselves — KLYRO passes the full structured chat history context every time.',
      initials: 'DC',
      color: 'bg-indigo-600',
    },
    {
      name: 'Maria Gonzalez',
      role: 'Customer Experience Lead, Lumen Fitness — Denver, CO',
      quote: 'Setup took us only four days. Our CSAT metrics jumped from 82% to 96% in the very first month, and our tier-1 agents finally aren’t drowning in repetitive password resets.',
      initials: 'MG',
      color: 'bg-emerald-600',
    },
    {
      name: 'James Whitfield',
      role: 'Founder, Northline Apparel Co. — Charlotte, NC',
      quote: 'As a lean support team, KLYRO basically gave us a fully trained 24/7 client desk overnight. It feels like it actually knows our catalog, not just copy-pasting FAQ pages.',
      initials: 'JW',
      color: 'bg-zinc-700',
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-6 max-w-7xl mx-auto scroll-mt-10">
      <div className="space-y-12">
        {/* Head */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-bold font-sora tracking-widest text-blue-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Social Proof
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sora text-white tracking-tight leading-tight">
            Support teams across the US run on KLYRO
          </h2>
          <p className="text-gray-400 text-sm md:text-base leading-relaxed">
            See how teams are saving hundreds of hours and resolving issues instantly using KLYRO custom AI customer desks.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="p-8 rounded-2xl border border-white/5 bg-zinc-900/30 flex flex-col justify-between space-y-6 hover:border-white/10 transition-colors"
            >
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-0.5 text-lime-400">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" />
                  ))}
                </div>
                {/* Quote */}
                <p className="text-gray-200 text-sm md:text-base leading-relaxed font-medium italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Person Details */}
              <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white uppercase shrink-0 ${t.color}`}>
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-bold font-sora text-white">{t.name}</div>
                  <div className="text-[11px] text-gray-400 mt-0.5">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
