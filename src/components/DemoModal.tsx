import React, { useState } from 'react';
import { X, Mail, MessageSquare, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DemoFormData } from '../types';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialType?: 'email' | 'whatsapp';
}

export default function DemoModal({ isOpen, onClose, initialType = 'email' }: DemoModalProps) {
  const [bookingType, setBookingType] = useState<'email' | 'whatsapp'>(initialType);
  const [formData, setFormData] = useState<DemoFormData>({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    teamSize: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof DemoFormData, string>>>({});
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [generatedWaUrl, setGeneratedWaUrl] = useState<string>('');

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof DemoFormData, string>> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    // Email check
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.company.trim()) newErrors.company = 'Company name is required';
    if (!formData.teamSize) newErrors.teamSize = 'Please select a team size';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    if (errors[id as keyof DemoFormData]) {
      setErrors((prev) => ({ ...prev, [id]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (bookingType === 'whatsapp') {
      // Create beautifully formatted pre-message for WhatsApp
      const waNumber = '923315123911';
      const textMessage = `Hi KLYRO Team! I'd like to book a demo of KLYRO AI chatbots for my company.

*Demo Request Details*:
• *Name*: ${formData.firstName} ${formData.lastName}
• *Email*: ${formData.email}
• *Company*: ${formData.company}
• *Team Size*: ${formData.teamSize}
${formData.message ? `• *Message*: ${formData.message}` : ''}

Looking forward to seeing KLYRO in action!`;

      const encodedText = encodeURIComponent(textMessage);
      const url = `https://wa.me/${waNumber}?text=${encodedText}`;
      setGeneratedWaUrl(url);
      setIsSuccess(true);
      
      // Open WhatsApp automatically
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      // Email submission
      // Generate mailto link for direct launch of user mail client as a failsafe
      const recipient1 = 'haqqirayyan1@gmail.com';
      const recipient2 = 'maryumali58@yahoo.com';
      const subject = `KLYRO Demo Request — ${formData.company}`;
      const body = `Hi Rayyan and Maryum,

I would like to book a KLYRO AI chatbot demo.

My Details:
- Name: ${formData.firstName} ${formData.lastName}
- Work Email: ${formData.email}
- Company: ${formData.company}
- Team Size: ${formData.teamSize}
- Additional Message: ${formData.message || 'None'}

Please invite me to a calendar slot.

Best regards,
${formData.firstName}`;

      const mailtoLink = `mailto:${recipient1},${recipient2}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setIsSuccess(true);
      
      // Trigger mailto link after a slight delay
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 800);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop background overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/85 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', duration: 0.4 }}
          className="relative w-full max-w-lg max-h-[calc(100vh-32px)] rounded-2xl border border-white/10 bg-zinc-950 p-6 md:p-8 shadow-2xl overflow-y-auto scrollbar-thin scrollbar-thumb-zinc-800"
        >
          {/* Subtle Accent Glows */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-lime-500/10 rounded-full filter blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-600/10 rounded-full filter blur-2xl pointer-events-none" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>

          {!isSuccess ? (
            <>
              {/* Logo / Header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-lg bg-gradient-to-tr from-blue-600 to-lime-500 flex items-center justify-center p-1">
                  <Sparkles size={12} className="text-white" />
                </span>
                <span className="font-bold font-sora text-sm tracking-wider text-white">KLYRO</span>
              </div>

              <h3 className="text-2xl font-bold font-sora text-white tracking-tight">
                Book a Live Demo
              </h3>
              <p className="text-gray-400 text-xs mt-1 mb-6">
                See KLYRO trained on your company's own data in just 20 minutes.
              </p>

              {/* Booking Channel Selection */}
              <div className="grid grid-cols-2 gap-2 p-1 bg-zinc-900 border border-white/5 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setBookingType('email')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                    bookingType === 'email'
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Mail size={14} />
                  Book via Email
                </button>
                <button
                  type="button"
                  onClick={() => setBookingType('whatsapp')}
                  className={`flex items-center justify-center gap-2 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                    bookingType === 'whatsapp'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <MessageSquare size={14} />
                  Book via WhatsApp
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="firstName" className="block text-xs font-semibold text-gray-300 font-sora mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="e.g. Abubakar"
                      className={`w-full px-3.5 py-2.5 bg-zinc-900 border ${
                        errors.firstName ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                      } rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 transition-all`}
                    />
                    {errors.firstName && (
                      <span className="text-[10px] text-red-500 mt-1 block">{errors.firstName}</span>
                    )}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-xs font-semibold text-gray-300 font-sora mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="e.g. Raja"
                      className={`w-full px-3.5 py-2.5 bg-zinc-900 border ${
                        errors.lastName ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                      } rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 transition-all`}
                    />
                    {errors.lastName && (
                      <span className="text-[10px] text-red-500 mt-1 block">{errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-gray-300 font-sora mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@company.com"
                    className={`w-full px-3.5 py-2.5 bg-zinc-900 border ${
                      errors.email ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                    } rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 transition-all`}
                  />
                  {errors.email && (
                    <span className="text-[10px] text-red-500 mt-1 block">{errors.email}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="company" className="block text-xs font-semibold text-gray-300 font-sora mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    placeholder="e.g. Acme Corp"
                    className={`w-full px-3.5 py-2.5 bg-zinc-900 border ${
                      errors.company ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                    } rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 transition-all`}
                  />
                  {errors.company && (
                    <span className="text-[10px] text-red-500 mt-1 block">{errors.company}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="teamSize" className="block text-xs font-semibold text-gray-300 font-sora mb-1.5">
                    Support Team Size
                  </label>
                  <select
                    id="teamSize"
                    value={formData.teamSize}
                    onChange={handleInputChange}
                    className={`w-full px-3.5 py-2.5 bg-zinc-900 border ${
                      errors.teamSize ? 'border-red-500 bg-red-500/5' : 'border-white/10'
                    } rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 transition-all appearance-none`}
                  >
                    <option value="" className="text-gray-500">Select team size...</option>
                    <option value="1–5 people">1–5 support agents</option>
                    <option value="6–20 people">6–20 support agents</option>
                    <option value="21–100 people">21–100 support agents</option>
                    <option value="100+ people">100+ support agents</option>
                  </select>
                  {errors.teamSize && (
                    <span className="text-[10px] text-red-500 mt-1 block">{errors.teamSize}</span>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold text-gray-300 font-sora mb-1.5">
                    Additional Context / Message <span className="text-gray-500 font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your tools (Shopify, Zendesk) or main support pain points..."
                    className="w-full px-3.5 py-2.5 bg-zinc-900 border border-white/10 rounded-xl text-sm text-white focus:outline-none focus:border-blue-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className={`w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    bookingType === 'whatsapp'
                      ? 'bg-emerald-500 text-black hover:bg-emerald-400 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)]'
                      : 'bg-lime-400 text-black hover:bg-lime-300 hover:shadow-[0_0_20px_rgba(163,230,53,0.35)]'
                  }`}
                >
                  {bookingType === 'whatsapp' ? (
                    <>
                      Send WhatsApp Request & Book
                      <ArrowRight size={14} />
                    </>
                  ) : (
                    <>
                      Request Demo via Email
                      <ArrowRight size={14} />
                    </>
                  )}
                </button>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="w-16 h-16 bg-lime-500/10 rounded-full flex items-center justify-center mx-auto text-lime-400">
                <CheckCircle2 size={36} />
              </div>

              <h3 className="text-2xl font-bold font-sora text-white tracking-tight">
                Demo Request Triggered!
              </h3>

              {bookingType === 'whatsapp' ? (
                <div className="space-y-4 text-gray-300 text-sm max-w-sm mx-auto">
                  <p>
                    We have compiled your information and opened WhatsApp to initiate your live chatbot session with our engineering team.
                  </p>
                  <div className="p-4 bg-zinc-900 border border-white/5 rounded-xl text-left space-y-1.5">
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider font-bold">Generated Message preview</div>
                    <div className="text-xs text-gray-300 font-mono line-clamp-4">
                      Hi KLYRO Team! I'd like to book a demo of KLYRO AI chatbots for my company. Name: {formData.firstName} {formData.lastName}, Company: {formData.company}...
                    </div>
                  </div>
                  <div className="pt-2">
                    <a
                      href={generatedWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black px-5 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-colors"
                    >
                      Resend WhatsApp Message
                    </a>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-gray-300 text-sm max-w-sm mx-auto">
                  <p>
                    Your mail client was launched to send a direct demo application containing your configurations to <strong>haqqirayyan1@gmail.com</strong> and <strong>maryumali58@yahoo.com</strong>.
                  </p>
                  <p className="text-gray-400 text-xs">
                    If your mail client didn't launch, please send your team size ({formData.teamSize}) and company details directly via email, and our team will get back to you with a booking link in <b className="text-white">1–2 hours</b>!
                  </p>
                </div>
              )}

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => {
                    setIsSuccess(false);
                    onClose();
                  }}
                  className="px-5 py-2.5 rounded-lg border border-white/10 text-gray-400 hover:text-white hover:bg-white/5 text-xs font-semibold transition-all"
                >
                  Close Window
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
