import React from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';
import { Award, Compass, Heart, Zap, Sparkles, Building2, Landmark, Check } from 'lucide-react';

interface AboutPageProps {
  currentLang: Language;
}

export default function AboutPage({ currentLang }: AboutPageProps) {
  const t = TRANSLATIONS[currentLang];

  const values = [
    {
      icon: <Zap className="w-5 h-5 text-brand-blue" />,
      titleEn: '1-Hour Dispatch Velocity',
      titleAr: 'سرعة توصيل نموذجية',
      descEn: 'We operate flatbeds near key Riyadh hubs, ensuring rapid container drop-offs and hassle-free retrieval.',
      descAr: 'ندير ركائز أسطول شاحنات السطحة على محاور الرياض الكبرى لتفوق العمليات الفورية والجمع السريع.',
    },
    {
      icon: <Award className="w-5 h-5 text-[#5ac8fa]" />,
      titleEn: 'Swiss-Watch Reliability',
      titleAr: 'دقة المواعيد كالساعة',
      descEn: 'We respect your scheduling constraints. Our dispatch routing operates with rigorous timing parameters.',
      descAr: 'نحترم مواقيت العمل والمقاولات الخاصة بك بدقة متناهية وجدولة دقيقة ومدروسة كلياً.',
    },
    {
      icon: <Compass className="w-5 h-5 text-brand-blue" />,
      titleEn: 'Saudi Vision 2030 Green',
      titleAr: 'الرياض الخضراء والبيئة',
      descEn: 'Committed to reducing environmental impacts. 45% of collected debris is routed to green sorting stations.',
      descAr: 'نسير على نهج استدامة البيئة ونساهم بفرز ما يصل إلى ٤٥٪ من أطنان النفايات والأنقاض وتوجيهها للتدوير.',
    },
    {
      icon: <Heart className="w-5 h-5 text-[#5ac8fa]" />,
      titleEn: 'Pavement Safety Preserved',
      titleAr: 'حماية كاملة للممتلكات',
      descEn: 'Every setup includes protective buffer planks to shield beautiful floor styling tiles from scrape marks.',
      descAr: 'نزود كافة الحاويات بألواح خشبية عازلة تمنع تماماً تعرض بلاط الأرصفة أو الإنترلوك لأي تجريح.',
    }
  ];

  return (
    <main id="about-page-wrapper" className="min-h-screen pt-32 pb-24 bg-[#f5f5f7] relative overflow-hidden">
      
      {/* Gloss background lighting */}
      <div className="absolute top-[-50px] left-[-100px] w-[500px] h-[500px] bg-brand-blue opacity-10 rounded-full blur-[110px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-brand-skyblue opacity-12 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 font-sans">
        
        {/* Editorial Double Column Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10 mb-3">
              <Building2 className="w-3.5 h-3.5" />
              {currentLang === 'en' ? 'OUR MOVEMENT & IDENTITY' : 'الحركة والهوية اللوجستية'}
            </span>
            <h1 className="text-3xl md:text-5xl font-bold text-brand-dark tracking-tight leading-tight">
              {t.ourMissionTitle}
            </h1>
            <p className="text-sm text-brand-gray mt-6 leading-relaxed">
              {t.aboutParagraph1}
            </p>
            <p className="text-sm text-brand-gray mt-4 leading-relaxed">
              {t.aboutParagraph2}
            </p>
          </div>

          <div className="lg:col-span-6 relative flex justify-center">
            {/* Ambient Image Frame with Apple liquid glass shadow and high contrast overlay */}
            <div className="relative w-full max-w-lg rounded-[32px] overflow-hidden border border-white/50 shadow-2xl shadow-black/5 backdrop-blur-2xl">
              <img
                src="https://i.ibb.co/sd46Tykg/o5.jpg"
                alt="Riyadh Skyline logistics background"
                className="w-full h-80 object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
            </div>
          </div>
        </div>

        {/* Bento Board Core values grid */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-dark tracking-tight">
              {currentLang === 'en' ? 'The Logistics Code we follow' : 'الميثاق العملي الذي نسير بموجبه'}
            </h2>
            <p className="text-xs text-brand-gray mt-1">
              {currentLang === 'en' ? 'Core vectors driving Hawyat Dumpsters Logistics at scale.' : 'ركائز تشغيل أسطول شركة حاويات بالمنطقة الوسطى.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, idx) => (
              <div
                key={idx}
                className="p-6 bg-white/70 border border-white/50 rounded-[32px] shadow-2xl shadow-black/5 backdrop-blur-2xl hover:scale-[1.01] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center mb-4 border border-brand-blue/10">
                  {val.icon}
                </div>
                <h3 className="text-sm font-bold text-brand-dark leading-tight">
                  {currentLang === 'en' ? val.titleEn : val.titleAr}
                </h3>
                <p className="text-xs text-brand-gray mt-2 leading-relaxed">
                  {currentLang === 'en' ? val.descEn : val.descAr}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Green Recycling Commitment Section with aesthetic badges */}
        <div className="p-8 md:p-10 rounded-[32px] bg-white/70 border border-white/50 shadow-2xl shadow-black/5 backdrop-blur-2xl overflow-hidden relative">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#007aff]/10 rounded-full blur-[110px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[9px] font-bold text-brand-blue bg-[#007aff]/10 uppercase font-mono tracking-wider">
                <Landmark className="w-3.5 h-3.5" />
                {currentLang === 'en' ? 'RIYADH VISION 2030 IMPACT' : 'رؤية السعودية ٢٠٣٠ لبيئة خضراء'}
              </span>
              <h3 className="text-xl md:text-3xl font-bold text-brand-dark tracking-tight mt-3">
                {t.greenCommitmentTitle}
              </h3>
              <p className="text-xs md:text-sm text-[#86868b] mt-4 leading-relaxed font-sans">
                {t.greenCommitmentDesc} {currentLang === 'en' 
                  ? 'We coordinate active reports and delivery certificates with the Saudi Ministry of Infrastructure and Riyadh Municipality to bypass dumpsite traffic and clear compliance. Over 45% of waste components (concrete, wood, structural steel) are recycled.' 
                  : 'نقوم بتوثيق شهادات استلام الأنقاض والتفريغ بالتكامل مع أمانة منطقة الرياض والجهات ذات الصلة لتلافي مخالفات البناء. نلتزم بمعالجة ما يفوق ٤٥٪ من أطنان المعادن والخرسانة في قنوات التدوير.'}
              </p>
            </div>

            <div className="lg:col-span-5 bg-white/60 border border-white/40 p-6 rounded-2xl backdrop-blur-xl flex flex-col gap-4 shadow-sm">
              <span className="text-xs font-bold tracking-wider text-[#007aff] font-mono uppercase">
                {currentLang === 'en' ? 'Certified Compliance Metrics' : 'مؤشرات امتثال معتمدة'}
              </span>
              <div className="flex flex-col gap-3 text-xs text-brand-dark">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0 font-bold">✓</span>
                  <span className="text-brand-dark font-medium">{currentLang === 'en' ? 'Ministry of Environment Permit Compliant' : 'ممتثل لتصاريح وزارة البيئة والمياه والزراعة'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0 font-bold">✓</span>
                  <span className="text-brand-dark font-medium">{currentLang === 'en' ? 'Official Balancing Timber Plates Provided' : 'توفير الألواح الخشبية للامتصاص البلدي المسبق'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue shrink-0 font-bold">✓</span>
                  <span className="text-brand-dark font-medium">{currentLang === 'en' ? 'Real-time Deployment Log Reports' : 'توليد فوري لتقارير تتبع شاحنات النقل والجمع'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
