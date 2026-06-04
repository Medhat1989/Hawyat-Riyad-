import React, { useState, useEffect } from 'react';
import { Language, Page } from './types';
import { getPageFromPath } from './utils';
import Header from './components/Header';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import ServicesPage from './components/ServicesPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import BookingFormModal from './components/BookingFormModal';
import ChatWidget from './components/ChatWidget';
import WelcomeScreen from './components/WelcomeScreen';
import { ArrowUp, LogIn, HelpCircle } from 'lucide-react';
import { FAQS, TRANSLATIONS, SOCIAL_LINKS } from './data';

export default function App() {
  const [currentLang, setCurrentLang] = useState<Language>('ar'); // Default to Arabic as requested with logo
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [preSelectedSize, setPreSelectedSize] = useState<string | undefined>(undefined);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const t = TRANSLATIONS[currentLang];

  // Sync state with HTML location paths on load & navigate
  useEffect(() => {
    // Initial sync
    setCurrentPage(getPageFromPath(window.location.pathname));

    // Listen to custom navigation events
    const handleNavChange = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setCurrentPage(getPageFromPath(customEvent.detail || '/'));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // Listen to back/forward buttons
    const handlePopState = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('navchange', handleNavChange);
    window.addEventListener('popstate', handlePopState);
    
    // Back to top scroll listener
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('navchange', handleNavChange);
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Set HTML dir attribute depending on language for correct RTL flow
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', currentLang);
  }, [currentLang]);

  const handleOpenBooking = (sizeId?: string) => {
    setPreSelectedSize(sizeId);
    setBookingModalOpen(true);
  };

  const handleSubPageNavigate = (page: Page) => {
    window.history.pushState({}, '', page === 'home' ? '/' : `/${page}`);
    const navEvent = new CustomEvent('navchange', { detail: page === 'home' ? '/' : `/${page}` });
    window.dispatchEvent(navEvent);
  };

  const renderActivePage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage currentLang={currentLang} onSelectContainer={handleOpenBooking} />;
      case 'about':
        return <AboutPage currentLang={currentLang} />;
      case 'contact':
        return <ContactPage currentLang={currentLang} />;
      case 'home':
      default:
        return (
          <>
            {/* Parallax Hero container */}
            <HeroSection
              currentLang={currentLang}
              onOpenBookingModal={() => handleOpenBooking()}
              onNavigate={handleSubPageNavigate}
            />

            {/* In-Home dynamic Services teaser with glass grid */}
            <section 
              id="teaser-services" 
              className="py-20 bg-[#f5f5f7] border-y border-black/5 relative overflow-hidden"
            >
              <div className="absolute top-10 right-10 w-96 h-96 bg-brand-blue opacity-5 rounded-full blur-[110px] z-0" />
              <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-[10px] font-bold text-brand-blue bg-brand-blue/10 px-3.5 py-1.5 rounded-full uppercase tracking-widest font-mono">
                    {currentLang === 'en' ? 'OUR VOLUMETRIC CAPACITIES' : 'أحجام الطاقة الاستيعابية السريعة'}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mt-4 font-sans">
                    {currentLang === 'en' ? 'Premium Dump Containers' : 'حاويات خرسانة وأفراد معتمدة بالكامل'}
                  </h2>
                  <p className="text-xs text-brand-gray mt-2">
                    {currentLang === 'en' ? 'Select the optimal dimensions for demolition, renovation, or municipal soil waste.' : 'خدمات نقل فورية ووضعية تنافس المقاييس العالمية مع دقة الفلاتبيد.'}
                  </p>
                </div>

                <div className="max-w-md mx-auto">
                  {/* Visual preview of 12yd only */}
                  {[
                    { yd: '12', en: '12 Yard Container', ar: 'حاوية ١٢ ياردة', img: 'https://i.ibb.co/bMZ5Mp84/Gemini-Generated-Image-t08rjwt08rjwt08r.png' }
                  ].map((teaser) => (
                    <div key={teaser.yd} className="bg-white/70 border border-white/50 p-5 rounded-[32px] shadow-2xl shadow-black/5 backdrop-blur-2xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300">
                      <div>
                        <div className="h-40 rounded-2xl overflow-hidden mb-4 border border-black/5">
                          <img src={teaser.img} alt={teaser.en} className="w-full h-full object-cover" />
                        </div>
                        <h3 className="text-base font-bold text-brand-dark font-sans">
                          {currentLang === 'en' ? teaser.en : teaser.ar}
                        </h3>
                        <p className="text-xs text-brand-gray mt-1.5 font-sans leading-relaxed">
                          {currentLang === 'en' 
                            ? 'Optimal pricing & compliant municipal drop procedures with wood protection plates.' 
                            : 'موثوقية نقل مطابقة لأنظمة تصاريح الأمانة مع حماية ممتازة للبلاط.'}
                        </p>
                      </div>
                      <button
                        onClick={() => handleOpenBooking(teaser.yd + 'yd')}
                        className="w-full py-2.5 rounded-full bg-brand-blue hover:bg-brand-blue/95 text-white font-bold text-xs shadow-lg shadow-brand-blue/20 transition mt-5 cursor-pointer"
                      >
                        {t.rentNow}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* In-Home FAQ accordions */}
            <section id="teaser-faqs" className="py-20 bg-[#f5f5f7] relative overflow-hidden">
              <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-skyblue opacity-5 rounded-full blur-[110px]" />
              <div className="max-w-4xl mx-auto px-6 relative z-10 font-sans">
                <div className="text-center mb-12">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold tracking-wider text-brand-blue bg-brand-blue/10 uppercase">
                    <HelpCircle className="w-3.5 h-3.5" />
                    {currentLang === 'en' ? 'RIYADH WASTE GUIDE FAQ' : 'دليل وأنظمة حاويات الأنقاض بلدي'}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-bold text-brand-dark mt-4">
                    {t.frequentlyAskedQuestions}
                  </h2>
                  <p className="text-xs text-brand-gray mt-2">
                    {t.faqSubtitle}
                  </p>
                </div>

                <div className="flex flex-col gap-4">
                  {FAQS.map((faq, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-[24px] bg-white/70 border border-white/50 shadow-2xl shadow-black/5 backdrop-blur-2xl hover:scale-[1.005] transition-all duration-300"
                    >
                      <h4 className="text-sm font-bold text-brand-dark">
                        {currentLang === 'en' ? faq.questionEn : faq.questionAr}
                      </h4>
                      <p className="text-xs text-brand-gray mt-2 leading-relaxed font-sans">
                        {currentLang === 'en' ? faq.answerEn : faq.answerAr}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        );
    }
  };

  if (showWelcome) {
    return (
      <WelcomeScreen
        onEnter={() => setShowWelcome(false)}
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
      />
    );
  }

  return (
    <div
      id="hawyat-app-root"
      dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen relative font-sans flex flex-col justify-between bg-[#f5f5f7] selection:bg-brand-blue/20 selection:text-brand-blue"
    >
      {/* Dynamic Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        currentPage={currentPage}
      />

      {/* Dynamic Content Views */}
      <div className="flex-1">{renderActivePage()}</div>

      {/* Dynamic Footer */}
      <Footer currentLang={currentLang} />

      {/* Real-time interactive Booking Modal */}
      <BookingFormModal
        currentLang={currentLang}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preSelectedSizeId={preSelectedSize}
      />

      {/* Gemini-powered active Chatbot dispatcher widget */}
      <ChatWidget
        currentLang={currentLang}
        onOpenBookingModal={() => setBookingModalOpen(true)}
      />

      {/* Small, non-intrusive floating 'WhatsApp' contact badge */}
      <a
        id="whatsapp-floating-badge"
        href={SOCIAL_LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed z-40 flex items-center gap-2.5 px-4.5 py-3 rounded-full bg-brand-dark hover:bg-emerald-600 hover:border-emerald-400/20 text-white border border-white/10 shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer font-sans text-xs font-bold leading-none select-none"
        style={{
          right: '24px',
          bottom: currentLang === 'en' ? '88px' : '24px',
          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.35)'
        }}
      >
        {/* Animated Green Dot representation for active online customer support */}
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>

        {/* Crisp detailed WhatsApp logo SVG */}
        <svg className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.003 21.162c-1.583 0-3.136-.42-4.505-1.217l-.323-.19-3.35.88 .895-3.268-.208-.332a9.11 9.11 0 0 1-1.396-4.832c0-5.025 4.088-9.115 9.115-9.115 2.435 0 4.725.948 6.446 2.671a9.057 9.057 0 0 1 2.668 6.444c0 5.028-4.088 9.119-9.118 9.119zm9.02-15.39a11.97 11.97 0 0 0-8.51-3.522c-6.619 0-12.008 5.39-12.012 12.01a11.96 11.96 0 0 0 1.6 6.007L0 24l3.923-1.029a11.94 11.94 0 0 0 5.679 1.442h.005c6.617 0 12.006-5.39 12.01-12.01a11.95 11.95 0 0 0-3.513-8.512zM17.33 14.86c-.292-.146-1.728-.853-1.996-.951-.267-.1-.462-.147-.655.147-.194.294-.752.951-.92 1.144-.17.194-.338.219-.63.072a7.942 7.942 0 0 1-2.338-1.44c-.722-.643-1.21-1.437-1.35-1.68-.142-.245-.015-.377.107-.498.11-.11.244-.287.366-.43.123-.143.164-.24.245-.4.083-.162.04-.305-.02-.426-.06-.123-.553-1.332-.757-1.825-.2-.48-.4-.415-.55-.422l-.468-.007a.9.9 0 0 0-.65.294c-.22.24-1.127 1.1-1.127 2.68 0 1.583 1.15 3.116 1.31 3.328.16.213 2.263 3.456 5.483 4.846.766.33 1.363.527 1.83.675.77.244 1.47.21 2.022.128.615-.093 1.728-.706 1.972-1.39.244-.684.244-1.27.17-1.392-.073-.12-.267-.193-.56-.34z"/>
        </svg>

        <span className="font-sans leading-none">{currentLang === 'en' ? 'WhatsApp Support' : 'تواصل واتساب'}</span>
      </a>

      {/* Elegant smooth Back to Top overlay button */}
      {showBackToTop && (
        <button
          id="back-to-top-scroller"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed w-11 h-11 rounded-full bg-white/70 backdrop-blur-md text-[#1d1d1f] border border-white/50 shadow-2xl shadow-black/5 hover:text-brand-blue hover:border-[#007aff] transition-all flex items-center justify-center z-40 hover:scale-110 cursor-pointer"
          style={{
            bottom: currentLang === 'ar' ? '88px' : '24px',
            right: currentLang === 'ar' ? '24px' : 'auto',
            left: currentLang === 'en' ? '24px' : 'auto'
          }}
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
