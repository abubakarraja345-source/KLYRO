import React from 'react';

export default function Stats() {
  const statsList = [
    {
      num: '70%',
      lbl: 'Tickets Automated',
      color: 'text-blue-400',
    },
    {
      num: '24/7',
      lbl: 'Always-On Support',
      color: 'text-lime-400',
    },
    {
      num: '3.4x',
      lbl: 'Faster Resolution',
      color: 'text-blue-400',
    },
    {
      num: '40+',
      lbl: 'US Support Desk Partners',
      color: 'text-lime-400',
    },
  ];

  return (
    <section className="bg-black/40 border-y border-white/5 py-14 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 text-center">
          {statsList.map((st) => (
            <div key={st.lbl} className="space-y-2">
              <div className={`text-3xl md:text-5xl font-extrabold font-sora ${st.color} tracking-tight`}>
                {st.num}
              </div>
              <div className="text-[10px] md:text-xs font-bold font-sora tracking-wider text-gray-500 uppercase">
                {st.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
