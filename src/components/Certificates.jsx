import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Award, ShieldCheck, ExternalLink, Eye, X, Download, FileText, Copy, Check, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export default function Certificates({ onModalStateChange }) {
  const [previewCert, setPreviewCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const certs = PORTFOLIO_DATA.certificates || [];

  const handleOpenPreview = (cert) => {
    setPreviewCert(cert);
    onModalStateChange?.(true);
  };

  const handleClosePreview = () => {
    setPreviewCert(null);
    onModalStateChange?.(false);
  };

  const previewIndex = previewCert ? certs.findIndex((c) => c.id === previewCert.id) : -1;
  const imageCerts = certs.filter((c) => c.image);
  const handleStepPreview = (dir) => {
    if (!previewCert || imageCerts.length <= 1) return;
    const curImgIdx = imageCerts.findIndex((c) => c.id === previewCert.id);
    const nextIdx = (curImgIdx + dir + imageCerts.length) % imageCerts.length;
    setPreviewCert(imageCerts[nextIdx]);
  };

  const handleCopyId = (id) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (!previewCert) return;
      if (e.key === 'Escape') {
        handleClosePreview();
      } else if (e.key === 'ArrowLeft') {
        handleStepPreview(-1);
      } else if (e.key === 'ArrowRight') {
        handleStepPreview(1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  return (
    <section id="certs" className="py-12 sm:py-24 studio-dark-bg text-white relative border-b border-white/10 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-8 sm:space-y-12 relative z-10">

        {/* Clean Architectural Header (No Filter Buttons) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-white/15 pb-8">
          <div className="lg:col-span-8 space-y-3 text-left">
            <div className="index-tick text-slate-300">005 // VERIFIED CREDENTIALS</div>
            <h2 className="font-condensed text-5xl sm:text-7xl leading-[0.9]">
              TECHNICAL <span className="text-[#CE0304]">CERTIFICATIONS</span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-left lg:text-right">
            <p className="text-sm text-slate-400 leading-relaxed">
              {certs.length} verified engineering, Python/AI data science, cloud, and peer-reviewed conference credentials. Click any ID to copy or inspect online.
            </p>
          </div>
        </div>

        {/* Interactive Smoky Holographic Credential Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert, idx) => (
            <motion.div
              key={`${cert.id}-${idx}`}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.22 }}
              className="bg-[#0B0B0E] border border-white/15 hover:border-[#CE0304] p-4 sm:p-6 flex flex-col justify-between space-y-4 sm:space-y-5 text-left group transition-colors relative overflow-hidden rounded-xl"
            >
              {/* Smoky Hover Aura */}
              <div className="absolute -top-14 -right-14 w-40 h-40 rounded-full smoky-orb-crimson opacity-0 group-hover:opacity-65 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full smoky-orb-cyan opacity-0 group-hover:opacity-45 transition-opacity duration-500 pointer-events-none" />

              <div className="relative z-10 space-y-3.5">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                  <span className="font-mono-code text-[10px] font-bold uppercase tracking-wider text-[#F6F5F0] flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#CE0304]" />
                    <span>VERIFIED</span>
                  </span>
                  <span className="font-mono-code text-[11px] text-slate-400">
                    {cert.date || 'ISSUED'}
                  </span>
                </div>

                <div className="font-mono-code text-xs font-semibold text-[#CE0304] uppercase tracking-wide">
                  {cert.issuer}
                </div>

                <h3 className="font-display text-lg font-bold text-[#F6F5F0] leading-snug group-hover:text-[#CE0304] transition-colors">
                  {cert.title}
                </h3>

                {cert.skills?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono-code text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative z-10 space-y-3.5 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => handleCopyId(cert.id)}
                  className="w-full font-mono-code text-[11px] text-slate-400 hover:text-white bg-black px-3 py-1.5 border border-white/10 hover:border-[#F6F5F0]/50 rounded flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  title="Copy Credential ID"
                >
                  <span className="truncate">
                    ID: <span className="text-slate-200">{cert.id}</span>
                  </span>
                  {copiedId === cert.id ? (
                    <span className="text-[#F6F5F0] flex items-center gap-1 text-[10px] flex-shrink-0">
                      <Check className="w-3 h-3 text-[#CE0304]" />
                      COPIED
                    </span>
                  ) : (
                    <Copy className="w-3 h-3 text-slate-500 flex-shrink-0" />
                  )}
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  {cert.image && (
                    <button
                      onClick={() => handleOpenPreview(cert)}
                      className="btn-crimson py-2 px-3.5 text-xs"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect</span>
                    </button>
                  )}

                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-crimson py-2 px-3.5 text-xs"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Open PDF</span>
                    </a>
                  )}

                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-architectural-dark py-2 px-3.5 text-xs"
                    >
                      <span>Verify</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* SCROLL-LOCKED CATCHY CERTIFICATE LIGHTBOX */}
      <AnimatePresence>
        {previewCert && (
          <div
            onClick={handleClosePreview}
            className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto bg-black/90 backdrop-blur-md cursor-pointer"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className="bg-[#0B0C10] relative max-w-4xl w-full max-h-[92vh] overflow-y-auto overscroll-contain rounded-2xl border border-white/20 px-4 sm:px-6 pb-6 pt-0 shadow-[0_30px_90px_rgba(0,0,0,0.9)] space-y-4 cursor-default text-left my-auto"
            >
              <div className="sticky top-0 z-30 bg-[#0B0C10]/95 backdrop-blur-xl -mx-4 sm:-mx-6 px-4 sm:px-6 pt-4 pb-3 border-b border-white/10 space-y-2.5">
                <div className="h-[2px] -mx-4 sm:-mx-6 -mt-4 mb-2 bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-xs font-bold text-white bg-[#CE0304] px-3 py-1 rounded flex items-center gap-1.5 shadow-[0_0_16px_rgba(206,3,4,0.45)]">
                      <Award className="w-3.5 h-3.5" />
                      <span>{previewCert.issuer}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyId(previewCert.id)}
                      className="font-mono-code text-xs text-slate-200 bg-white/5 hover:bg-white/10 border border-white/15 px-2.5 py-1 rounded flex items-center gap-1.5 cursor-pointer"
                      title="Copy Credential ID"
                    >
                      <span>ID: <span className="inline-block align-bottom truncate max-w-[120px] sm:max-w-none">{previewCert.id}</span></span>
                      {copiedId === previewCert.id ? <Check className="w-3 h-3 text-[#CE0304]" /> : <Copy className="w-3 h-3 text-[#F6F5F0]" />}
                    </button>
                    <span className="font-mono-code text-[11px] text-[#F6F5F0] hidden sm:inline">
                      #{String(previewIndex + 1).padStart(2, '0')} OF {String(certs.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {imageCerts.length > 1 && (
                      <div className="flex items-center gap-1 bg-white/5 border border-white/15 rounded-full p-0.5">
                        <button
                          type="button"
                          onClick={() => handleStepPreview(-1)}
                          className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer transition-colors"
                          title="Previous Credential (←)"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleStepPreview(1)}
                          className="w-8 h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center cursor-pointer transition-colors"
                          title="Next Credential (→)"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                    <button
                      onClick={handleClosePreview}
                      className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#CE0304] flex items-center justify-center cursor-pointer flex-shrink-0 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/15 overflow-hidden bg-[#030305] p-2 relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={previewCert.id}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    src={previewCert.image}
                    alt={previewCert.title}
                    className="w-full h-auto max-h-[60vh] object-contain mx-auto rounded-lg"
                  />
                </AnimatePresence>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-2">
                  <div className="font-display text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#CE0304] flex-shrink-0" />
                    <span>{previewCert.title}</span>
                  </div>
                  {previewCert.skills?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {previewCert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="font-mono-code text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#F6F5F0] text-[#060405]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 font-mono-code text-xs">
                  {previewCert.url && (
                    <a href={previewCert.url} target="_blank" rel="noreferrer" className="btn-crimson text-xs px-3.5 py-2">
                      <span>VERIFY ONLINE</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <a href={previewCert.image} download className="btn-architectural-dark text-xs px-3.5 py-2">
                    <Download className="w-3.5 h-3.5" />
                    <span>DOWNLOAD</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
