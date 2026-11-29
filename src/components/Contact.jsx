import React, { useState, useEffect } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  Copy,
  Check,
  SendHorizontal,
  CheckCircle2,
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  Github,
  Linkedin
} from 'lucide-react';

export default function Contact({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('IDLE');
  const [submitError, setSubmitError] = useState('');
  const [formData, setFormData] = useState({ user_name: '', user_email: '', user_message: '' });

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
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.user_name,
          email: formData.user_email,
          message: formData.user_message
        })
      });

      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.error || 'Could not deliver via /api/contact right now.');
      }

      setIsSubmitting(false);
      setSubmitStatus('SUCCESS');
      setFormData({ user_name: '', user_email: '', user_message: '' });
    } catch (error) {
      setIsSubmitting(false);
      setSubmitStatus('ERROR');
      setSubmitError(error.message || 'Failed to send message. You can also send directly via email.');
    }
  };

  return (
    <section id="contact" className="pt-20 pb-8 studio-dark-bg text-white relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-12 sm:space-y-16 relative z-10">

        {/* CTA BANNER */}
        <div className="rounded-2xl bg-[#0C0C0F] border border-white/15 p-8 sm:p-14 text-center space-y-6 relative overflow-hidden">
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
          <div className="lg:col-span-5 bg-[#09090B] border border-white/15 rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden">
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full smoky-orb-crimson opacity-40 pointer-events-none" />

            <div className="relative z-10 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#F6F5F0] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#CE0304] animate-ping" />
                  AVAILABLE FOR ROLES &amp; COLLABORATION
                </span>
              </div>

              <h3 className="font-condensed text-5xl sm:text-6xl text-[#F6F5F0]">Contact me</h3>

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

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PORTFOLIO_DATA.personal.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-architectural-dark justify-between text-xs py-2.5"
                >
                  <span className="flex items-center gap-1.5">
                    <Github className="w-3.5 h-3.5" />
                    Krishna Ghodake
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PORTFOLIO_DATA.personal.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-architectural-dark justify-between text-xs py-2.5"
                >
                  <span className="flex items-center gap-1.5">
                    <Linkedin className="w-3.5 h-3.5 text-[#CE0304]" />
                    Krishna Ghodake
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: High-Contrast Dark Name, Email, Message Card */}
          <div className="lg:col-span-7 bg-[#111319] border border-white/20 rounded-2xl p-6 sm:p-8 flex flex-col justify-center shadow-[0_24px_60px_rgba(0,0,0,0.65)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent opacity-80" />
            {submitStatus === 'SUCCESS' ? (
              <div className="p-8 text-center space-y-4">
                <CheckCircle2 className="w-11 h-11 text-[#CE0304] mx-auto" />
                <h4 className="font-condensed text-3xl text-white">MESSAGE SENT DIRECTLY TO KRISHNA</h4>
                <p className="text-sm text-slate-300">
                  Delivered to {PORTFOLIO_DATA.personal.email}. I&apos;ll reply as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitStatus('IDLE')}
                  className="btn-architectural-dark text-xs mx-auto"
                >
                  SEND ANOTHER MESSAGE
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5 relative z-10">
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

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-crimson rounded-full px-7 py-3 disabled:opacity-60"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <SendHorizontal className="w-4 h-4" />
                  </button>

                  <span className="font-mono-code text-xs text-slate-400">
                    Connects directly to {PORTFOLIO_DATA.personal.email}
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* ARCHITECTURAL FOOTER WITH FULLY VISIBLE (UNCUT) WORDMARK */}
        <footer className="rounded-3xl bg-[#09090B] border border-white/15 pt-10 pb-8 px-6 sm:px-10 text-left space-y-10 relative overflow-hidden">
          <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-56 rounded-full smoky-orb-crimson opacity-35 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-3">
              <div className="font-mono-code text-xs text-[#CE0304] uppercase font-bold">FULL-STACK &amp; AI ENGINEER</div>
              <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
                Engineering reliable web, mobile, WebSocket, and AI applications with clean relational schemas and verified production code.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 font-mono-code text-xs">
              <div className="text-slate-400 uppercase text-[10px]">Navigation</div>
              <div className="flex flex-col items-start space-y-1.5 text-slate-200">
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
            </div>

            <div className="md:col-span-4 flex flex-col items-start md:items-end justify-between gap-4 font-mono-code text-xs">
              <div className="flex flex-wrap gap-2">
                <a href={PORTFOLIO_DATA.personal.socials.github} target="_blank" rel="noreferrer" className="btn-architectural-dark py-2 px-3 text-xs">
                  Krishna Ghodake ↗
                </a>
                <a href={PORTFOLIO_DATA.personal.socials.linkedin} target="_blank" rel="noreferrer" className="btn-architectural-dark py-2 px-3 text-xs">
                  Krishna Ghodake ↗
                </a>
                <button onClick={scrollToTop} className="btn-crimson py-2 px-3 text-xs">
                  <span>Top</span>
                  <ArrowUp className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-slate-400 text-[11px]">© 2026 Krishna Deepak Ghodake</span>
            </div>
          </div>

          {/* Complete Uncropped Bottom Wordmark */}
          <div className="relative z-10 pt-4 pb-2 border-t border-white/10 select-none text-center">
            <div className="font-condensed text-[clamp(2.4rem,8.4vw,8.2rem)] leading-none tracking-tight text-white/95 whitespace-nowrap">
              KRISHNA GHODAKE
            </div>
          </div>
        </footer>

      </div>
    </section>
  );
}
