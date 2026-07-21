import React from 'react';
import { Share2 } from 'lucide-react';

export default function Integrations() {
  const integrationList = [
    { name: 'Shopify', color: 'hover:text-green-400' },
    { name: 'Zendesk', color: 'hover:text-amber-500' },
    { name: 'Slack', color: 'hover:text-pink-400' },
    { name: 'HubSpot', color: 'hover:text-orange-500' },
    { name: 'Intercom', color: 'hover:text-blue-400' },
    { name: 'WhatsApp', color: 'hover:text-emerald-400' },
    { name: 'Salesforce', color: 'hover:text-sky-500' },
  ];

  return (
    <section className="border-y border-white/5 bg-zinc-950/50 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
        {/* Left Column: Label */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/10 flex items-center justify-center text-gray-400">
            <Share2 size={14} />
          </div>
          <span className="text-xs font-bold font-sora tracking-wider text-gray-400 uppercase">
            Works with the tools your team already uses
          </span>
        </div>

        {/* Right Column: Interactive Chips */}
        <div className="flex flex-wrap gap-2.5 md:justify-end">
          {integrationList.map((item) => (
            <span
              key={item.name}
              className={`px-4 py-2 text-xs font-bold font-sora tracking-wide text-gray-500 border border-white/5 bg-zinc-900/60 rounded-xl transition-all hover:bg-zinc-900 hover:border-white/10 ${item.color} cursor-default select-none`}
            >
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
