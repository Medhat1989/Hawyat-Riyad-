import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, ArrowRight, ArrowLeft } from 'lucide-react';

interface WelcomeScreenProps {
  onEnter: () => void;
  currentLang: 'ar' | 'en';
  onLanguageChange?: (lang: 'ar' | 'en') => void;
}

export default function WelcomeScreen({ onEnter, currentLang, onLanguageChange }: WelcomeScreenProps) {
  const [isExiting, setIsExiting] = useState(false);
  const [hoveredCircle, setHoveredCircle] = useState(false);

  const handleEnterClick = () => {
    setIsExiting(true);
    // Let the exit cinematic animation complete beautifully
    setTimeout(() => {
      onEnter();
    }, 600);
  };

  // Translations specifically for the welcome screen experience
  const welcomeT = {
    en: {
      headline: "Hawyat Logistics",
      tagline: "Unlocking Next-Generation Smart Container Solutions",
      subTagline: "Seamless maritime shipping, container booking, and end-to-end cargo logistics with industry-grade precision.",
      ctaButton: "Enter Platform",
      badge: "INTELLIGENT TRANSPORT",
      footerNote: "TRUSTED BY 10,000+ LOGISTICS PARTNERS WORLDWIDE",
      langLabel: "العربية",
    },
    ar: {
      headline: "الإنجازات السهلة",
      tagline: "آفاق جديدة للحلول الذكية في نقل وإدارة الحاويات",
      subTagline: "شحن بحري سلس، حجز فوري للحاويات، وإدارة سلسلة الإمداد والخدمات اللوجستية بأعلى مستويات الدقة والاحترافية.",
      ctaButton: "دخول المنصة",
      badge: "",
      footerNote: "شريكك اللوجستي الموثوق لأكثر من ١٠,٠٠٠ محطة عالمية",
      langLabel: "English",
    }
  };

  const activeT = welcomeT[currentLang];

  return (
    <motion.div
      id="welcome-premium-root"
      initial={{ opacity: 1 }}
      animate={isExiting ? { opacity: 0, scale: 1.03 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#fbfbfd] text-slate-900 overflow-hidden select-none font-sans"
    >
      {/* Dynamic Grid Background representing shipping coordinates & supply patterns */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

      {/* Decorative Interactive Focus Light Waves */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#0071e3]/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-15%] right-[-10%] w-[60%] h-[60%] bg-[#5bc0be]/6 rounded-full blur-[160px] pointer-events-none" />

      {/* 1. Header Area: Language Switcher and Subtle Regulatory Badge */}
      <div className="w-full px-6 md:px-12 py-6 flex items-center justify-between z-20 relative">
        {activeT.badge ? (
          <div id="welcome-brand-badge" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 border border-slate-200/60 shadow-[0_2px_12px_rgba(0,0,0,0.02)] backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-semibold text-slate-700 tracking-wider uppercase font-mono">
              {activeT.badge}
            </span>
          </div>
        ) : (
          <div />
        )}

        {/* Pill-styled Interactive Language Toggle Button */}
        {onLanguageChange && (
          <button
            id="welcome-lang-toggle"
            onClick={() => onLanguageChange(currentLang === 'ar' ? 'en' : 'ar')}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full bg-white/90 border border-slate-200/80 shadow-[0_4px_16px_rgba(0,0,0,0.04)] backdrop-blur-lg hover:border-slate-300 hover:shadow-[0_6px_20px_rgba(0,0,0,0.06)] active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer text-[#0071e3]"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{activeT.langLabel}</span>
          </button>
        )}
      </div>

      {/* 2. Central Hero Interactive Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 max-w-4xl mx-auto w-full z-10 relative">
        <div className="flex flex-col items-center gap-8 md:gap-11 text-center w-full">
          
          {/* Concentric Rotating Logistics Rings behind Logo */}
          <div className="relative flex items-center justify-center w-64 h-64 md:w-72 md:h-72">
            
            {/* Outer dotted tracking orbit ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border-2 border-dashed border-[#0071e3]/10"
            />
            
            {/* Middle shipping status trail line */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-[15%] rounded-full border border-slate-200/80 shadow-[inset_0_4px_12px_rgba(0,113,227,0.02)]"
            />

            {/* Pulsing Aura backlighting glow */}
            <div className={`absolute inset-[25%] rounded-full bg-gradient-to-tr from-[#0071e3]/5 to-[#5bc0be]/5 transition-all duration-500 blur-xl ${hoveredCircle ? 'scale-125 opacity-100' : 'scale-100 opacity-60'}`} />

            {/* Core Interactive Logo Anchor */}
            <motion.div
              id="welcome-logo-interactive"
              onClick={handleEnterClick}
              onMouseEnter={() => setHoveredCircle(true)}
              onMouseLeave={() => setHoveredCircle(false)}
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{ scale: 0.94 }}
              animate={{
                y: [0, -4, 0],
              }}
              transition={{
                y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                scale: { type: "spring", stiffness: 260, damping: 20 }
              }}
              className="relative w-44 h-44 md:w-52 md:h-52 z-10 flex items-center justify-center cursor-pointer transition-all duration-300 selection:bg-transparent"
            >
              {/* Gloss highlight hover helper overlay */}
              <div className={`absolute inset-0 rounded-full bg-[#0071e3]/[0.015] border-2 border-[#0071e3]/0 group hover:border-[#0071e3]/10 transition-all duration-300 ${hoveredCircle ? 'scale-110 shadow-[0_24px_50px_rgba(0,113,227,0.12)] bg-white/40' : 'scale-100'}`} />
              
              <img
                src="https://i.ibb.co/RTx4D8bt/4-removebg-preview.png"
                alt="Hawyat Logo"
                className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.03)]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>

          {/* Core Content Typography & Language Flow Wrapper */}
          <div className="flex flex-col items-center gap-4 max-w-2xl">
            {/* Main Interactive Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className={`text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 transition-colors duration-300 font-sans ${currentLang === 'ar' ? 'font-sans' : ''}`}
            >
              {activeT.headline}
            </motion.h1>

            {/* Explanatory Subtext describing Hawyat container services */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8 }}
              className="text-base md:text-lg font-medium text-slate-800 leading-relaxed tracking-normal max-w-xl font-sans"
            >
              {activeT.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 0.6, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="text-xs md:text-sm text-slate-600 max-w-lg leading-relaxed font-sans"
            >
              {activeT.subTagline}
            </motion.p>
          </div>

          {/* Main Cinematic Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="flex flex-col items-center gap-3 relative z-10"
          >
            <button
              onClick={handleEnterClick}
              className="group relative flex items-center justify-center gap-3 min-w-[200px] px-8 py-4 text-sm font-semibold rounded-2xl bg-slate-900 hover:bg-[#0071e3] text-white shadow-[0_12px_32px_rgba(15,23,42,0.12)] hover:shadow-[0_15px_35px_rgba(0,113,227,0.25)] hover:-translate-y-0.5 active:scale-95 transition-all duration-300 pointer-events-auto cursor-pointer"
              aria-label={`${activeT.ctaButton}`}
            >
              <span>{activeT.ctaButton}</span>
              {currentLang === 'ar' ? (
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
              ) : (
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              )}

              {/* High-tech glow overlay line */}
              <div className="absolute inset-x-0 h-[1px] bottom-0 bg-white/25 rounded-b-2xl pointer-events-none" />
            </button>

            {/* Glowing guide beacon */}
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[#0071e3]"
            />
          </motion.div>
        </div>
      </div>

      {/* 3. Subtle Footer Branding Signature */}
      <div className="w-full text-center py-8 z-10 relative">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-[9px] tracking-widest text-[#86868b] font-mono font-medium uppercase px-4"
        >
          {activeT.footerNote}
        </motion.p>
      </div>
    </motion.div>
  );
}
