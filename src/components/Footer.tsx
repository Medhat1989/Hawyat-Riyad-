import React from 'react';
import { Language, Page } from '../types';
import { TRANSLATIONS, SOCIAL_LINKS } from '../data';
import { navigateTo } from '../utils';
import { Instagram, Ghost, Link2, Mail, MapPin, Phone, MessageSquarePlus } from 'lucide-react';

interface FooterProps {
  currentLang: Language;
}

export default function Footer({ currentLang }: FooterProps) {
  const t = TRANSLATIONS[currentLang];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: Page) => {
    e.preventDefault();
    navigateTo(page === 'home' ? '/' : `/${page}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#1d1d1f] text-slate-300 pt-20 pb-10 border-t border-white/5 relative overflow-hidden">
      {/* Background radial soft light gradient */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-brand-skyblue/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10 font-sans">
        {/* Brand Column */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <img
              src="https://i.ibb.co/RTx4D8bt/4-removebg-preview.png"
              alt="Hawyat"
              className="w-12 h-12 object-contain"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col text-left">
              <span className="text-lg font-bold text-white font-sans leading-none">
                الإنجازات السهلة
              </span>
              <span className="text-[9.5px] font-semibold text-brand-skyblue font-sans mt-1 leading-none">
                حلول اللوجستيات الذكية
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            {t.heroDesc}
          </p>
          {/* Custom Aesthetic Grid for Social Channels with tooltips */}
          <div className="flex items-center gap-3 mt-2">
            <a
              id="footer-social-instagram"
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-brand-blue hover:text-white border border-white/10 transition-all duration-300 shadow-sm"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              id="footer-social-snapchat"
              href={SOCIAL_LINKS.snapchat}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-amber-400 hover:text-slate-900 border border-white/10 transition-all duration-300 shadow-sm"
              title="Snapchat"
            >
              <Ghost className="w-4 h-4" />
            </a>
            <a
              id="footer-social-tiktok"
              href={SOCIAL_LINKS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-black hover:text-white border border-white/10 transition-all duration-300 shadow-sm"
              title="TikTok"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.09-1.5-.42-.31-.78-.67-1.12-1.07-.02 2.36-.02 4.72-.01 7.08-.07 3.01-1.35 6.07-3.9 7.74-2.45 1.67-5.83 2-8.58.91-2.82-1.07-4.88-3.72-5.41-6.73-.59-3.11.23-6.52 2.37-8.8 1.95-2.13 4.95-3.19 7.8-2.83V9.01c-1.43-.22-2.99.16-3.93 1.25-.97 1.07-1.14 2.74-.53 4 .58 1.24 1.91 2.07 3.28 2.01 1.48-.01 2.77-1.17 3-2.64.08-.41.07-.84.07-1.26V0h.03z"/>
              </svg>
            </a>
            <a
              id="footer-social-x"
              href={SOCIAL_LINKS.x}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 hover:bg-slate-700 hover:text-white border border-white/10 transition-all duration-300 shadow-sm"
              title="X"
            >
              <span className="font-bold text-xs font-mono">X</span>
            </a>
            <a
              id="footer-social-whatsapp"
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-white border border-emerald-500/20 transition-all duration-300 shadow-sm"
              title="WhatsApp"
            >
              <MessageSquarePlus className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick links Column */}
        <div className="flex flex-col gap-5">
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-sans">
            {currentLang === 'en' ? 'Quick Navigation' : 'رابط سريع'}
          </h3>
          <nav className="flex flex-col gap-3 font-sans text-xs">
            <a href="/" onClick={(e) => handleLinkClick(e, 'home')} className="hover:text-brand-skyblue hover:translate-x-1 transition-all duration-300">
              {t.home}
            </a>
            <a href="/services" onClick={(e) => handleLinkClick(e, 'services')} className="hover:text-brand-skyblue hover:translate-x-1 transition-all duration-300">
              {t.services}
            </a>
            <a href="/about" onClick={(e) => handleLinkClick(e, 'about')} className="hover:text-brand-skyblue hover:translate-x-1 transition-all duration-300">
              {t.about}
            </a>
            <a href="/contact" onClick={(e) => handleLinkClick(e, 'contact')} className="hover:text-brand-skyblue hover:translate-x-1 transition-all duration-300">
              {t.contact}
            </a>
          </nav>
        </div>

        {/* Riyadh Contacts Column */}
        <div className="flex flex-col gap-5">
          <h3 className="text-sm font-semibold tracking-wide text-white uppercase font-sans">
            {t.riyadhBranch}
          </h3>
          <div className="flex flex-col gap-4 font-sans text-xs">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <span>{currentLang === 'en' ? SOCIAL_LINKS.addressEn : SOCIAL_LINKS.addressAr}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-blue" />
              <a href={`tel:${SOCIAL_LINKS.mobile}`} className="hover:text-brand-skyblue transition">
                {SOCIAL_LINKS.mobile}
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-blue" />
              <a href={`mailto:${SOCIAL_LINKS.email}`} className="hover:text-brand-skyblue transition">
                {SOCIAL_LINKS.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Footer Row */}
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
        <div className="text-center md:text-left leading-relaxed">
          <p>{t.copyright}</p>
          <p className="mt-1 text-slate-500 hover:text-brand-blue transition-colors">
            This website designed by <strong className="text-slate-400">Medhat Khalil</strong>
          </p>
        </div>
        <div className="flex gap-6 font-mono text-[10px]">
          <a href="#" className="hover:text-slate-400 transition-colors">COMPLIANCE</a>
          <a href="#" className="hover:text-slate-400 transition-colors">RIYADH VISION 2030</a>
          <a href="#" className="hover:text-slate-400 transition-colors">MUNICIPAL DECREE</a>
        </div>
      </div>
    </footer>
  );
}
