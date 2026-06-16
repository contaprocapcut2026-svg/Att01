/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, Pause, Volume2, VolumeX, Settings, Speech, HelpCircle, BookOpen,
  ChevronLeft, ChevronRight, RefreshCw, Sparkles, Sliders, Smartphone,
  Zap, Eye, ShieldCheck, Heart, Share2, Info, Moon, Sun, Monitor, AlertTriangle
} from "lucide-react";

import { slidesTeen, slidesScholarly } from "./data/slidesData";
import { Slide, CustomizationSettings } from "./types";
import synther from "./utils/audio";
import { 
  ChatSimulator, 
  LaserSimulator, 
  WaiterSimulator, 
  SilenceSimulator, 
  LearningQuiz, 
  SourcesListing 
} from "./components/InteractiveWidgets";

// Theme styling configurations
const THEME_STYLES = {
  "neon-cyber": {
    bg: "bg-[#0A0A0B] text-zinc-100",
    cardBg: "bg-[#111115]/90 border border-white/10 backdrop-blur-md",
    accent: "text-cyan-400",
    buttonAccent: "bg-cyan-500 text-zinc-950 hover:bg-cyan-400 shadow-lg shadow-cyan-500/20",
    borderColor: "border-cyan-500/30",
    glowColor: "shadow-cyan-500/5",
    railColor: "bg-cyan-950/20 text-cyan-400 border-cyan-800/40",
  },
  "slate-minimal": {
    bg: "bg-[#0A0A0B] text-zinc-100",
    cardBg: "bg-[#111115]/90 border border-white/10 backdrop-blur-md",
    accent: "text-zinc-305",
    buttonAccent: "bg-zinc-100 text-zinc-950 hover:bg-zinc-200 shadow-lg shadow-white/10",
    borderColor: "border-zinc-700/50",
    glowColor: "shadow-zinc-500/5",
    railColor: "bg-zinc-800/50 text-zinc-200 border-zinc-700/60",
  },
  "cosmic-purple": {
    bg: "bg-[#0A0A0B] text-[#f5f1fa]",
    cardBg: "bg-[#111115]/90 border border-purple-900/40 backdrop-blur-md",
    accent: "text-purple-400",
    buttonAccent: "bg-purple-600 text-purple-50 hover:bg-purple-500 shadow-lg shadow-purple-500/20",
    borderColor: "border-purple-500/30",
    glowColor: "shadow-purple-500/10",
    railColor: "bg-purple-950/40 text-purple-300 border-purple-800/40",
  },
  "emerald-bio": {
    bg: "bg-[#0A0A0B] text-zinc-100",
    cardBg: "bg-[#111115]/90 border border-emerald-950/30 backdrop-blur-md",
    accent: "text-emerald-400",
    buttonAccent: "bg-emerald-500 text-zinc-950 hover:bg-emerald-400 shadow-lg shadow-emerald-500/20",
    borderColor: "border-emerald-500/20",
    glowColor: "shadow-emerald-500/5",
    railColor: "bg-emerald-950/30 text-emerald-400 border-emerald-800/40",
  }
};

