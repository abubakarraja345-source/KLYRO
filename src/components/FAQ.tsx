import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FAQItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems: FAQItem[] = [
    {
      question: 'How long does it take to get set up?',
      answer: 'Most support teams are fully live within 3–5 business days. Our onboarding engineering team handles the data ingestion and training — you just review, test, and approve before it goes live.',
    },
    {
      question: 'What data do you train on?',
      answer: 'We train on your public help center articles, product catalogs, internal knowledge bases, and historical support tickets. You control exactly what data KLYRO has access to, and your models are fully isolated.',
    },
    {
      question: 'Which channels does KLYRO support?',
      answer: 'KLYRO works seamlessly across your website chat widget, WhatsApp Business, Email, and Instagram/Facebook DMs. All communications are centralizable in our unified help desk interface.',
    },
    {
      question: 'What happens when the bot cannot answer?',
      answer: 'KLYRO instantly escalates to your human support agents. It passes the complete conversation summary and context directly into your CRM or helpdesk, ensuring zero friction for the customer.',
    },
    {
      question: 'Is my customer data secure?',
      answer: 'Yes, absolutely. KLYRO operates on SOC 2-ready, fully encrypted infrastructure. Your business and customer conversations stay 100% private and are never used to train generalized model baselines.',
    },
    {
      question: 'Do I need a developer to set it up?',
      answer: 'No developer needed. Our team completes the entire onboarding pipeline, and inserting the live chat widget into your website takes just a single, simple line of code or script copy.',
    },
  ];

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 px-6 border-t border-white/5 bg-zinc-950/40 scroll-mt-10">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Head */}
        <div className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold font-sora tracking-widest text-lime-400 uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-lime-400" />
            FAQ
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold font-sora text-white tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 text-xs md:text-sm max-w-lg mx-auto">
            Everything you need to know about setting up and running your support on autopilot.
          </p>
        </div>

        {/* Accordion List */}
        <div className="border-t border-white/5 divide-y divide-white/5">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-4">
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between text-left py-2 font-bold font-sora text-sm md:text-base text-gray-200 hover:text-white transition-colors cursor-pointer group"
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                    isOpen 
                      ? 'bg-blue-600 border-blue-500 text-white rotate-90' 
                      : 'bg-zinc-900 border-white/5 text-gray-400 group-hover:text-white group-hover:border-white/10'
                  }`}>
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="text-gray-400 text-xs md:text-sm leading-relaxed pt-2 pb-4 pr-12">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
