import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  Copy,
  Check,
  SendHorizontal,
  ArrowUp,
  Mail,
  MapPin
} from 'lucide-react';

export default function Contact({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('IDLE');
  const [submitError, setSubmitError] = useState('');
  const [lastReceipt, setLastReceipt] = useState(null);
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    user_message: '',
    website: '',
  });

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!formData.user_name || !formData.user_email || !formData.user_message) return;

    setSubmitError('');
    setSubmitStatus('IDLE');
    setIsSubmitting(true);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000);

      const trimmedName = formData.user_name.trim();
      const trimmedEmail = formData.user_email.trim();
      const trimmedMsg = formData.user_message.trim();

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMsg,
          website: formData.website,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success) {
        throw new Error(
          result.error || 'Could not send message right now. Please try again.'
        );
      }

      setIsSubmitting(false);
      setLastReceipt({
        name: trimmedName,
        email: trimmedEmail,
        sentAt: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }),
      });
      setSubmitStatus('SUCCESS');
      setFormData({ user_name: '', user_email: '', user_message: '', website: '' });
    } catch (error) {
      setIsSubmitting(false);
      setSubmitStatus('ERROR');
      const isTimeout = error.name === 'AbortError';
      setSubmitError(
        isTimeout
          ? 'Request timed out. Please try again or send directly via your email app.'
          : error.message || 'Failed to send message. You can send directly via email.'
      );
    }
  };

  return (
    <section id="contact" className="pt-12 sm:pt-20 pb-6 sm:pb-8 studio-dark-bg text-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-10 sm:space-y-16 relative z-10">

        {/* CTA BANNER */}
        <div className="rounded-2xl bg-[#0C0C0F] border border-white/15 p-6 sm:p-14 text-center space-y-5 sm:space-y-6 relative overflow-hidden">
          <div className="absolute -top-20 left-1/4 w-72 h-72 rounded-full smoky-orb-crimson opacity-50 pointer-events-none" />
          <div className="absolute -bottom-24 right-1/4 w-72 h-72 rounded-full smoky-orb-cyan opacity-35 pointer-events-none" />

          <div className="relative z-10 index-tick text-slate-300 justify-center">006 // COLLABORATE</div>
          <h2 className="relative z-10 font-condensed text-3xl sm:text-6xl md:text-7xl leading-[0.95] max-w-3xl mx-auto">
            START YOUR NEXT ENGINEERING BUILD{' '}
            <span className="text-[#CE0304]">WITH ME</span>
          </h2>
          <div className="relative z-10 pt-2 flex items-center justify-center">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F6F5F0] text-[#060405] hover:bg-[#CE0304] hover:text-white font-mono-code text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
            >
              <span className="w-2.5 h-2.5 bg-[#CE0304] rounded-xs" />
              <span>GET IN TOUCH</span>
            </a>
          </div>
        </div>

        {/* CONTACT SECTION */}
        <div id="contact-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch text-left">

          {/* Left Column: Sleek Contact & Availability Card */}
          <div className="lg:col-span-5 bg-[#09090B] border border-white/15 rounded-2xl p-5 sm:p-8 flex flex-col justify-between space-y-5 sm:space-y-6 relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full smoky-orb-crimson opacity-40 pointer-events-none" />

            <div className="relative z-10 space-y-3 sm:space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-wider text-[#F6F5F0] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#CE0304] animate-ping flex-shrink-0" />
                  AVAILABLE FOR ROLES &amp; COLLABORATION
                </span>
              </div>

              <h3 className="font-condensed text-4xl sm:text-6xl text-[#F6F5F0]">Contact me</h3>

              <p className="text-sm text-slate-300 leading-relaxed">
                Looking for a Full-Stack Developer or AI systems collaborator? Send a direct message using the form and it arrives straight in my inbox.
              </p>
            </div>

            <div className="relative z-10 space-y-4 pt-2 border-t border-white/10">
              <div className="flex items-center gap-3 text-xs font-mono-code text-slate-300 pt-2">
                <MapPin className="w-4 h-4 text-[#CE0304] flex-shrink-0" />
                <span>Nashik, Maharashtra, India • {currentTime || 'IST'}</span>
              </div>

              <div className="p-3.5 rounded-xl bg-black border border-white/15 flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PORTFOLIO_DATA.personal.email}`}
                  className="flex items-center gap-2.5 min-w-0 text-white hover:text-[#CE0304] transition-colors text-decoration-none"
                >
                  <Mail className="w-4 h-4 text-[#CE0304] flex-shrink-0" />
                  <span className="font-mono-code text-xs truncate">{PORTFOLIO_DATA.personal.email}</span>
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded bg-white/10 hover:bg-[#CE0304] text-white font-mono-code text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-colors flex-shrink-0"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: High-Contrast Dark Name, Email, Message Card */}
          <div className="lg:col-span-7 bg-[#111319] border border-white/20 rounded-2xl p-5 sm:p-8 flex flex-col justify-center shadow-[0_24px_60px_rgba(0,0,0,0.65)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent opacity-80" />
            <AnimatePresence mode="wait">
              {submitStatus === 'SUCCESS' ? (
                <motion.div
                  key="dispatch-success"
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="py-4 sm:py-6 text-center relative z-10 space-y-5"
                >
                  {/* Soft Crimson + Beach White Aura Inside Box */}
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full bg-[#CE0304]/20 blur-3xl pointer-events-none" />

                  {/* GPay / PhonePe Style Concentric Ripples + Animated Checkmark Tick */}
                  <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                    <motion.span
                      initial={{ scale: 0.55, opacity: 0.75 }}
                      animate={{ scale: 1.75, opacity: 0 }}
                      transition={{ duration: 1.35, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#CE0304]/75 pointer-events-none"
                    />
                    <motion.span
                      initial={{ scale: 0.55, opacity: 0.6 }}
                      animate={{ scale: 1.55, opacity: 0 }}
                      transition={{ duration: 1.35, delay: 0.45, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#F6F5F0]/55 pointer-events-none"
                    />

                    {/* Radial Spark Dots */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                      const rad = (deg * Math.PI) / 180;
                      return (
                        <motion.span
                          key={deg}
                          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                          animate={{
                            x: Math.cos(rad) * 54,
                            y: Math.sin(rad) * 54,
                            scale: [0, 1.25, 0],
                            opacity: [0, 1, 0],
                          }}
                          transition={{ duration: 0.75, delay: 0.24, ease: 'easeOut' }}
                          className={`absolute w-1.5 h-1.5 rounded-full pointer-events-none ${
                            idx % 2 === 0 ? 'bg-[#CE0304]' : 'bg-[#F6F5F0]'
                          }`}
                        />
                      );
                    })}

                    {/* Bouncy Crimson Circle + Beach White SVG Ring & Tick Draw */}
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: [0, 1.14, 1] }}
                      transition={{ duration: 0.45, times: [0, 0.7, 1], ease: [0.16, 1, 0.3, 1] }}
                      className="relative w-20 h-20 rounded-full bg-[#CE0304] border-2 border-[#F6F5F0]/40 flex items-center justify-center shadow-[0_0_40px_rgba(206,3,4,0.6)]"
                    >
                      <svg viewBox="0 0 64 64" className="w-16 h-16">
                        <motion.circle
                          cx="32"
                          cy="32"
                          r="27"
                          fill="none"
                          stroke="rgba(246,245,240,0.45)"
                          strokeWidth="2.5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.45, ease: 'easeOut' }}
                        />
                        <motion.path
                          d="M19 33.5 L28 42.5 L45 23.5"
                          fill="none"
                          stroke="#F6F5F0"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.38, delay: 0.22, ease: 'easeOut' }}
                        />
                      </svg>
                    </motion.div>
                  </div>

                  {/* Delivery Headline & Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.28, duration: 0.32 }}
                    className="space-y-1.5 relative z-10"
                  >
                    <div className="font-mono-code text-[10px] font-bold tracking-[0.22em] uppercase text-[#CE0304]">
                      DISPATCH CONFIRMED
                    </div>
                    <h4 className="font-condensed text-3xl sm:text-4xl text-[#F6F5F0] tracking-wide">
                      MESSAGE SENT
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md mx-auto">
                      Your message was delivered directly to {PORTFOLIO_DATA.personal.email}.
                    </p>
                  </motion.div>

                  {/* Transaction-Style Receipt Inside the Box */}
                  {lastReceipt && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.38, duration: 0.28 }}
                      className="max-w-md mx-auto rounded-xl bg-[#060405] border border-white/15 p-3.5 sm:p-4 font-mono-code text-[11px] text-left space-y-2 relative z-10"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">FROM</span>
                        <span className="text-[#F6F5F0] font-semibold truncate">{lastReceipt.name}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-slate-400">REPLY TO</span>
                        <span className="text-[#CE0304] font-semibold truncate">{lastReceipt.email}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2">
                        <span className="text-slate-400">SENT AT</span>
                        <span className="text-[#F6F5F0]">{lastReceipt.sentAt}</span>
                      </div>
                    </motion.div>
                  )}

                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.44, duration: 0.25 }}
                    className="pt-1 relative z-10"
                  >
                    <button
                      type="button"
                      onClick={() => setSubmitStatus('IDLE')}
                      className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#F6F5F0] hover:bg-[#CE0304] text-[#060405] hover:text-white font-mono-code text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shadow-lg"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form-fields"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={handleFormSubmit}
                  className="space-y-4 sm:space-y-5 relative z-10"
                >
                  {/* Honeypot field for automated spam bot filtering */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-9999px',
                      width: '1px',
                      height: '1px',
                      overflow: 'hidden',
                      opacity: 0,
                      pointerEvents: 'none',
                    }}
                  >
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="font-mono-code text-xs font-bold uppercase tracking-wider text-white block mb-2">
                        NAME <span className="text-[#CE0304]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.user_name}
                        onChange={(e) => setFormData({ ...formData, user_name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full px-4 py-3 rounded-lg bg-[#030305] border border-white/25 hover:border-white/40 focus:border-[#CE0304] focus:ring-2 focus:ring-[#CE0304]/30 text-sm text-white placeholder:text-slate-400 outline-none transition-all shadow-inner"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="font-mono-code text-xs font-bold uppercase tracking-wider text-white block mb-2">
                        EMAIL <span className="text-[#CE0304]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.user_email}
                        onChange={(e) => setFormData({ ...formData, user_email: e.target.value })}
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-lg bg-[#030305] border border-white/25 hover:border-white/40 focus:border-[#CE0304] focus:ring-2 focus:ring-[#CE0304]/30 text-sm text-white placeholder:text-slate-400 outline-none transition-all shadow-inner"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="font-mono-code text-xs font-bold uppercase tracking-wider text-white block mb-2">
                      YOUR MESSAGE <span className="text-[#CE0304]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.user_message}
                      onChange={(e) => setFormData({ ...formData, user_message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-3 rounded-lg bg-[#030305] border border-white/25 hover:border-white/40 focus:border-[#CE0304] focus:ring-2 focus:ring-[#CE0304]/30 text-sm text-white placeholder:text-slate-400 outline-none resize-none transition-all shadow-inner"
                    />
                  </div>

                  {submitStatus === 'ERROR' && submitError && (
                    <div className="p-3 rounded bg-rose-500/10 border border-rose-500/35 font-mono-code text-xs text-rose-300 flex flex-wrap items-center justify-between gap-2">
                      <span>{submitError}</span>
                      <a
                        href={`mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(`Message from ${formData.user_name || 'Portfolio Visitor'}`)}&body=${encodeURIComponent(formData.user_message)}`}
                        className="text-[#F6F5F0] underline font-bold hover:text-[#CE0304]"
                      >
                        Open in Email App ↗
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-start gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-crimson w-full sm:w-auto justify-center rounded-full px-7 py-3 disabled:opacity-60"
                    >
                      <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                      <SendHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ARCHITECTURAL FOOTER WITH FULLY VISIBLE (UNCUT) WORDMARK */}
        <footer className="rounded-3xl bg-[#09090B] border border-white/15 p-5 sm:pt-10 sm:pb-8 sm:px-10 text-left space-y-6 sm:space-y-10 relative overflow-hidden">
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-56 rounded-full smoky-orb-crimson opacity-35 pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-6 font-mono-code text-xs">
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 text-slate-200">
              {[
                { id: 'home', label: 'Home' },
                { id: 'dossier', label: 'Dossier' },
                { id: 'projects', label: 'Projects' },
                { id: 'stack', label: 'Stack' },
                { id: 'research', label: 'Research' },
                { id: 'certs', label: 'Certifications' }
              ].map((navItem) => (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => onNavigate?.(navItem.id)}
                  className="hover:text-[#CE0304] transition-colors cursor-pointer bg-transparent border-none text-left p-0"
                >
                  {navItem.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 sm:gap-4">
              <span className="text-slate-400 text-[11px]">© 2026 Krishna Deepak Ghodake</span>
              <button onClick={scrollToTop} className="btn-crimson py-2 px-3 text-xs">
                <span>Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Complete Uncropped Bottom Wordmark */}
          <div className="relative z-10 pt-4 pb-1 sm:pb-2 border-t border-white/10 select-none text-center overflow-hidden">
            <div className="font-condensed text-[clamp(1.65rem,8.2vw,8.2rem)] leading-none tracking-tight text-white/95 whitespace-nowrap">
              KRISHNA GHODAKE
            </div>
          </div>
        </footer>

      </div>
    </section>
  );
}
