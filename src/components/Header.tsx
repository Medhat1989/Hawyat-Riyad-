import React, { useState, useEffect } from 'react';
import { Language, Page } from '../types';
import { TRANSLATIONS } from '../data';
import { navigateTo, getPageFromPath } from '../utils';
import { Menu, X, Globe, PhoneCall } from 'lucide-react';

interface HeaderProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  currentPage: Page;
}

export default function Header({ currentLang, onLanguageChange, currentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: Page) => {
    e.preventDefault();
    navigateTo(page === 'home' ? '/' : `/${page}`);
    setMobileMenuOpen(false);
  };

  const navItems: { page: Page; label: string }[] = [
    { page: 'home', label: t.home },
    { page: 'services', label: t.services },
    { page: 'about', label: t.about },
    { page: 'contact', label: t.contact },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-white/60 backdrop-blur-xl border-b border-white/20 shadow-[0_12px_40px_rgba(0,0,0,0.03)]'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
      dir="ltr"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo Container with custom entrance style */}
        <a
          id="nav-logo"
          href="/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-3 group focus:outline-none"
        >
          <img
            src="https://i.ibb.co/RTx4D8bt/4-removebg-preview.png"
            alt="Hawyat Logo"
            className="w-12 h-12 object-contain transition-all duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col text-left">
            <span className="text-lg font-bold tracking-tight text-[#1d1d1f] transition-colors group-hover:text-brand-blue font-sans leading-none">
              الإنجازات السهلة
            </span>
            <span className="text-[9.5px] font-semibold text-slate-500 font-sans mt-1 leading-none">
              حلول اللوجستيات الذكية
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                id={`nav-link-${item.page}`}
                href={item.page === 'home' ? '/' : `/${item.page}`}
                onClick={(e) => handleLinkClick(e, item.page)}
                className={`text-sm font-medium tracking-wide transition-all duration-300 relative py-2 ${
                  isActive
                    ? 'text-brand-blue font-semibold'
                    : 'text-slate-650 hover:text-brand-blue'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-brand-blue shadow-[0_2px_10px_rgba(0,122,255,0.4)]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Desktop Controls (Lang Switcher, Booking Hotline) */}
        <div id="desktop-controls" className="hidden md:flex items-center gap-4">
          <button
            id="lang-toggle-desktop"
            onClick={() => onLanguageChange(currentLang === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-[#1d1d1f] bg-white/60 border border-white/30 hover:bg-white/90 transition-all duration-300 shadow-sm backdrop-blur-xl"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{currentLang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          <a
            id="hotline-button"
            href={`tel:${t.phoneLabel}`}
            className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold text-white bg-brand-blue shadow-lg shadow-brand-blue/20 hover:bg-brand-blue/95 transition-all duration-300 hover:scale-[1.02]"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>+966 55 252 9696</span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-3">
          <button
            id="lang-toggle-mobile-short"
            onClick={() => onLanguageChange(currentLang === 'en' ? 'ar' : 'en')}
            className="flex items-center justify-center p-2 rounded-xl text-slate-600 bg-white/80 border border-slate-100 shadow-sm"
          >
            <Globe className="w-4 h-4 text-slate-500" />
          </button>
          <button
            id="mobile-menu-trigger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 bg-white/85 border border-slate-100 shadow-sm hover:bg-slate-50 transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer"
          className="fixed inset-x-0 top-[73px] bg-white/95 backdrop-blur-2xl border-b border-slate-100 shadow-xl overflow-hidden md:hidden transition-all duration-300 ease-in-out py-6 px-6 z-40 flex flex-col gap-5"
          dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
        >
          <div className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  id={`nav-mobile-link-${item.page}`}
                  href={item.page === 'home' ? '/' : `/${item.page}`}
                  onClick={(e) => handleLinkClick(e, item.page)}
                  className={`text-base font-semibold py-2.5 px-4 rounded-xl transition-all ${
                    isActive
                      ? 'bg-emerald-50/70 text-emerald-600 border-l-4 border-emerald-500'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="h-px bg-slate-100 my-1" />

          <div className="flex flex-col gap-3">
            <button
              id="mobile-drawer-lang"
              onClick={() => {
                onLanguageChange(currentLang === 'en' ? 'ar' : 'en');
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-slate-50 hover:bg-slate-100 font-semibold text-sm text-slate-800 transition"
            >
              <Globe className="w-4 h-4 text-emerald-500" />
              <span>{currentLang === 'en' ? 'تغيير اللغة إلى العربية' : 'Switch to English Language'}</span>
            </button>

            <a
              id="mobile-drawer-call"
              href="tel:+966552529696"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-505 font-bold text-sm text-white shadow-sm transition"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t.callUs}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