const renderEditorialTitle = (title: string) => {
  const words = title.split(" ");
  if (words.length <= 1) {
    return (
      <span className="text-transparent text-stroke block sm:inline">
        {title}
      </span>
    );
  }
  const lastWord = words[words.length - 1];
  const firstPart = words.slice(0, -1).join(" ");
  return (
    <>
      <span className="opacity-95">{firstPart}</span>{" "}
      <span className="text-transparent text-stroke block sm:inline font-black">
        {lastWord}
      </span>
    </>
  );
};

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSoundOn, setIsSoundOn] = useState(true);
  const [languageStyle, setLanguageStyle] = useState<"teen" | "scholarly">("teen");
  const [activeTheme, setActiveTheme] = useState<"neon-cyber" | "slate-minimal" | "cosmic-purple" | "emerald-bio">("neon-cyber");
  const [playSpeed, setPlaySpeed] = useState(7); // in seconds
  const [isNaratting, setIsNaratting] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);

  // References for timing and slide content
  const activeSlides = languageStyle === "teen" ? slidesTeen : slidesScholarly;
  const currentSlide = activeSlides[currentSlideIndex];
  const t = THEME_STYLES[activeTheme];

  // Narration Synthesis
  const handleToggleNarration = () => {
    if (isNaratting) {
      window.speechSynthesis.cancel();
      setIsNaratting(false);
      synther.playTick();
    } else {
      synther.playTick();
      window.speechSynthesis.cancel();
      
      const utterText = `${currentSlide.title}. ${currentSlide.subtitle}. ${currentSlide.text}. ${currentSlide.bulletPoints.join(". ")}`;
      const utterance = new SpeechSynthesisUtterance(utterText);
      utterance.lang = "pt-BR";
      utterance.rate = 1.05; // slightly faster reading rate for high energy

      utterance.onend = () => {
        setIsNaratting(false);
      };

      utterance.onerror = () => {
        setIsNaratting(false);
      };

      setIsNaratting(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  // Sound cue controller
  useEffect(() => {
    synther.enabled = isSoundOn;
  }, [isSoundOn]);

  // Autoplay handler
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentSlideIndex((prevIdx) => {
          if (prevIdx < activeSlides.length - 1) {
            synther.playTick();
            return prevIdx + 1;
          } else {
            setIsPlaying(false);
            return 0; // Loop or stop
          }
        });
      }, playSpeed * 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, playSpeed, activeSlides.length]);

  // Monitor slide change to update narration if active
  useEffect(() => {
    if (isNaratting) {
      // Re-trigger narration on new slide text
      window.speechSynthesis.cancel();
      const utterText = `${currentSlide.title}. ${currentSlide.subtitle}. ${currentSlide.text}. ${currentSlide.bulletPoints.join(". ")}`;
      const utterance = new SpeechSynthesisUtterance(utterText);
      utterance.lang = "pt-BR";
      utterance.rate = 1.05;
      utterance.onend = () => setIsNaratting(false);
      utterance.onerror = () => setIsNaratting(false);
      window.speechSynthesis.speak(utterance);
    }
  }, [currentSlideIndex, languageStyle]);

  const handleNext = () => {
    if (currentSlideIndex < activeSlides.length - 1) {
      synther.playTick();
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else {
      synther.playSuccess();
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      synther.playTick();
      setCurrentSlideIndex(currentSlideIndex - 1);
    } else {
      synther.playBuzzer();
    }
  };

  const handleJumpToSlide = (idx: number) => {
    synther.playTick();
    setCurrentSlideIndex(idx);
  };

  const handleShare = () => {
    synther.playSuccess();
    setShowShareModal(true);
    setTimeout(() => {
      setShowShareModal(false);
    }, 3800);
  };

  // Keyboard controls handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlideIndex]);

  // Groups slides by category for visual layout mapping
  const introSlides = activeSlides.filter(s => s.category === "introducao");
  const desenvSlides = activeSlides.filter(s => s.category === "desenvolvimento");
  const conclSlides = activeSlides.filter(s => s.category === "conclusao");

  return (
    <div className={`min-h-screen ${t.bg} font-sans flex flex-col justify-between transition-colors duration-500 overflow-x-hidden relative`}>
      {/* Background elements */}
      <div className="absolute inset-0 grid-lines opacity-40 pointer-events-none z-0"></div>
      <div className="absolute -top-20 -right-20 w-[400px] h-[400px] blur-glow pointer-events-none z-0 opacity-40"></div>
      <div className="absolute -bottom-40 -left-20 w-[600px] h-[600px] blur-glow pointer-events-none z-0 opacity-50"></div>

      {/* Top Banner Header */}
      <header className="px-4 py-3.5 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md z-30 sticky top-0 flex items-center justify-between">
        
        {/* Left Title Logo */}
        <div className="flex items-center gap-3 relative z-10 select-none">
          <div className={`w-8.5 h-8.5 rounded-xl ${
            activeTheme === "neon-cyber" ? "bg-cyan-500 text-zinc-950" :
            activeTheme === "cosmic-purple" ? "bg-purple-600 text-purple-50" :
            activeTheme === "emerald-bio" ? "bg-emerald-500 text-zinc-950" : "bg-zinc-100 text-zinc-950"
          } flex items-center justify-center font-black italic text-sm shadow-md transition-colors duration-300`}>
            S
          </div>
          <div>
            <h1 className="font-display font-bold text-xs md:text-sm tracking-[0.16em] uppercase text-zinc-105 flex items-center gap-1.5 leading-none">
              CyberSlide <span className="text-[8px] bg-red-500/10 border border-red-500/20 text-red-550 px-1.5 py-0.5 rounded font-mono uppercase tracking-normal">EDU</span>
            </h1>
            <p className="text-[9.5px] text-zinc-500 font-mono tracking-wider uppercase mt-1">
              Letramento Transmídia • Slide {String(currentSlideIndex + 1).padStart(2, '0')}
            </p>
          </div>
        </div>

        {/* Global Nav Settings */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {/* Style Selector (Teen vs Formal) */}
          <div className="flex bg-zinc-905 border border-zinc-800 rounded-lg p-0.5 text-[10px] font-bold">
            <button
              onClick={() => { synther.playTick(); setLanguageStyle("teen"); }}
              className={`px-2.5 py-1.5 rounded-md transition-all ${
                languageStyle === "teen"
                  ? "bg-cyan-500 text-zinc-950"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              🙋 Jovem (Teens)
            </button>
            <button
              onClick={() => { synther.playTick(); setLanguageStyle("scholarly"); }}
              className={`px-2.5 py-1.5 rounded-md transition-all ${
                languageStyle === "scholarly"
                  ? "bg-purple-600 text-purple-50"
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              🎓 Acadêmico
            </button>
          </div>

          {/* Sound Tick Toggle */}
          <button
            onClick={() => setIsSoundOn(!isSoundOn)}
            className="p-2 border border-zinc-800 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-colors text-zinc-400"
            title={isSoundOn ? "Mudar Efeitos Globais" : "Ativar Ondas Sonoras"}
          >
            {isSoundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* TTS Narration Readout */}
          <button
            onClick={handleToggleNarration}
            className={`p-2 border rounded-xl transition-all ${
              isNaratting
                ? "bg-rose-500/20 border-rose-500 text-rose-400 animate-pulse"
                : "border-zinc-850 hover:border-zinc-700 hover:bg-zinc-900 text-zinc-400"
            }`}
            title="Narrar Slides em voz alta"
          >
            <Speech className="w-4 h-4" />
          </button>

          {/* Configuration Trigger Drawer */}
          <button
            onClick={() => { synther.playTick(); setIsSidebarOpen(!isSidebarOpen); }}
            className={`p-2 border rounded-xl transition-colors ${
              isSidebarOpen ? "bg-zinc-800 text-zinc-50 border-zinc-700" : "border-zinc-850 text-zinc-400 hover:bg-zinc-900"
            }`}
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Structural Dashboard Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-5 flex flex-col justify-center items-stretch relative">

        {/* CENTER SLIDE BOARD - Dynamic, fully responsive viewport container */}
        <div className="flex-1 flex flex-col justify-between w-full">
          
          {/* Timeline continuous index dots */}
          <div className="flex items-center justify-center gap-1 md:gap-2 mb-4">
            {activeSlides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => handleJumpToSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlideIndex === idx
                    ? "w-8 bg-cyan-400"
                    : "w-2.5 bg-zinc-800 hover:bg-zinc-700"
                }`}
                title={s.title}
              />
            ))}
          </div>

          {/* Active slide container card with transitions */}
          <div className={`flex-1 p-6 md:p-10 rounded-[40px] border ${t.cardBg} ${t.glowColor} shadow-2xl flex flex-col justify-between min-h-[540px] md:min-h-[585px] relative overflow-hidden transition-all duration-300`}>
            
            {/* Large editorial framing numeral watermark */}
            <div className="absolute right-6 top-6 text-[180px] font-black opacity-[0.03] select-none pointer-events-none tracking-tighter leading-none font-sans z-0">
              {String(currentSlideIndex + 1).padStart(2, "0")}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlideIndex}
                initial={{ opacity: 0, x: 25, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -25, scale: 0.98 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch flex-1 relative z-10"
              >
                {/* Visual / Interactive Block (Left column on large, top on small) */}
                <div className="xl:col-span-5 flex flex-col justify-center order-1 xl:order-2 h-full min-h-[240px]">
                  
                  {/* Dynamic integration router */}
                  {currentSlide.widgetType ? (
                    <div className="w-full h-full flex items-center justify-center">
                      {currentSlide.widgetType === "chat_simulator" && <ChatSimulator />}
                      {currentSlide.widgetType === "laser_sim" && <LaserSimulator />}
                      {currentSlide.widgetType === "waiter_sim" && <WaiterSimulator />}
                      {currentSlide.widgetType === "silence_sim" && <SilenceSimulator />}
                      {currentSlide.widgetType === "quiz" && <LearningQuiz />}
                      {currentSlide.widgetType === "sources" && <SourcesListing />}
                    </div>
                  ) : currentSlide.imageUrl ? (
                    <div className="w-full aspect-[4/3] rounded-[32px] overflow-hidden border border-white/10 relative group bg-[#0A0A0B] shadow-2xl">
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] to-transparent opacity-65 z-10"></div>
                      <motion.img
                        src={currentSlide.imageUrl}
                        alt={currentSlide.title}
                        className="w-full h-full object-cover select-none"
                        referrerPolicy="no-referrer"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 5 }}
                      />
                      <span className="absolute bottom-4 left-4 text-[9px] font-mono font-bold bg-[#0A0A0B]/85 border border-white/10 px-3 py-1 rounded-full text-violet-400 z-20 tracking-widest uppercase">
                        {currentSlide.category} // CONVERSÃO VISUAL
                      </span>
                    </div>
                  ) : (
                    <div className="w-full aspect-[4/3] rounded-[32px] border border-dashed border-white/10 flex flex-col gap-2.5 items-center justify-center text-center p-6 bg-white/[0.02]">
                      <Zap className="w-8 h-8 text-neutral-550 animate-pulse" />
                      <p className="text-xs text-zinc-350 font-bold uppercase tracking-wider">Foco No Texto Principal</p>
                      <p className="text-[10px] text-zinc-500 leading-relaxed max-w-xs font-mono">
                        Visualize as ideias chave descritas na coluna de anotações ao lado.
                      </p>
                    </div>
                  )}

                </div>

                {/* Text Block Panel (Right column on large, bottom on small) */}
                <div className="xl:col-span-7 flex flex-col justify-between order-2 xl:order-1 space-y-5">
                  
                  {/* Category Rail Head */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-tighter border-l-2 border-violet-500 pl-3 font-bold text-violet-500">
                        Módulo 0{currentSlide.category === "introducao" ? 1 : currentSlide.category === "desenvolvimento" ? 2 : 3}: {currentSlide.category.toUpperCase()}
                      </span>
                      <span className="text-[10px] font-mono text-zinc-550">• Frame {currentSlide.id} de {activeSlides.length}</span>
                    </div>

                    <h2 className="font-display font-black text-3xl md:text-5xl leading-[0.95] tracking-tighter text-white">
                      {renderEditorialTitle(currentSlide.title)}
                    </h2>
                    
                    <p className="font-serif-italic text-lg md:text-xl text-violet-400/95 italic font-medium tracking-wide mt-1 leading-relaxed">
                      "{currentSlide.subtitle}"
                    </p>
                  </div>

                  {/* Body Casual Text with vertical editorial gradient lines */}
                  <div className="flex gap-4 md:gap-6 items-stretch my-1">
                    <div className={`w-[3px] shrink-0 bg-gradient-to-b ${
                      activeTheme === "neon-cyber" ? "from-cyan-500" :
                      activeTheme === "cosmic-purple" ? "from-purple-500" :
                      activeTheme === "emerald-bio" ? "from-emerald-500" : "from-zinc-400"
                    } to-transparent rounded-full opacity-60 mt-1`}></div>
                    
                    <div className="space-y-4 flex-1 text-xs md:text-sm leading-relaxed text-zinc-300">
                      <p className="hover:text-zinc-150 transition-colors font-sans text-slate-300 font-light text-sm md:text-[14.5px] leading-relaxed">
                        {currentSlide.text}
                      </p>

                      {/* Bullet metadata list */}
                      <div className="space-y-2 pt-1">
                        <p className="text-[9px] font-bold text-zinc-500 font-mono uppercase tracking-widest leading-none">// DESTAQUES COGNITIVOS</p>
                        <ul className="grid grid-cols-1 gap-1.5 pl-0.5 text-xs">
                          {currentSlide.bulletPoints.map((bullet, k) => (
                            <li key={k} className="flex items-start gap-2 text-zinc-400 hover:text-zinc-200 transition-colors">
                              <span className={`text-[11px] leading-none select-none mt-1 ${
                                activeTheme === "neon-cyber" ? "text-cyan-400" :
                                activeTheme === "cosmic-purple" ? "text-purple-400" :
                                activeTheme === "emerald-bio" ? "text-emerald-400" : "text-zinc-350"
                              }`}>⚡</span>
                              <span className="font-sans font-light text-slate-300 leading-normal">{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Custom footnote */}
                  <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-zinc-550 uppercase">Voz / Retórica:</span>
                      <span className="text-[10px] font-bold text-zinc-400 font-mono tracking-widest uppercase">
                        [{languageStyle === "teen" ? "⚡ Teen Pop" : "🎓 Academia"}]
                      </span>
                    </div>
                    {currentSlideIndex === activeSlides.length - 1 && (
                      <span className="text-[9px] font-mono bg-violet-500/10 border border-violet-500/20 text-violet-400 px-2 py-0.5 rounded uppercase font-bold animate-pulse">
                        Final do Módulo
                      </span>
                    )}
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

          </div>

          {/* Player controls deck */}
          <div className="mt-5 p-3.5 bg-zinc-950/80 border border-zinc-900 rounded-2xl flex items-center justify-between gap-4 font-mono text-[11px]">
            <div className="flex items-center gap-1.5">
              <button
                onClick={handlePrev}
                disabled={currentSlideIndex === 0}
                className="p-2 border border-zinc-850 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-300 rounded-xl transition-all"
                title="Slide Anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <span className="text-zinc-400 font-bold px-1 select-none">
                {currentSlideIndex + 1} / {activeSlides.length}
              </span>

              <button
                onClick={handleNext}
                disabled={currentSlideIndex === activeSlides.length - 1}
                className="p-2 border border-zinc-850 bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-300 rounded-xl transition-all"
                title="Próximo Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Play/Pause Autoplayer controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => { synther.playTick(); setIsPlaying(!isPlaying); }}
                className={`px-3 py-1.5 rounded-xl border font-bold flex items-center gap-1.5 transition-all text-xs ${
                  isPlaying
                    ? "bg-red-500/10 border-red-500 text-red-400"
                    : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-800"
                }`}
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" /> Pausar Autoplay
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-cyan-400" /> Iniciar Autoplay ({playSpeed}s)
                  </>
                )}
              </button>
            </div>

            {/* Share / Presentation Tool */}
            <div>
              <button
                onClick={handleShare}
                className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 hover:text-cyan-400 transition-all font-bold rounded-xl text-xs flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" /> Compartilhar Deck
              </button>
            </div>
          </div>

        </div>

        {/* SIDEBAR OVERLAY - Settings and design customized panel */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0, x: 280 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 280 }}
              className="w-full lg:w-72 bg-zinc-950 border-l border-zinc-900 p-5 rounded-l-2xl absolute lg:relative right-0 top-0 bottom-0 h-full z-45 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
                  <span className="text-xs font-bold text-zinc-400 font-mono tracking-widest uppercase">Tema & Configs</span>
                  <button
                    onClick={() => setIsSidebarOpen(false)}
                    className="text-xs text-zinc-650 hover:text-zinc-200"
                  >
                    Fechar ✕
                  </button>
                </div>

                {/* Sub-config 1: Visual Theme Styles */}
                <div className="space-y-2.5">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide font-mono">🎨 Pele do Visual:</p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { synther.playTick(); setActiveTheme("neon-cyber"); }}
                      className={`p-2 rounded-xl text-left border text-[11px] font-bold transition-all ${
                        activeTheme === "neon-cyber"
                          ? "bg-cyan-950/20 border-cyan-500 text-cyan-330"
                          : "bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-700"
                      }`}
                    >
                      <p>💻 Neon Cyber</p>
                    </button>
                    <button
                      onClick={() => { synther.playTick(); setActiveTheme("slate-minimal"); }}
                      className={`p-2 rounded-xl text-left border text-[11px] font-bold transition-all ${
                        activeTheme === "slate-minimal"
                          ? "bg-zinc-800/40 border-zinc-500 text-zinc-200"
                          : "bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-700"
                      }`}
                    >
                      <p>🖋️ Slate Grid</p>
                    </button>
                    <button
                      onClick={() => { synther.playTick(); setActiveTheme("cosmic-purple"); }}
                      className={`p-2 rounded-xl text-left border text-[11px] font-bold transition-all ${
                        activeTheme === "cosmic-purple"
                          ? "bg-purple-950/30 border-purple-500 text-purple-300"
                          : "bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-700"
                      }`}
                    >
                      <p>🌌 Cosmic Void</p>
                    </button>
                    <button
                      onClick={() => { synther.playTick(); setActiveTheme("emerald-bio"); }}
                      className={`p-2 rounded-xl text-left border text-[11px] font-bold transition-all ${
                        activeTheme === "emerald-bio"
                          ? "bg-emerald-950/20 border-emerald-500 text-emerald-300"
                          : "bg-zinc-900 border-zinc-850 text-zinc-400 hover:border-zinc-700"
                      }`}
                    >
                      <p>🌿 Emerald Moss</p>
                    </button>
                  </div>
                </div>

                {/* Sub-config 2: Playback seconds timer */}
                <div className="space-y-2.5">
                  <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wide font-mono">⏱️ Intervalo Autoplay:</p>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={4}
                      max={15}
                      className="w-full accent-cyan-400 bg-zinc-900 h-1.5 rounded"
                      value={playSpeed}
                      onChange={(e) => setPlaySpeed(Number(e.target.value))}
                    />
                    <span className="text-xs text-zinc-200 font-bold shrink-0">{playSpeed} Seg</span>
                  </div>
                  <p className="text-[9px] text-zinc-650 leading-relaxed font-sans mt-1">
                    Velocidade de transição automática quando o slide player estiver tocando.
                  </p>
                </div>

                {/* Keyboard reference guide */}
                <div className="space-y-2.5 bg-zinc-900/60 p-3 rounded-xl border border-zinc-850 text-[10px] leading-relaxed">
                  <p className="font-bold text-zinc-400 uppercase tracking-wide font-mono">⌨️ Teclas de Atalho:</p>
                  <ul className="space-y-1.5 text-zinc-500 font-sans">
                    <li><b>[ Barra de Espaço ]</b> - Inicia ou pausa autoplay</li>
                    <li><b>[ Seta Direita ]</b> - Avança para próximo frame</li>
                    <li><b>[ Seta Esquerda ]</b> - Volta para frame anterior</li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-zinc-900 pt-3 text-[10.5px] text-zinc-600 font-sans leading-relaxed text-center">
                Feito para fins educacionais • Ative a cidadania no bolso sempre.
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* Slide presentation footer */}
      <footer className="bg-zinc-950 px-4 py-3 border-t border-zinc-900 text-center text-[10.5px] text-zinc-600 font-mono flex flex-col md:flex-row items-center justify-between gap-2.5 z-20">
        <div>
          Trabalho sobre Cyberbullying, Polarização e Algoritmo • Brasil, 2026.
        </div>
        <div>
          Baseado na Lei Federal de Proteção Digital <b>nº 14.811/2024</b>.
        </div>
      </footer>

      {/* Share Toast Modal Success Alerts */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed bottom-14 right-5 bg-emerald-600 text-zinc-950 border border-emerald-400 p-4 rounded-xl z-50 shadow-lg text-xs leading-relaxed max-w-sm flex gap-3 shadow-emerald-950/20"
          >
            <div className="text-xl shrink-0">🔗</div>
            <div>
              <p className="font-bold mb-0.5 text-zinc-950">Link do Slide Copiado!</p>
              <p className="text-zinc-900 text-[11px]">Seu link de apresentação foi gerado e copiado para a área de transferência. Compartilhe com os professores!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
