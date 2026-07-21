import React from 'react';
import { Mail, MessageSquare, Phone, Sparkles } from 'lucide-react';

export default function Footer() {
  const supportWaUrl = 'https://wa.me/923315123911?text=' + encodeURIComponent(
    'Hi KLYRO support, I visited your website and would like to ask a quick question.'
  );

  return (
    <footer className="border-t border-white/5 bg-black py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Foot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand block (Span 5) */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-lime-500 flex items-center justify-center p-1.5">
                <Sparkles size={16} className="text-white" />
              </span>
              <span className="font-extrabold font-sora text-xl tracking-wider text-white">
                KLYRO
              </span>
            </a>
            
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed max-w-sm">
              AI-powered customer support chatbots for companies that want to automate repetitive tickets and accelerate customer satisfaction score.
            </p>

            {/* Direct Contacts list */}
            <div className="space-y-2 pt-2 text-xs md:text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400" />
                <a href="mailto:haqqirayyan1@gmail.com" className="hover:text-white transition-colors">
                  haqqirayyan1@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-blue-400" />
                <a href="mailto:maryumali58@yahoo.com" className="hover:text-white transition-colors">
                  maryumali58@yahoo.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-lime-400" />
                <a 
                  href={supportWaUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  +92 331 512 3911 
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded-full uppercase font-bold font-sora">
                    WhatsApp Live
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Links blocks */}
          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-bold font-sora text-xs text-white uppercase tracking-wider">
              Product
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#product" className="hover:text-white transition-colors">Features</a></li>
              <li><a href="#how" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Security Audit</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h5 className="font-bold font-sora text-xs text-white uppercase tracking-wider">
              Company
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About KLYRO</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Client Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="mailto:haqqirayyan1@gmail.com" className="hover:text-white transition-colors">Press Room</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h5 className="font-bold font-sora text-xs text-white uppercase tracking-wider">
              Resources & Sandbox
            </h5>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">API documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">System Status</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Service Terms & Privacy</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[11px] text-gray-500">
            &copy; {new Date().getFullYear()} KLYRO, Inc. All rights reserved.
          </p>
          <div className="text-[10px] font-extrabold font-sora tracking-[0.2em] text-lime-400 uppercase">
            AUTOMATE &middot; ASSIST &middot; ACCELERATE
          </div>
        </div>
      </div>
    </footer>
  );
}
