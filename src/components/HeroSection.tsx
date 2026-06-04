import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { Box, Timer, Star, CheckCircle2, ChevronRight, ArrowUpRight } from 'lucide-react';
import { formatArabicNumber } from '../utils';

interface AnimatedCounterProps {
  val: number;
  duration?: number;
  currentLang: Language;
  suffix?: string;
  isDecimal?: boolean;
}

function AnimatedCounter({ val, duration = 1500, currentLang, suffix = '', isDecimal = false }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let startTime: number | null = null;
          
          const step = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            
            setCount(progress * val);
            
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [val, duration]);

  let displayValue = '';
  if (isDecimal) {
    displayValue = formatArabicNumber(parseFloat(count.toFixed(1)), currentLang);
  } else {
    displayValue = formatArabicNumber(Math.floor(count), currentLang);
  }

  if (Math.abs(count - val) < 0.05 || count >= val) {
    displayValue = formatArabicNumber(val, currentLang);
  }

  return (
    <span ref={elementRef}>
      {displayValue}
      {suffix}
    </span>
  );
}

interface HeroSectionProps {
  currentLang: Language;
  onOpenBookingModal: () => void;
  onNavigate: (page: 'services' | 'about' | 'contact') => void;
}

export default function HeroSection({ currentLang, onOpenBookingModal, onNavigate }: HeroSectionProps) {
  const t = TRANSLATIONS[currentLang];

  return (
    <section id="hero-hero" className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#f5f5f7]">
      
      {/* Frosted Glass Custom Ambient Spheres */}
      <div className="absolute top-[-50px] right-[-100px] w-[500px] h-[500px] bg-brand-blue opacity-10 rounded-full blur-[110px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-brand-skyblue opacity-12 rounded-full blur-[110px] pointer-events-none" />
      
      {/* Tiny floating geometric glossy containers to evoke the brand theme */}
      <div className="absolute top-1/4 right-1/10 w-24 h-24 bg-white/40 border border-white/60 rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.03)] backdrop-blur-xl transform rotate-12 hidden md:block">
        <div className="absolute top-2 left-2 w-3 h-3 rounded-full bg-brand-blue/25" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10 items-center">
        
        {/* Text Section */}
        <div className="lg:col-span-7 flex flex-col gap-6 text-center lg:text-left">
          
          <div className="flex justify-center lg:justify-start">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10">
              <span className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
              {currentLang === 'en' ? 'RIYADH LARGEST CARRIER' : 'أكبر ناقل معتمد بالرياض'}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-brand-dark tracking-tight leading-[1.05] font-sans">
            {currentLang === 'en' ? (
              <>
                Smarter Waste <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-skyblue">
                  Logistics Management.
                </span>
              </>
            ) : (
              <>
                عصر جديد من <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-brand-skyblue">
                  لوجستيات نقل الأنقاض.
                </span>
              </>
            )}
          </h1>

          <p className="text-base md:text-lg text-brand-gray px-2 lg:px-0 max-w-2xl leading-relaxed font-sans">
            {t.heroDesc}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-4">
            <button
              id="hero-order-cta"
              onClick={onOpenBookingModal}
              className="px-8 py-4 rounded-full text-sm font-bold text-white bg-brand-dark hover:bg-black shadow-xl shadow-black/10 transition-all duration-300 hover:scale-[1.02]"
            >
              {t.orderNow}
            </button>

            <button
              id="hero-services-cta"
              onClick={() => onNavigate('services')}
              className="px-8 py-4 rounded-full text-sm font-bold text-slate-700 bg-white/60 backdrop-blur-md border border-white/50 hover:bg-white shadow-sm transition-all duration-300 flex items-center justify-center gap-2 hover:border-slate-300"
            >
              <span>{currentLang === 'en' ? 'Explore Dumpster Sizes' : 'استعراض مقاسات الحاويات'}</span>
              <ChevronRight className={`w-4 h-4 text-slate-400 ${currentLang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* Core logistics trust points */}
          <div className="flex flex-wrap gap-5 justify-center lg:justify-start text-xs font-semibold text-brand-gray mt-6 pt-5 border-t border-black/5">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-blue" />
              {currentLang === 'en' ? 'No Permit Stress' : 'تخليص التصاريح البلدية'}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-blue" />
              {currentLang === 'en' ? 'Riyadh Vision 2030 Green' : 'التزام بيئي بالتدوير'}
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-brand-blue" />
              {currentLang === 'en' ? 'Pavement Protection Boards' : 'حماية تامة للأرصفة والبلدورات'}
            </span>
          </div>
        </div>

        {/* Parallax Image / Glass Card Showcase Section */}
        <div className="lg:col-span-12 xl:col-span-5 flex justify-center items-center">
          <div className="relative w-full max-w-md">
            
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/10 to-brand-skyblue/10 rounded-3xl blur-2xl transform scale-95" />

            {/* Main Interactive Glass Container Card */}
            <div className="relative bg-white/70 border border-white/50 rounded-[32px] p-6 shadow-2xl shadow-black/5 backdrop-blur-2xl group overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-blue to-brand-skyblue" />
              
              {/* Dynamic glass overlays on bottom left/right */}
              <div className="flex items-center justify-between gap-4">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold text-brand-gray ml-1 block">
                    {currentLang === 'en' ? 'Standard Deployment' : 'النشر اللوجستي'}
                  </span>
                  <div className="flex items-center gap-1 text-brand-dark mt-0.5">
                    <span className="text-sm font-bold font-sans">
                      {currentLang === 'en' ? '1-Hour Priority' : 'خلال ساعة واحدة'}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-brand-blue" />
                  </div>
                </div>

                <button
                  onClick={onOpenBookingModal}
                  className="px-5 py-2 text-xs font-bold text-white bg-brand-blue hover:bg-brand-blue/95 transition-all rounded-full shadow-lg shadow-brand-blue/20"
                >
                  {currentLang === 'en' ? 'Instant Quote' : 'احصل على تسعيرة'}
                </button>
              </div>

            </div>

            {/* Small glass stats tag hanging out on side - Parallax decoration */}
            <div className="absolute -bottom-6 -left-6 bg-white/70 border border-white/50 p-4 rounded-2xl shadow-xl shadow-black/5 backdrop-blur-md flex items-center gap-3 hidden sm:flex transform -rotate-1">
              <div className="w-10 h-10 rounded-xl bg-[#007aff]/10 border border-[#007aff]/20 flex items-center justify-center text-brand-blue shrink-0">
                <Timer className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-base font-extrabold text-brand-dark font-sans leading-tight">
                  {t.statsDelivery}
                </span>
                <span className="text-[9px] font-semibold text-brand-gray font-mono">
                  {currentLang === 'en' ? 'Across All Riyadh' : 'في جميع قطاعات الرياض'}
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Grid of 4 aesthetic Apple glass Stats Counters at bottom */}
      <div id="hero-stats-row" className="max-w-7xl mx-auto px-6 w-full mt-16 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="p-5 rounded-3xl bg-white/50 border border-white/40 shadow-xl shadow-black-[0.01] backdrop-blur-md hover:bg-white/70 transition group text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-[#007aff]/10 text-brand-blue flex items-center justify-center mb-3 mx-auto md:mx-0">
              <Box className="w-4 h-4" />
            </div>
            <span className="text-2xl md:text-3xl font-bold text-brand-dark tracking-tight font-sans block">
              <AnimatedCounter val={1200} currentLang={currentLang} suffix="+" />
            </span>
            <span className="text-xs font-semibold text-brand-gray mt-1 block">
              {t.statsActive}
            </span>
          </div>

          <div className="p-5 rounded-3xl bg-white/50 border border-white/40 shadow-xl shadow-black-[0.01] backdrop-blur-md hover:bg-white/70 transition group text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-[#007aff]/10 text-brand-blue flex items-center justify-center mb-3 mx-auto md:mx-0">
              <Timer className="w-4 h-4" />
            </div>
            <span className="text-2xl md:text-3xl font-bold text-brand-dark tracking-tight font-sans block">
              <AnimatedCounter val={1} currentLang={currentLang} suffix={currentLang === 'en' ? ' Hour' : ' ساعة'} />
            </span>
            <span className="text-xs font-semibold text-brand-gray mt-1 block">
              {t.statsDelivery}
            </span>
          </div>

          <div className="p-5 rounded-3xl bg-white/50 border border-white/40 shadow-xl shadow-black-[0.01] backdrop-blur-md hover:bg-white/70 transition group text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-[#007aff]/10 text-brand-blue flex items-center justify-center mb-3 mx-auto md:mx-0">
              <Star className="w-4 h-4 fill-brand-blue text-brand-blue" />
            </div>
            <span className="text-2xl md:text-3xl font-bold text-brand-dark tracking-tight font-sans block">
              <AnimatedCounter val={4.9} currentLang={currentLang} isDecimal suffix={` / ${formatArabicNumber(5, currentLang)}`} />
            </span>
            <span className="text-xs font-semibold text-brand-gray mt-1 block">
              {t.statsRating}
            </span>
          </div>

          <div className="p-5 rounded-3xl bg-white/50 border border-white/40 shadow-xl shadow-black-[0.01] backdrop-blur-md hover:bg-white/70 transition group text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-[#007aff]/10 text-brand-blue flex items-center justify-center mb-3 mx-auto md:mx-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
            <span className="text-2xl md:text-3xl font-bold text-brand-dark tracking-tight font-sans block">
              <AnimatedCounter val={4500} currentLang={currentLang} suffix="+" />
            </span>
            <span className="text-xs font-semibold text-brand-gray mt-1 block">
              {t.statsClients}
            </span>
          </div>
        </div>
      </div>

    </section>
  );
}
