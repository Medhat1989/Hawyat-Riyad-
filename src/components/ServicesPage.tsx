import React, { useState } from 'react';
import { Language } from '../types';
import { TRANSLATIONS, DUMPSTER_SIZES } from '../data';
import { formatArabicNumber } from '../utils';
import { Layers, Volume2, Award, Clipboard, ShieldAlert, Sparkles, Scale, Heart } from 'lucide-react';

interface ServicesPageProps {
  currentLang: Language;
  onSelectContainer: (sizeId: string) => void;
}

export default function ServicesPage({ currentLang, onSelectContainer }: ServicesPageProps) {
  const t = TRANSLATIONS[currentLang];
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(2); // default to 20yd

  const activeDemoSize = DUMPSTER_SIZES[selectedSizeIndex];

  return (
    <main id="services-page-wrapper" className="min-h-screen pt-32 pb-24 bg-[#f5f5f7] relative overflow-hidden">
      {/* Gloss background lighting */}
      <div className="absolute top-[100px] right-[-100px] w-[500px] h-[500px] bg-brand-blue opacity-10 rounded-full blur-[110px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-brand-skyblue opacity-12 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10">
            <Layers className="w-3.5 h-3.5" />
            {currentLang === 'en' ? 'RIYADH COMPLIANT DISPATCHING' : 'التوصيل المعتمد لبلدية الرياض'}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3 font-sans">
            {t.ourFleet}
          </h1>
          <p className="text-sm md:text-base text-brand-gray leading-relaxed mt-3 font-sans">
            {t.fleetDesc}
          </p>
        </div>

        {/* Dynamic Relative Volumetric Simulator Slider (Apple fluid aesthetic) */}
        <div id="volume-simulator-panel" className="mb-20 bg-white/70 border border-white/50 p-6 md:p-8 rounded-[32px] shadow-2xl shadow-black/5 backdrop-blur-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-black/5 pb-5 mb-5">
            <div>
              <h3 className="text-base font-bold text-brand-dark flex items-center gap-2">
                <Scale className="w-5 h-5 text-brand-blue" />
                {currentLang === 'en' ? 'Container Interactive Volume Simulator' : 'مجسّم مقارنة أحجام الحاويات التفاعلي'}
              </h3>
              <p className="text-xs text-brand-gray mt-0.5 font-sans">
                {currentLang === 'en' ? 'Slide or tap to visual-check the volumetric ratios inside Riyadh neighborhoods.' : 'اسحب أو اضغط لمقارنة الأحجام النسبية للحاويات بالموقع.'}
              </p>
            </div>

            {/* Slider controller */}
            <div className="flex gap-1.5 bg-neutral-200/50 p-1 rounded-full border border-white/30 backdrop-blur-md">
              {DUMPSTER_SIZES.map((size, index) => (
                <button
                  key={size.id}
                  onClick={() => setSelectedSizeIndex(index)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
                    selectedSizeIndex === index
                      ? 'bg-brand-blue text-white shadow-lg shadow-brand-blue/20'
                      : 'text-brand-dark hover:text-brand-blue hover:bg-white/40'
                  }`}
                >
                  {size.sizeYard}Yd
                </button>
              ))}
            </div>
          </div>

          {/* Graphical Representation Box (Aesthetic bars that change size smoothly) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 flex flex-col justify-center bg-white/40 p-6 rounded-2xl border border-white/50 min-h-48 relative">
              
              {/* Scale Background */}
              <div className="absolute inset-x-6 top-8 bottom-6 flex justify-between opacity-[0.03] select-none pointer-events-none font-mono text-[9px]">
                <div className="border-l border-brand-dark h-full">0m</div>
                <div className="border-l border-brand-dark h-full">2m</div>
                <div className="border-l border-brand-dark h-full">4m</div>
                <div className="border-l border-brand-dark h-full">6m</div>
              </div>

              {/* Changing Container Size Box Graphic with Apple Glass Highlight */}
              <div className="relative z-10 flex flex-col items-center">
                <span className="text-[10px] font-semibold text-brand-gray font-mono mb-2">
                  {currentLang === 'en' ? 'ESTIMATED SCALE MODEL TO SCALE' : 'مجسّم نسبي تقريبي للأبعاد'}
                </span>
                <div
                  className="bg-brand-blue/15 border border-brand-blue/35 rounded-2xl relative transition-all duration-500 flex items-center justify-center p-4 overflow-hidden shadow-sm"
                  style={{
                    width: `${Math.max(40, (activeDemoSize.sizeYard / 40) * 100)}%`,
                    height: `${Math.max(60, (activeDemoSize.sizeYard / 40) * 120 + 40)}px`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-white/40 to-transparent pointer-events-none" />
                  <div className="text-center font-sans">
                    <span className="text-2xl font-bold text-brand-blue leading-none block">
                      {formatArabicNumber(activeDemoSize.sizeYard, currentLang)}
                    </span>
                    <span className="text-[9px] font-extrabold text-[#5ac8fa] tracking-wider font-mono block uppercase">
                      {currentLang === 'en' ? 'Cubic Yards' : 'ياردة مكعبة'}
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick specifications breakdown */}
            <div className="md:col-span-5 flex flex-col gap-4 font-sans text-xs">
              <div className="flex flex-col gap-1 border-b border-black/5 pb-2">
                <span className="text-brand-gray">{t.dimensions}:</span>
                <span className="text-brand-dark font-bold font-mono text-sm">
                  {currentLang === 'en' ? activeDemoSize.dimensionsEn : activeDemoSize.dimensionsAr}
                </span>
              </div>
              <div className="flex flex-col gap-1 border-b border-black/5 pb-2">
                <span className="text-brand-gray">{t.capacity}:</span>
                <span className="text-brand-dark font-bold text-sm">
                  {currentLang === 'en' ? activeDemoSize.capacityEn : activeDemoSize.capacityAr}
                </span>
              </div>
              <div className="flex flex-col gap-1 pb-1">
                <span className="text-brand-gray">{t.suitableFor}:</span>
                <span className="text-brand-dark font-bold text-sm">
                  {currentLang === 'en' ? activeDemoSize.bestForEn : activeDemoSize.bestForAr}
                </span>
              </div>

              <button
                onClick={() => onSelectContainer(activeDemoSize.id)}
                className="w-full mt-2 py-3.5 rounded-full text-xs font-bold text-white bg-brand-blue hover:bg-brand-blue/95 transition-all shadow-lg shadow-brand-blue/20"
              >
                {t.rentNow} - {formatArabicNumber(activeDemoSize.priceEstimate, currentLang)} {t.sar}
              </button>
            </div>
          </div>
        </div>

        {/* Large Static Fleet Grid of Container Cards */}
        <div id="fleet-showcase-grid" className="flex justify-center max-w-md mx-auto">
          {DUMPSTER_SIZES.filter((size) => size.id === '12yd').map((size) => (
            <div
              key={size.id}
              id={`service-card-${size.id}`}
              className="w-full bg-white/70 border border-white/50 rounded-[32px] overflow-hidden shadow-2xl shadow-black/5 backdrop-blur-2xl hover:shadow-[0_20px_48px_rgba(0,0,0,0.08)] transition-all duration-350 flex flex-col justify-between group"
            >
              
              {/* Header Visual with Liquid Overlay */}
              <div className="h-52 w-full overflow-hidden relative border-b border-white/30">
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent z-10" />
                <img
                  src="https://i.ibb.co/sd46Tykg/o5.jpg"
                  alt={`${size.sizeYard} Yards container image`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 right-4 inline-flex px-3.5 py-1.5 rounded-xl bg-brand-dark/90 backdrop-blur-md text-xs font-bold text-rose-50 shadow-md">
                  {size.sizeYard} {currentLang === 'en' ? 'CY' : 'ياردة'}
                </span>
              </div>

              {/* Body details */}
              <div className="p-6 flex-1 flex flex-col justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold text-brand-dark font-sans group-hover:text-brand-blue transition">
                    {size.sizeYard} {currentLang === 'en' ? 'Cubic Yard Container' : 'ياردة - حاوية أنقاض وبناء'}
                  </h3>

                  <div className="grid grid-cols-2 gap-3 mt-4 text-[11px] border-b border-black/5 pb-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-brand-gray font-sans">{t.dimensions}:</span>
                      <span className="font-bold text-brand-dark font-mono">
                        {currentLang === 'en' ? size.dimensionsEn : size.dimensionsAr}
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-brand-gray font-sans">
                        {currentLang === 'en' ? 'Base Quote' : 'السعر التقريبي'}
                      </span>
                      <span className="font-bold text-brand-blue font-mono">
                        {formatArabicNumber(size.priceEstimate, currentLang)} {t.sar}
                      </span>
                    </div>
                  </div>

                  {/* Bullet points summary for each size */}
                  <ul className="flex flex-col gap-2 mt-4 text-xs text-brand-gray font-sans list-inside">
                    <li className="flex items-start gap-1.5 leading-relaxed">
                      <span className="text-brand-blue font-bold shrink-0 mt-0.5">✓</span>
                      <span>{currentLang === 'en' ? size.capacityEn : size.capacityAr}</span>
                    </li>
                    <li className="flex items-start gap-1.5 leading-relaxed">
                      <span className="text-brand-blue font-bold shrink-0 mt-0.5">✓</span>
                      <span>{currentLang === 'en' ? size.bestForEn : size.bestForAr}</span>
                    </li>
                  </ul>
                </div>

                <button
                  id={`rent-${size.id}`}
                  onClick={() => onSelectContainer(size.id)}
                  className="w-full py-3 rounded-full text-xs font-bold text-white bg-brand-dark hover:bg-black transition-all shadow-md"
                >
                  {t.rentNow}
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Regulatory & Safety Warnings section */}
        <div id="service-notices-warnings" className="mt-16 bg-red-500/10 border border-red-500/20 p-6 rounded-[24px] backdrop-blur-md flex flex-col md:flex-row gap-5 items-start">
          <div className="p-3 bg-red-500/10 text-red-600 rounded-xl shrink-0">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-red-900 flex items-center gap-1.5">
              {currentLang === 'en' ? 'Riyadh Municipal Logistical Compliance Warn' : 'إشعار الامتثال للشؤون البلدية بالرياض'}
            </h4>
            <p className="text-xs text-red-800/80 leading-relaxed mt-1 font-sans">
              {t.heavyLoadWarning} {currentLang === 'en' 
                ? 'Under Saudi municipal building code guidelines, container drop locations must not obstruct public fire hydrants. Our drivers coordinate placement safely on designated wooden backing to prevent heavy-load pavement cracks.' 
                : 'بموجب أنظمة بلديات أمانة الرياض، يلزم وضع الحاوية بمكان مكشوف لا يمنع صنبور مكافحة الحريق أو يشل حركة السير. وتضمن سياسات "Hawyat" وضع ألواح خشبية لامتصاص الضغوط من الأرصفة.'}
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}
