import { Language } from './types';

// Simple lightweight client router keeping URLs completely synchronized with the server.
export const navigateTo = (path: string) => {
  window.history.pushState({}, '', path);
  const navEvent = new CustomEvent('navchange', { detail: path });
  window.dispatchEvent(navEvent);
};

export const getPageFromPath = (path: string): 'home' | 'services' | 'about' | 'contact' => {
  const p = path.toLowerCase().replace(/^\/+/, '');
  if (p.startsWith('services')) return 'services';
  if (p.startsWith('about')) return 'about';
  if (p.startsWith('contact')) return 'contact';
  return 'home';
};

export const formatArabicNumber = (num: number, lang: Language): string => {
  if (lang === 'en') return num.toLocaleString('en-US');
  const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num
    .toString()
    .replace(/[0-9]/g, (w) => arabicDigits[parseInt(w, 10)]);
};
