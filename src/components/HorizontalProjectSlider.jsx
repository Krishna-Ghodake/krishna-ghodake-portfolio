import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  ExternalLink,
  Github,
  Sparkles,
  X,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Layers,
  Smartphone,
  Send,
  Database,
  Server,
  Linkedin,
  Wifi,
  ArrowUpRight,
  RefreshCw,
  Terminal
} from 'lucide-react';

export default function HorizontalProjectSlider({ onModalStateChange }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeModalTab, setActiveModalTab] = useState('overview');
  const [currentScreenIdx, setCurrentScreenIdx] = useState(0);
  const [activeArchLayer, setActiveArchLayer] = useState(0);

  const [chatInput, setChatInput] = useState('');
  const [chatTyping, setChatTyping] = useState(false);
  const [activeRoom, setActiveRoom] = useState('#general');
  const [showSocketLog, setShowSocketLog] = useState(false);
  const [isRefreshingChat, setIsRefreshingChat] = useState(false);
  const [roomMessages, setRoomMessages] = useState({
    '#general': [
      { id: 1, sender: 'Teammate (Online)', text: 'Hey! Joined #general via WebSocket — history synced from SQLite.', time: '13:20', isSelf: false },
      { id: 2, sender: 'You', text: 'Messages update live with typing alerts and survive browser reloads.', time: '13:21', isSelf: true }
    ],
    '#backend-dev': [
      { id: 11, sender: 'Teammate (Online)', text: 'Express REST API + Socket.io room #backend-dev ready.', time: '13:22', isSelf: false }
    ]
  });
  const [socketEvents, setSocketEvents] = useState([
    'socket.on("connect") → joined room #general',
    'GET /api/messages?room=general → loaded 2 rows from SQLite'
  ]);

  const projects = PORTFOLIO_DATA.projects || [];

  const handleOpenModal = (proj) => {
    setSelectedProject(proj);
    setActiveModalTab('overview');
    setCurrentScreenIdx(0);
    setActiveArchLayer(0);
    onModalStateChange?.(true);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
    onModalStateChange?.(false);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const handleSimulateRefresh = () => {
    if (isRefreshingChat) return;
    setIsRefreshingChat(true);
    setSocketEvents((prev) => [
      ...prev.slice(-4),
      `RELOAD → Fetching persisted SQLite history for ${activeRoom}...`
    ]);
    setTimeout(() => {
      setIsRefreshingChat(false);
      setSocketEvents((prev) => [
        ...prev.slice(-4),
        `SQLite SELECT OK → Restored ${(roomMessages[activeRoom] || []).length} messages`
      ]);
    }, 550);
  };

  const handleSendSimulatedChat = (e) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;

    const currentRoom = activeRoom;
    const now = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    setRoomMessages((prev) => ({
      ...prev,
      [currentRoom]: [
        ...(prev[currentRoom] || []).slice(-5),
        { id: Date.now(), sender: 'You', text: trimmed, time: now, isSelf: true }
      ]
    }));
    setSocketEvents((prev) => [
      ...prev.slice(-4),
      `socket.emit("send_message", { room: "${currentRoom}", text: "${trimmed.slice(0, 22)}" })`,
      `SQLite INSERT + room broadcast delivered`
    ]);
    setChatInput('');
    setChatTyping(true);

    setTimeout(() => {
      setChatTyping(false);
      setRoomMessages((prev) => ({
        ...prev,
        [currentRoom]: [
          ...(prev[currentRoom] || []).slice(-5),
          {
            id: Date.now() + 1,
            sender: 'Teammate (Online)',
            text: `Received live in ${currentRoom}: "${trimmed.slice(0, 32)}${trimmed.length > 32 ? '…' : ''}" — saved to SQLite.`,
            time: now,
            isSelf: false
          }
        ]
      }));
    }, 550);
  };

  const renderProjectStage = (project) => {
    if (project.isMobileApp && project.screens?.length >= 3) {
      return (
        <div className="relative aspect-[16/10] bg-[#0D0D11] border-b border-white/10 p-3 sm:p-5 flex items-center justify-center gap-2 sm:gap-3 overflow-hidden">
          <div className="w-[26%] h-[88%] rounded-lg overflow-hidden border border-white/20 bg-white -rotate-6 translate-y-2 transition-transform duration-500 group-hover:-rotate-3">
            <img src={project.screens[0]} alt="AutoCA Screen 1" className="w-full h-full object-cover object-top" />
          </div>
          <div className="w-[31%] h-[96%] rounded-lg overflow-hidden border border-[#CE0304] bg-white shadow-[0_0_30px_rgba(206,3,4,0.3)] z-10 transition-transform duration-500 group-hover:scale-105">
            <img src={project.screens[5]} alt="AutoCA Syncing" className="w-full h-full object-cover object-top" />
          </div>
          <div className="w-[26%] h-[88%] rounded-lg overflow-hidden border border-white/20 bg-white rotate-6 translate-y-2 transition-transform duration-500 group-hover:rotate-3">
            <img src={project.screens[10]} alt="AutoCA Sync Complete" className="w-full h-full object-cover object-top" />
          </div>

          <div className="absolute top-2.5 left-2.5 sm:top-3 sm:left-3 font-mono-code text-[9px] sm:text-[10px] font-semibold bg-black/85 text-white px-2 py-0.5 sm:px-2.5 sm:py-1 border border-white/15">
            13 SCREENS + APK
          </div>
        </div>
      );
    }

    if (project.previewType === 'realtime-chat') {
      return (
        <div className="relative min-h-[225px] sm:min-h-0 sm:aspect-[16/10] bg-[#040406] border-b border-white/10 p-3.5 sm:p-5 flex flex-col justify-between gap-2 text-left overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-white/10 pb-2">
            <span className="font-mono-code text-[10px] sm:text-[11px] font-semibold text-[#F6F5F0] flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5 text-[#CE0304] animate-pulse flex-shrink-0" />
              <span>ws://socket.io • #DEV-CHAT</span>
            </span>
            <span className="font-mono-code text-[9px] sm:text-[10px] font-bold bg-[#F6F5F0] text-[#060405] px-2 py-0.5 rounded">
              SQLite
            </span>
          </div>

          <div className="space-y-2 py-1 font-mono-code text-[10px] sm:text-[11px]">
            <div className="bg-white/5 text-[#F6F5F0] px-2.5 py-1.5 sm:px-3 sm:py-2 border border-white/15 w-[90%] sm:w-[85%]">
              <span className="text-[#F6F5F0] font-bold">peer:</span> WebSocket room joined ✓
            </div>
            <div className="bg-[#CE0304]/25 text-white px-2.5 py-1.5 sm:px-3 sm:py-2 border border-[#CE0304]/55 w-[90%] sm:w-[85%] ml-auto">
              <span className="text-[#CE0304] font-bold">you:</span> Express + SQLite persists across reloads!
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-1 font-mono-code text-[9px] sm:text-[10px] text-slate-400 border-t border-white/10 pt-2">
            <span>typing_indicator: active</span>
            <span className="text-[#F6F5F0] font-semibold">CLICK FOR LIVE SIMULATOR →</span>
          </div>
        </div>
      );
    }

    return (
      <div className="relative aspect-[16/10] bg-[#040406] border-b border-white/10 overflow-hidden">
        <img
          src={project.image || project.screens?.[0]}
          alt={project.title}
          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030304] via-transparent to-transparent opacity-80" />
      </div>
    );
  };

  return (
    <section id="work" className="relative bg-[#030304] text-[#F6F5F0] border-b border-white/10 overflow-hidden py-12 sm:py-24">
      <div className="absolute -top-20 right-1/4 w-96 h-96 rounded-full smoky-orb-crimson opacity-30 pointer-events-none" />
      <div className="container mx-auto px-4 sm:px-8 lg:px-10 max-w-7xl space-y-8 sm:space-y-12 relative z-10">

        {/* Darker Gallery Header with Beach White + Crimson Accents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-white/15 pb-8">
          <div className="lg:col-span-7 space-y-3 text-left">
            <div className="inline-flex items-center gap-2 font-mono-code text-[11px] font-bold px-3.5 py-1 rounded bg-[#F6F5F0] text-[#060405]">
              002 // SELECTED SYSTEMS
            </div>
            <h2 className="font-condensed text-5xl sm:text-7xl leading-[0.9] text-[#F6F5F0]">
              LATEST <span className="text-[#CE0304]">PROJECTS</span>
            </h2>
          </div>

          <div className="lg:col-span-5 text-left lg:text-right space-y-2">
            <p className="text-sm text-slate-300 leading-relaxed">
              6 production full-stack applications built across React, Expo SDK 57, Node.js, PostgreSQL RLS, WebSockets, and Gemini AI.
            </p>
          </div>
        </div>

        {/* Staggered Asymmetric Dark Gallery with Touch of Beach White + Crimson */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, idx) => {
            const isRightColumn = idx % 2 === 1;
            const quickStat =
              project.id === 'autoca'
                ? '~2.5s OCR • 3NF RLS'
                : project.id === 'realtime-chat-app'
                  ? 'Socket.io • SQLite'
                  : project.id === 'cybersisterhood'
                    ? 'Firestore • NLP'
                    : project.id === 'gearlink'
                      ? 'CRUD • IoT Key'
                      : project.id === 'cosmoverse'
                        ? '60 FPS • -45% Bundle'
                        : '<390 kB Bundle';

            return (
              <motion.article
                key={project.id}
                onClick={() => handleOpenModal(project)}
                whileHover={{ y: -5 }}
                className={`group bg-[#060608] border border-white/15 hover:border-[#CE0304] transition-all cursor-pointer flex flex-col justify-between text-left relative overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.85)] rounded-xl ${isRightColumn ? 'md:mt-12' : ''}`}
              >
                {/* Touch of Beach White Top Accent Edge */}
                <div className="h-[2px] w-full bg-gradient-to-r from-[#F6F5F0]/75 via-[#CE0304] to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

                {/* Subtle Smoky Crimson Glow */}
                <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full smoky-orb-crimson opacity-0 group-hover:opacity-55 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  {renderProjectStage(project)}

                  <span className="absolute top-3 right-3 font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#F6F5F0] text-[#060405] shadow-md">
                    {project.projectNumber}
                  </span>

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                    <span className="px-4 py-2 rounded-full bg-[#CE0304] text-white font-mono-code text-xs font-semibold shadow-xl flex items-center gap-1.5">
                      <span>Inspect System</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>

                <div className="relative z-10 p-5 sm:p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-mono-code text-[11px] text-[#CE0304] font-semibold">
                        {project.projectNumber} / {project.category}
                      </span>
                      <h3 className="font-condensed text-3xl sm:text-4xl text-[#F6F5F0] tracking-wide group-hover:text-[#CE0304] transition-colors">
                        {project.title}
                      </h3>
                    </div>

                    <div className="w-9 h-9 rounded-full bg-[#F6F5F0] text-[#060405] group-hover:bg-[#CE0304] group-hover:text-white flex items-center justify-center flex-shrink-0 transition-colors">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-2">
                    {project.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                    <span className="font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded bg-[#F6F5F0] text-[#060405]">
                      {quickStat}
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[10px] px-2 py-0.5 border border-white/20 text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>

      {/* SCROLL-LOCKED PROJECT DEEP-DIVE MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto bg-black/85 backdrop-blur-lg cursor-pointer"
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              transition={{ duration: 0.25 }}
              className="bg-[#0B0C10] text-slate-100 border border-white/20 rounded-2xl max-w-4xl w-full px-4 sm:px-8 pb-6 sm:pb-8 pt-0 shadow-[0_30px_90px_rgba(0,0,0,0.9)] relative max-h-[92vh] overflow-y-auto overscroll-contain space-y-6 cursor-default text-left"
            >
              {/* Sticky Catchy Header with Beach White + Crimson Top Bar */}
              <div className="sticky top-0 z-30 -mx-4 sm:-mx-8 px-4 sm:px-8 pt-4 pb-3 bg-[#0B0C10]/95 backdrop-blur-xl border-b border-white/10 space-y-2.5">
                <div className="h-[2px] -mx-4 sm:-mx-8 -mt-4 mb-2 bg-gradient-to-r from-[#CE0304] via-[#F6F5F0] to-transparent" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code text-xs font-bold px-3 py-1 rounded bg-[#CE0304] text-white shadow-[0_0_16px_rgba(206,3,4,0.45)]">
                      PROJECT {selectedProject.projectNumber}
                    </span>
                    <span className="font-mono-code text-xs font-bold px-3 py-1 rounded bg-[#F6F5F0] text-[#060405]">
                      {selectedProject.category}
                    </span>
                  </div>

                  <button
                    onClick={handleCloseModal}
                    className="w-9 h-9 rounded-full bg-white/10 text-white hover:bg-[#CE0304] flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="space-y-4 border-b border-white/10 pb-5 relative overflow-hidden">
                <div className="space-y-1.5">
                  <h3 className="font-condensed text-3xl sm:text-5xl text-[#F6F5F0] tracking-tight">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                    {selectedProject.subtitle}
                  </p>
                </div>

                {/* Quick Glance Highlight Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono-code text-[11px]">
                  <div className="p-3 rounded-lg bg-[#050507] border border-white/15">
                    <span className="text-[#F6F5F0] font-bold block text-[10px] uppercase">ROLE</span>
                    <span className="text-slate-200 font-semibold">{selectedProject.role}</span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#050507] border border-white/15">
                    <span className="text-[#CE0304] font-bold block text-[10px] uppercase">MODULES</span>
                    <span className="text-white font-semibold">
                      {(selectedProject.architecture?.layers?.length || 4)} Core Architecture Layers
                    </span>
                  </div>
                  <div className="p-3 rounded-lg bg-[#050507] border border-white/15">
                    <span className="text-[#F6F5F0] font-bold block text-[10px] uppercase">STATUS</span>
                    <span className="text-slate-200 font-semibold">Production Build • Verified</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    onClick={() => setActiveModalTab('overview')}
                    className={`px-4 py-2 rounded-lg font-mono-code text-xs font-bold border cursor-pointer transition-all flex items-center gap-1.5 ${activeModalTab === 'overview'
                      ? 'bg-[#CE0304] text-white border-[#CE0304] shadow-[0_0_16px_rgba(206,3,4,0.45)]'
                      : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                      }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>{selectedProject.isMobileApp ? 'App Screens & Overview' : 'Interactive Overview'}</span>
                  </button>

                  {selectedProject.architecture && (
                    <button
                      onClick={() => setActiveModalTab('architecture')}
                      className={`px-4 py-2 rounded-lg font-mono-code text-xs font-bold border cursor-pointer transition-all flex items-center gap-1.5 ${activeModalTab === 'architecture'
                        ? 'bg-[#CE0304] text-white border-[#CE0304] shadow-[0_0_16px_rgba(206,3,4,0.45)]'
                        : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                        }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>System Architecture</span>
                    </button>
                  )}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeModalTab === 'architecture' && selectedProject.architecture ? (
                  <motion.div
                    key="arch-tab"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="p-4 sm:p-5 rounded-xl bg-[#050507] border border-white/20 space-y-2">
                      <span className="font-mono-code text-xs font-bold text-[#F6F5F0] uppercase flex items-center gap-1.5">
                        <Server className="w-4 h-4 text-[#CE0304]" />
                        END-TO-END ARCHITECTURE OVERVIEW
                      </span>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {selectedProject.architecture.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.architecture.layers.map((layerItem, lIdx) => {
                        const isSpotlit = activeArchLayer === lIdx;
                        return (
                          <motion.button
                            key={lIdx}
                            type="button"
                            whileHover={{ y: -2 }}
                            onClick={() => setActiveArchLayer(lIdx)}
                            className={`p-4 rounded-xl border space-y-2 text-left cursor-pointer transition-all ${isSpotlit
                              ? 'bg-[#121216] border-[#F6F5F0] shadow-[0_0_24px_rgba(246,245,240,0.12)]'
                              : 'bg-white/[0.03] border-white/15 hover:border-[#CE0304]'
                              }`}
                          >
                            <div className="flex items-center justify-between gap-2 w-full">
                              <span className="font-mono-code text-xs font-bold text-[#CE0304] uppercase">
                                0{lIdx + 1}. {layerItem.layer}
                              </span>
                              <Database className={`w-4 h-4 ${isSpotlit ? 'text-[#F6F5F0]' : 'text-slate-500'}`} />
                            </div>
                            <div className="font-mono-code text-[11px] font-bold text-[#060405] bg-[#F6F5F0] px-2.5 py-1 rounded inline-block">
                              {layerItem.stack}
                            </div>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                              {layerItem.detail}
                            </p>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="overview-tab"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {selectedProject.isMobileApp && selectedProject.screens?.length > 0 ? (
                      <div className="space-y-4 bg-black p-4 sm:p-5 rounded-lg border border-white/15">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                          <span className="font-mono-code text-xs font-bold text-[#F6F5F0]">
                            📱 {selectedProject.screenLabels?.[currentScreenIdx] || 'PRODUCTION SCREEN'} ({currentScreenIdx + 1}/{selectedProject.screens.length})
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                setCurrentScreenIdx((prev) =>
                                  prev > 0 ? prev - 1 : selectedProject.screens.length - 1
                                )
                              }
                              className="w-9 h-9 rounded bg-white/5 text-white hover:border-[#CE0304] border border-white/15 flex items-center justify-center cursor-pointer"
                            >
                              <ChevronLeft className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() =>
                                setCurrentScreenIdx((prev) =>
                                  prev < selectedProject.screens.length - 1 ? prev + 1 : 0
                                )
                              }
                              className="w-9 h-9 rounded bg-white/5 text-white hover:border-[#CE0304] border border-white/15 flex items-center justify-center cursor-pointer"
                            >
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="relative aspect-[9/18.5] max-w-[260px] mx-auto rounded-xl overflow-hidden bg-white border border-white/25 p-1">
                          <img
                            src={selectedProject.screens[currentScreenIdx]}
                            alt={`${selectedProject.title} Screen ${currentScreenIdx + 1}`}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        </div>

                        <div className="flex items-center gap-2 overflow-x-auto pt-1 pb-1">
                          {selectedProject.screens.map((screenSrc, sIdx) => (
                            <button
                              key={sIdx}
                              onClick={() => setCurrentScreenIdx(sIdx)}
                              title={selectedProject.screenLabels?.[sIdx] || `Screen ${sIdx + 1}`}
                              className={`relative w-12 h-18 rounded overflow-hidden border flex-shrink-0 cursor-pointer transition-all ${currentScreenIdx === sIdx
                                ? 'border-[#CE0304] ring-2 ring-[#CE0304]/50 bg-white'
                                : 'border-white/20 opacity-60 hover:opacity-100 bg-white'
                                }`}
                            >
                              <img src={screenSrc} alt={`Thumb ${sIdx + 1}`} className="w-full h-full object-contain p-0.5" />
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : selectedProject.previewType === 'realtime-chat' ? (
                      <div className="rounded-xl border border-white/15 bg-black text-white p-4 sm:p-5 space-y-4">
                        {/* Chat Room Switcher + Persistence Verification Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                          <div className="flex items-center gap-1.5">
                            {['#general', '#backend-dev'].map((room) => (
                              <button
                                key={room}
                                type="button"
                                onClick={() => {
                                  setActiveRoom(room);
                                  setSocketEvents((prev) => [...prev.slice(-4), `socket.emit("join_room", "${room}")`]);
                                }}
                                className={`font-mono-code text-[11px] font-bold px-3 py-1 rounded-full border cursor-pointer transition-all ${activeRoom === room
                                  ? 'bg-[#CE0304] text-white border-[#CE0304]'
                                  : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                                  }`}
                              >
                                {room}
                              </button>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={handleSimulateRefresh}
                              className="font-mono-code text-[10px] font-semibold px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 border border-white/15 text-[#F6F5F0] flex items-center gap-1 cursor-pointer"
                              title="Simulate reloading the browser page to verify SQLite saves history"
                            >
                              <RefreshCw className={`w-3 h-3 ${isRefreshingChat ? 'animate-spin' : ''}`} />
                              <span>Test Page Refresh</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setShowSocketLog((prev) => !prev)}
                              className={`font-mono-code text-[10px] font-semibold px-2.5 py-1 rounded border flex items-center gap-1 cursor-pointer ${showSocketLog
                                ? 'bg-[#F6F5F0] text-[#060405] border-[#F6F5F0]'
                                : 'bg-white/5 text-slate-300 border-white/15 hover:text-white'
                                }`}
                            >
                              <Terminal className="w-3 h-3" />
                              <span>{showSocketLog ? 'Hide Events' : 'Socket Log'}</span>
                            </button>
                          </div>
                        </div>

                        {/* Optional Under-the-Hood WebSocket & SQLite Event Drawer */}
                        {showSocketLog && (
                          <div className="rounded-lg bg-[#090A0B] border border-white/25 p-3 font-mono-code text-[11px] space-y-1 text-slate-300">
                            <div className="text-[10px] text-[#CE0304] uppercase tracking-wider font-bold">
                              Live Under-the-Hood Socket.io + SQLite Events
                            </div>
                            {socketEvents.map((evt, idx) => (
                              <div key={idx} className="text-[#F6F5F0] truncate">
                                › {evt}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Live Conversation Feed */}
                        <div className="space-y-2.5 min-h-[160px] max-h-52 overflow-y-auto overscroll-contain pr-1 font-mono-code text-xs">
                          {isRefreshingChat ? (
                            <div className="py-10 text-center text-[#F6F5F0] text-xs">
                              Reloading saved {activeRoom} history from SQLite...
                            </div>
                          ) : (
                            (roomMessages[activeRoom] || []).map((msg) => (
                              <div key={msg.id}
                                className={`p-3 rounded-lg border max-w-[85%] ${msg.isSelf
                                  ? 'ml-auto bg-[#CE0304]/20 text-white border-[#CE0304]/45'
                                  : 'bg-white/5 text-slate-200 border-white/10'
                                  }`}
                              >
                                <div className="flex items-center justify-between gap-4 text-[10px] opacity-70 pb-0.5">
                                  <span>{msg.sender}</span>
                                  <span>{msg.time}</span>
                                </div>
                                <p>{msg.text}</p>
                              </div>
                            ))
                          )}
                          {chatTyping && (
                            <div className="text-[11px] text-[#F6F5F0] italic">
                              ● Teammate is typing in {activeRoom}...
                            </div>
                          )}
                        </div>

                        {/* Message Composer */}
                        <form onSubmit={handleSendSimulatedChat} className="flex items-center gap-2 pt-2 border-t border-white/10">
                          <input
                            id="realtime-chat-input"
                            name="chatMessage"
                            type="text"
                            aria-label="Send a real-time chat message"
                            value={chatInput}
                            onChange={(e) => setChatInput(e.target.value)}
                            placeholder={`Message ${activeRoom} (saves to SQLite)...`}
                            className="flex-1 min-w-0 bg-[#0E0E11] border border-white/20 focus:border-[#CE0304] rounded px-3 py-2 font-mono-code text-xs text-white outline-none"
                          />
                          <button
                            type="submit"
                            className="btn-crimson py-2 px-3.5 sm:px-4 text-xs flex-shrink-0"
                          >
                            <span>Send</span>
                            <Send className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      </div>
                    ) : (
                      <a
                        href={selectedProject.demo || selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group relative block aspect-[16/9] rounded-lg overflow-hidden bg-black border border-white/15 cursor-pointer"
                      >
                        <img
                          src={selectedProject.image || selectedProject.screens?.[0]}
                          alt={selectedProject.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                        <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-[#CE0304] text-white px-3.5 py-2 rounded font-mono-code text-xs font-bold">
                          <span>OPEN LIVE DEPLOYMENT</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </div>
                      </a>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-3 p-4.5 rounded-lg bg-white/[0.03] border border-white/10">
                  <h4 className="font-mono-code text-xs font-bold text-[#CE0304] uppercase border-b border-white/10 pb-2">
                    KEY FEATURES &amp; ARCHITECTURE
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                    {selectedProject.keyFeatures?.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#CE0304] flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-black border border-white/15 space-y-1.5">
                    <span className="font-mono-code text-xs font-bold text-[#F6F5F0] uppercase flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#CE0304]" />
                      ENGINEERING IMPACT
                    </span>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {selectedProject.metric}
                    </p>
                  </div>

                  <div className="p-4 rounded-lg bg-white/[0.03] border border-white/10 space-y-2">
                    <span className="font-mono-code text-xs font-bold text-slate-300 uppercase block">
                      TECH STACK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.tags?.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono-code text-[11px] px-2.5 py-1 bg-black text-slate-200 border border-white/15"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  {selectedProject.github && (
                    <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn-architectural-dark text-xs">
                      <Github className="w-4 h-4" />
                      <span>GITHUB REPO ↗</span>
                    </a>
                  )}

                  {selectedProject.easUrl && (
                    <a href={selectedProject.easUrl} target="_blank" rel="noreferrer" className="btn-architectural-dark text-xs">
                      <ExternalLink className="w-4 h-4" />
                      <span>EXPO EAS PROJECT</span>
                    </a>
                  )}

                  {selectedProject.linkedinUrl && (
                    <a href={selectedProject.linkedinUrl} target="_blank" rel="noreferrer" className="btn-architectural-dark text-xs">
                      <Linkedin className="w-4 h-4 text-[#F6F5F0]" />
                      <span>LINKEDIN POST</span>
                    </a>
                  )}
                </div>

                {selectedProject.apkUrl ? (
                  <a href={selectedProject.apkUrl} target="_blank" rel="noreferrer" className="btn-crimson">
                    <Download className="w-4 h-4" />
                    <span>DOWNLOAD APK (EAS BUILD)</span>
                  </a>
                ) : selectedProject.demo ? (
                  <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="btn-crimson">
                    <span>EXPLORE LIVE DEMO</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : null}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
