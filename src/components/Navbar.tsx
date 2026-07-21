import React, { useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenDemo: () => void;
}

export default function Navbar({ onOpenDemo }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-black/85 backdrop-blur-md">
        <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-lime-500 flex items-center justify-center p-1.5 transition-transform group-hover:scale-105">
              <Sparkles size={16} className="text-white" />
            </span>
            <span className="font-extrabold font-sora text-xl tracking-wider text-white">
              KLYRO
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#product" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Product
            </a>
            <a href="#how" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              How It Works
            </a>
            <a href="#testimonials" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              Testimonials
            </a>
            <a href="#faq" className="text-sm font-medium text-gray-400 hover:text-white transition-colors">
              FAQ
            </a>
          </div>

          {/* Nav CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenDemo}
              className="px-5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-black text-xs font-bold uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(163,230,53,0.15)] hover:shadow-[0_4px_25px_rgba(163,230,53,0.3)] cursor-pointer"
            >
              Book a Demo
            </button>
          </div>

          {/* Burger Menu Toggle */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 text-gray-400 hover:text-white transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </header>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[69px] z-30 border-b border-white/10 bg-zinc-950 p-6 md:hidden flex flex-col gap-6"
          >
            <div className="flex flex-col gap-4">
              <a
                href="#product"
                onClick={closeMenu}
                className="text-base font-semibold text-gray-300 hover:text-white py-1.5 border-b border-white/5 transition-colors"
              >
                Product
              </a>
              <a
                href="#how"
                onClick={closeMenu}
                className="text-base font-semibold text-gray-300 hover:text-white py-1.5 border-b border-white/5 transition-colors"
              >
                How It Works
              </a>
              <a
                href="#testimonials"
                onClick={closeMenu}
                className="text-base font-semibold text-gray-300 hover:text-white py-1.5 border-b border-white/5 transition-colors"
              >
                Testimonials
              </a>
              <a
                href="#faq"
                onClick={closeMenu}
                className="text-base font-semibold text-gray-300 hover:text-white py-1.5 transition-colors"
              >
                FAQ
              </a>
            </div>

            <button
              onClick={() => {
                closeMenu();
                onOpenDemo();
              }}
              className="w-full py-3.5 rounded-xl bg-lime-400 text-black text-xs font-bold uppercase tracking-wider text-center transition-all shadow-md"
            >
              Book a Demo
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
