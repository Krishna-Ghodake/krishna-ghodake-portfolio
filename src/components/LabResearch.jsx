import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { Sparkles, ChevronLeft, ChevronRight, X, Award, Download, ArrowUpRight, Server, Shield, Cpu, Copy, Check } from 'lucide-react';

export default function LabResearch({ onModalStateChange }) {
  const [activeResearchIdx, setActiveResearchIdx] = useState(0);
  const [selectedResearchModal, setSelectedResearchModal] = useState(null);
  const [certificateModalInfo, setCertificateModalInfo] = useState(null);
  const [copiedCitation, setCopiedCitation] = useState(false);

  const researchList = PORTFOLIO_DATA.labResearch || [];
  const currentResearch = researchList[activeResearchIdx] || researchList[0];

  const handleCopyCitation = (item) => {
    const text = `Krishna D. Ghodake — "${item.title}" (${item.date || '2024'}). ${item.recognition || item.issuer || ''}`;
    navigator.clipboard.writeText(text);
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2000);
  };

  const handleOpenModal = (item) => {
    setSelectedResearchModal(item);
    onModalStateChange?.(true);
  };

  const handleCloseModal = () => {
    setSelectedResearchModal(null);
    if (!certificateModalInfo) onModalStateChange?.(false);
  };

  const handleOpenCertificate = (imgUrl, title, issuer) => {
    setCertificateModalInfo({ img: imgUrl, title, issuer });
    onModalStateChange?.(true);
  };

  const handleCloseCertificate = () => {
    setCertificateModalInfo(null);
    if (!selectedResearchModal) onModalStateChange?.(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (certificateModalInfo) {
          handleCloseCertificate();
        } else if (selectedResearchModal) {
          handleCloseModal();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedResearchModal, certificateModalInfo]);

  return (
    <section id="lab" className="py-12 sm:py-24 studio-light-bg text-[#090A0B] relative border-b border-black/15 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-8 sm:space-y-10 relative z-10">

        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-black/15 pb-8">
          <div className="lg:col-span-8 space-y-3 text-left">
            <div className="index-tick text-[#090A0B]">004 // RESEARCH &amp; SYSTEMS</div>
            <h2 className="font-condensed text-4xl sm:text-6xl leading-[0.94] tracking-tight">
              <span className="text-[#657074]">PUBLICATIONS &amp;</span>{' '}
              <span className="text-[#090A0B]">SYSTEMS LAB.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 text-left lg:text-right">
            <p className="text-sm text-[#657074]">
              Peer-reviewed ICAC–2024 research, cloud &amp; NLP safety architecture, and embedded AVR hardware telemetry.
            </p>
          </div>
        </div>

        {/* Left Focus Cards + Right Interactive Research Sheet */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          <div className="lg:col-span-4 space-y-3 text-left">
            <div className="p-4 rounded-xl bg-white border border-black/15 flex items-start gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#090A0B] text-white flex items-center justify-center flex-shrink-0">
                <Server className="w-5 h-5 text-[#CE0304]" />
              </div>
              <div>
                <div className="font-mono-code text-xs font-bold text-[#090A0B]">Desktop &amp; Database Systems</div>
                <div className="text-xs text-[#657074] mt-0.5">3-Tier Python Tkinter, MySQL RDBMS &amp; ICAC–2024 Paper</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-black/15 flex items-start gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#090A0B] text-[#F6F5F0] flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#F6F5F0]" />
              </div>
              <div>
                <div className="font-mono-code text-xs font-bold text-[#090A0B]">Cloud, Security &amp; NLP</div>
                <div className="text-xs text-[#657074] mt-0.5">Firebase Firestore real-time sync, GPS SOS &amp; AI chatbot</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-white border border-black/15 flex items-start gap-3.5 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-[#090A0B] text-white flex items-center justify-center flex-shrink-0">
                <Cpu className="w-5 h-5 text-[#CE0304]" />
              </div>
              <div>
                <div className="font-mono-code text-xs font-bold text-[#090A0B]">Embedded AVR &amp; IoT Telemetry</div>
                <div className="text-xs text-[#657074] mt-0.5">Microcontroller I/O, sensors &amp; hardware protocols</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeResearchIdx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="bg-white border border-black/15 rounded-xl p-4 sm:p-8 space-y-5 sm:space-y-6 text-left shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-xs font-bold text-white bg-[#090A0B] px-3 py-1 rounded">
                      0{activeResearchIdx + 1} / 0{researchList.length}
                    </span>
                    <span className="font-mono-code text-xs text-[#CE0304] font-semibold uppercase">
                      {currentResearch.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setActiveResearchIdx((prev) => (prev > 0 ? prev - 1 : researchList.length - 1))}
                      className="w-9 h-9 rounded border border-black/20 text-[#090A0B] hover:border-[#CE0304] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setActiveResearchIdx((prev) => (prev < researchList.length - 1 ? prev + 1 : 0))}
                      className="w-9 h-9 rounded bg-[#090A0B] text-white hover:bg-[#CE0304] flex items-center justify-center cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-7 space-y-4">
                    <h3 className="font-condensed text-2xl sm:text-3xl text-[#090A0B] leading-tight">
                      {currentResearch.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#3d4447] leading-relaxed">
                      {currentResearch.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {currentResearch.tags?.map((tag, tIdx) => (
                        <span key={tIdx} className="font-mono-code text-[10px] font-semibold px-2.5 py-1 rounded bg-[#F6F5F0] text-[#090A0B] border border-black/15">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <button onClick={() => handleOpenModal(currentResearch)} className="btn-crimson text-xs px-4 py-2">
                        <span>Inspect System</span>
                      </button>

                      {currentResearch.pdfUrl && (
                        <a href={currentResearch.pdfUrl} target="_blank" rel="noreferrer" className="btn-architectural-light text-xs px-4 py-2">
                          <span>Paper PDF</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}

                      {currentResearch.certificatePdfUrl && (
                        <a href={currentResearch.certificatePdfUrl} target="_blank" rel="noreferrer" className="btn-architectural-light text-xs px-4 py-2">
                          <Award className="w-3.5 h-3.5 text-[#CE0304]" />
                          <span>ICAC Cert</span>
                        </a>
                      )}

                      {currentResearch.certificateImg && (
                        <button
                          onClick={() => handleOpenCertificate(currentResearch.certificateImg, currentResearch.title, currentResearch.issuer || currentResearch.recognition)}
                          className="btn-architectural-light text-xs px-4 py-2"
                        >
                          <Award className="w-3.5 h-3.5 text-[#CE0304]" />
                          <span>View Cert</span>
                        </button>
                      )}

                      {currentResearch.demoUrl && (
                        <a href={currentResearch.demoUrl} target="_blank" rel="noreferrer" className="btn-architectural-light text-xs px-4 py-2">
                          <span>Live App</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Architecture Flow Box */}
                  <div className="md:col-span-5 bg-[#060405] text-white border border-black rounded-lg p-4 space-y-2.5">
                    {currentResearch.id === 'jms-paper-2024' && (
                      <>
                        <div className="font-mono-code text-[10px] font-bold text-[#CE0304] uppercase border-b border-white/10 pb-2">
                          3-TIER DESKTOP ARCHITECTURE
                        </div>
                        <div className="space-y-1.5 font-mono-code text-[11px] text-slate-200">
                          <div className="p-2 rounded bg-white/5 border border-white/10 text-center">Presentation: Python Tkinter</div>
                          <div className="text-center text-[#CE0304]">↓</div>
                          <div className="p-2 rounded bg-white/5 border border-white/10 text-center">Logic Layer: Python + RBAC</div>
                          <div className="text-center text-[#CE0304]">↓</div>
                          <div className="p-2 rounded bg-[#CE0304]/20 border border-[#CE0304]/40 text-center text-white">Data Layer: MySQL RDBMS</div>
                        </div>
                      </>
                    )}

                    {currentResearch.id === 'cybersisterhood-casestudy' && (
                      <>
                        <div className="font-mono-code text-[10px] font-bold text-[#F6F5F0] uppercase border-b border-white/10 pb-2">
                          CLOUD &amp; NLP PIPELINE
                        </div>
                        <div className="space-y-1.5 font-mono-code text-[11px] text-slate-200">
                          <div className="p-2 rounded bg-white/5 border border-white/10 text-center">React.js + i18n Client</div>
                          <div className="text-center text-[#CE0304]">↓</div>
                          <div className="p-2 rounded bg-white/5 border border-white/10 text-center">NLP Chatbot &amp; GPS SOS</div>
                          <div className="text-center text-[#CE0304]">↓</div>
                          <div className="p-2 rounded bg-[#F6F5F0] text-[#060405] font-bold text-center">Firebase Firestore Sync</div>
                        </div>
                      </>
                    )}

                    {currentResearch.id === 'avr-iot-workshop-2025' && (
                      <>
                        <div className="font-mono-code text-[10px] font-bold text-[#CE0304] uppercase border-b border-white/10 pb-2">
                          HARDWARE–SOFTWARE FLOW
                        </div>
                        <div className="space-y-1.5 font-mono-code text-[11px] text-slate-200">
                          <div className="p-2 rounded bg-white/5 border border-white/10 text-center">AVR Microcontroller Core</div>
                          <div className="text-center text-[#F6F5F0]">↓</div>
                          <div className="p-2 rounded bg-white/5 border border-white/10 text-center">Sensors &amp; Signal I/O</div>
                          <div className="text-center text-[#F6F5F0]">↓</div>
                          <div className="p-2 rounded bg-[#CE0304]/25 border border-[#CE0304]/60 text-center text-[#F6F5F0] font-semibold">IoT Telemetry Protocol</div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* SCROLL-LOCKED RESEARCH DETAIL MODAL */}
      <AnimatePresence>
        {selectedResearchModal && (
          <div
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-lg cursor-pointer"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              className="bg-[#0B0C10] text-slate-100 border border-white/20 rounded-2xl max-w-4xl w-full px-4 sm:px-8 pb-6 sm:pb-8 pt-0 shadow-[0_30px_90px_rgba(0,0,0,0.9)] relative max-h-[92vh] overflow-y-auto overscroll-contain space-y-5 cursor-default text-left my-auto"
            >
              <div className="sticky top-0 z-30 bg-[#0B0C10]/95 backdrop-blur-xl -mx-4 sm:-mx-8 px-4 sm:px-8 pt-4 sm:pt-5 pb-3 border-b border-white/10 space-y-2">
                <div className="h-[2px] -mx-4 sm:-mx-8 -mt-4 sm:-mt-5 mb-2 bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent" />
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-xs font-bold px-3 py-1 rounded bg-[#CE0304] text-white shadow-[0_0_16px_rgba(206,3,4,0.45)]">
                      {selectedResearchModal.category}
                    </span>
                    <span className="font-mono-code text-xs text-[#F6F5F0]">
                      {selectedResearchModal.date}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(selectedResearchModal)}
                      className="font-mono-code text-[11px] font-semibold px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 flex items-center gap-1.5 cursor-pointer"
                    >
                      {copiedCitation ? <Check className="w-3.5 h-3.5 text-[#CE0304]" /> : <Copy className="w-3.5 h-3.5 text-[#F6F5F0]" />}
                      <span>{copiedCitation ? 'Citation Copied' : 'Copy Citation'}</span>
                    </button>
                    <button
                      onClick={handleCloseModal}
                      className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#CE0304] flex items-center justify-center cursor-pointer z-30 flex-shrink-0 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-3 border-b border-white/10 pb-4">
                <h3 className="font-condensed text-3xl sm:text-4xl text-white">
                  {selectedResearchModal.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{selectedResearchModal.subtitle}</p>
                {selectedResearchModal.metrics?.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedResearchModal.metrics.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="font-mono-code text-[11px] font-bold px-3 py-1 rounded-full bg-[#F6F5F0] text-[#060405]"
                      >
                        ● {m}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-4 rounded-xl bg-[#050507] border border-white/15 space-y-1.5">
                <span className="font-mono-code text-xs font-bold text-[#CE0304] uppercase">ABSTRACT &amp; CONTEXT</span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {selectedResearchModal.summary || selectedResearchModal.context}
                </p>
              </div>

              {selectedResearchModal.featureModules && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedResearchModal.featureModules.map((mod, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -2 }}
                      className="p-4 rounded-xl bg-white/[0.03] border border-white/15 hover:border-[#CE0304]/60 space-y-1.5 transition-colors"
                    >
                      <span className="font-mono-code text-xs font-bold text-[#CE0304]">{mod.name}</span>
                      <p className="text-xs text-slate-300 leading-relaxed">{mod.desc}</p>
                    </motion.div>
                  ))}
                </div>
              )}

              {selectedResearchModal.keyFindings && (
                <div className="p-4 rounded-lg bg-black border border-white/15 space-y-2">
                  <span className="font-mono-code text-xs font-bold text-[#F6F5F0] uppercase flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#CE0304]" />
                    KEY OUTCOMES
                  </span>
                  <ul className="space-y-1 text-xs sm:text-sm text-slate-300">
                    {selectedResearchModal.keyFindings.map((f, i) => (
                      <li key={i}>• {f}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center gap-3">
                {selectedResearchModal.pdfUrl && (
                  <a href={selectedResearchModal.pdfUrl} target="_blank" rel="noreferrer" className="btn-crimson text-xs">
                    <span>OPEN DOCUMENT PDF</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {selectedResearchModal.certificatePdfUrl && (
                  <a href={selectedResearchModal.certificatePdfUrl} target="_blank" rel="noreferrer" className="btn-architectural-dark text-xs">
                    <Award className="w-4 h-4 text-[#CE0304]" />
                    <span>ICAC CERTIFICATE</span>
                  </a>
                )}
                {selectedResearchModal.certificateImg && (
                  <button
                    onClick={() => handleOpenCertificate(selectedResearchModal.certificateImg, selectedResearchModal.title, selectedResearchModal.issuer || selectedResearchModal.recognition)}
                    className="btn-architectural-dark text-xs"
                  >
                    <Award className="w-4 h-4 text-[#CE0304]" />
                    <span>VIEW CERTIFICATE</span>
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SCROLL-LOCKED CERTIFICATE LIGHTBOX */}
      <AnimatePresence>
        {certificateModalInfo && (
          <div
            onClick={handleCloseCertificate}
            className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-6 overflow-y-auto bg-black/90 backdrop-blur-md cursor-pointer"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="bg-[#0B0B0E] relative max-w-4xl w-full max-h-[92vh] overflow-y-auto overscroll-contain rounded-xl border border-white/20 p-4 sm:p-6 space-y-4 text-left text-white cursor-default my-auto"
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-3">
                <div>
                  <span className="font-mono-code text-xs font-bold text-[#CE0304] uppercase">VERIFIED CREDENTIAL</span>
                  <div className="text-xs text-slate-400">{certificateModalInfo.issuer}</div>
                </div>
                <button
                  onClick={handleCloseCertificate}
                  className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#CE0304] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="rounded-lg border border-white/15 overflow-hidden bg-black">
                <img
                  src={certificateModalInfo.img}
                  alt={certificateModalInfo.title || 'Verified Certificate'}
                  className="w-full h-auto max-h-[68vh] object-contain mx-auto"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono-code text-xs">
                <span className="text-slate-300">{certificateModalInfo.title}</span>
                <a href={certificateModalInfo.img} download className="btn-architectural-dark text-xs px-3.5 py-2">
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
