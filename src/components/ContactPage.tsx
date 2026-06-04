import React, { useState } from 'react';
import { Language, BookingForm } from '../types';
import { SOCIAL_LINKS, RIYADH_DISTRICTS_EN, RIYADH_DISTRICTS_AR, DUMPSTER_SIZES, TRANSLATIONS } from '../data';
import { formatArabicNumber } from '../utils';
import { MapPin, Phone, Mail, Instagram, Ghost, Linkedin, Send, CheckCircle, Smartphone, HelpCircle, Loader2 } from 'lucide-react';

interface ContactPageProps {
  currentLang: Language;
}

export default function ContactPage({ currentLang }: ContactPageProps) {
  const t = TRANSLATIONS[currentLang];
  const [formData, setFormData] = useState<Partial<BookingForm>>({
    name: '',
    phone: '',
    email: '',
    sizeId: '12yd',
    duration: 'weekly',
    wasteType: 'construction',
    location: currentLang === 'en' ? RIYADH_DISTRICTS_EN[0] : RIYADH_DISTRICTS_AR[0],
    deliveryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    notes: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          subject: 'Direct Website Contact Page Inquiry',
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
      } else {
        console.error('Failed to dispatch contact inquiry');
      }
    } catch (err) {
      console.error('Error during contact form dispatch:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main id="contact-page-wrapper" className="min-h-screen pt-32 pb-24 bg-[#f5f5f7] relative overflow-hidden">
      {/* Dynamic blurred backgrounds */}
      <div className="absolute top-[-50px] right-[-100px] w-[500px] h-[500px] bg-brand-blue opacity-10 rounded-full blur-[110px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] bg-brand-skyblue opacity-12 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Page title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10">
            <Smartphone className="w-3.5 h-3.5" />
            {currentLang === 'en' ? '24/7 LOGISTICS CENTER' : 'عمليات النقل والفرز مستمرة'}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-brand-dark tracking-tight mt-3 font-sans">
            {t.contact}
          </h1>
          <p className="text-sm text-brand-gray leading-relaxed mt-2 font-sans">
            {t.getFreeQuoteText}
          </p>
        </div>

        {/* Triple grid contact column info + form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Coordinates details & Interactive simulated map */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Direct Core Contacts Card */}
            <div className="p-6 bg-white/70 border border-white/50 rounded-[32px] shadow-2xl shadow-black/5 backdrop-blur-2xl flex flex-col gap-5">
              <h3 className="text-sm font-bold text-brand-dark uppercase tracking-wide border-b border-black/5 pb-2">
                {currentLang === 'en' ? 'Hawyat Office' : 'مقر عمليات حاويات'}
              </h3>

              <div className="flex flex-col gap-4 font-sans text-xs">
                
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-gray block uppercase tracking-wider text-[9px] mb-0.5">{t.address}</span>
                    <span className="text-brand-dark font-semibold leading-relaxed">
                      {currentLang === 'en' ? SOCIAL_LINKS.addressEn : SOCIAL_LINKS.addressAr}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-gray block uppercase tracking-wider text-[9px] mb-0.5">{t.phoneLabel}</span>
                    <a href={`tel:${SOCIAL_LINKS.mobile}`} className="text-brand-blue hover:text-brand-blue/90 font-bold text-sm">
                      {SOCIAL_LINKS.mobile}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center text-brand-blue shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-brand-gray block uppercase tracking-wider text-[9px] mb-0.5">{t.emailLabel}</span>
                    <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-brand-dark hover:text-brand-blue font-semibold transition">
                      {SOCIAL_LINKS.email}
                    </a>
                  </div>
                </div>

              </div>

              {/* Dynamic Direct WhatsApp Action Button */}
              <a
                id="contact-whatsapp"
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full mt-2 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 shadow-lg transition"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 11.966.01c3.179.001 6.17 1.24 8.419 3.496 2.248 2.256 3.483 5.252 3.481 8.433-.004 6.62-5.34 11.958-11.912 11.958-2.005-.001-3.973-.503-5.729-1.46L0 24zm6.59-4.846c1.665.988 3.311 1.5 5.312 1.51 5.4 0 9.79-4.385 9.793-9.775.002-2.611-1.015-5.066-2.868-6.92C16.993 2.115 14.544.82 11.966.817 6.564.817 2.17 5.21 2.167 10.603c-.001 2.012.528 3.977 1.53 5.679l-.999 3.65 3.75-.983zm13.111-7.228c-.303-.152-1.791-.882-2.069-.983-.278-.101-.48-.152-.68.152-.2.303-.775.983-.95 1.185-.175.202-.35.227-.653.076-.303-.152-1.28-.471-2.439-1.503-.9-.801-1.507-1.792-1.684-2.094-.177-.302-.019-.465.133-.615.137-.135.303-.354.454-.53.151-.177.202-.303.303-.505.101-.202.051-.379-.025-.53-.076-.151-.68-1.64-.931-2.246-.245-.59-.493-.51-.68-.52-.176-.01-.379-.01-.581-.01-.202 0-.53.076-.808.379-.278.303-1.061 1.036-1.061 2.527 0 1.491 1.086 2.932 1.238 3.133.152.202 2.137 3.262 5.176 4.57.723.311 1.288.497 1.727.636.726.23 1.386.19 1.908.113.582-.088 1.791-.733 2.044-1.44.253-.707.253-1.314.177-1.44-.076-.127-.278-.203-.582-.355z"/>
                </svg>
                <span>{currentLang === 'en' ? 'WhatsApp Direct Dispatch' : 'دردشة فورية عبر الواتساب'}</span>
              </a>
            </div>

            {/* Simulated Riyadh Branch Map (Clean, high-fidelity CSS styling) */}
            <div className="p-4 bg-white/70 border border-white/50 rounded-[32px] shadow-2xl shadow-black/5 backdrop-blur-2xl overflow-hidden relative group">
              <span className="text-[9px] font-bold text-brand-gray block uppercase tracking-wider font-mono mb-2">
                {t.visitOurOffice}
              </span>
              
              <div className="w-full h-56 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col justify-between p-4 relative overflow-hidden shadow-inner font-sans">
                {/* Mock map roads styled elegantly with CSS lines */}
                <div className="absolute inset-0 select-none grayscale opacity-30 pointer-events-none">
                  <div className="absolute top-1/4 left-0 w-full h-1 bg-slate-500" />
                  <div className="absolute top-2/3 left-0 w-full h-2.5 bg-slate-500" />
                  <div className="absolute left-1/3 top-0 w-2 h-full bg-slate-500" />
                  <div className="absolute left-2/3 top-0 w-1.5 h-full bg-slate-500" />
                  <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-500 transform -rotate-12" />
                </div>

                {/* Animated Map Pins */}
                <div className="absolute top-1/2 left-2/3 transform -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                  <div className="w-3 h-3 bg-brand-blue rounded-full animate-ping absolute" />
                  <div className="w-4 h-4 rounded-full bg-brand-blue border-2 border-white shadow flex items-center justify-center relative">
                    <span className="w-1.5 h-1.5 rounded-full bg-white block" />
                  </div>
                  <span className="py-1 px-2.5 bg-[#1d1d1f] text-[9px] font-black tracking-tight text-white rounded-lg shadow-md mt-1.5 block uppercase border border-slate-800 whitespace-nowrap">
                    HAWYAT RIYADH HO
                  </span>
                </div>

                <span className="text-[10px] font-mono font-bold text-brand-gray z-10">Mani Ibn Muhammad St, Al Noor Dist</span>
                <span className="text-[10px] font-bold text-brand-blue text-right z-10">{currentLang === 'en' ? 'Click map pin to navigate' : 'اضغط للتوجيه عبر الأقمار'}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic message input dispatcher */}
          <div className="lg:col-span-7">
            
            <div className="p-8 bg-white/70 border border-white/50 rounded-[32px] shadow-2xl shadow-black/5 backdrop-blur-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-[80px] pointer-events-none animate-pulse" />

              {!submitSuccess ? (
                <form id="contact-inquiry-form" onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
                  <div>
                    <h3 className="text-xl font-bold text-brand-dark">
                      {t.quickMessageTitle}
                    </h3>
                    <p className="text-xs text-brand-gray mt-1">
                      {currentLang === 'en' ? 'Submitting this will coordinate with dispatch to confirm your dumpster.' : 'توليد فوري للطلب ويصل إشعار آلي مباشرة لتأكيد حجزك.'}
                    </p>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-dark">{t.fullName} *</label>
                    <input
                      id="contact-name-input"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Medhat Safari"
                      className="w-full px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-brand-dark">{t.phoneNumber} *</label>
                      <input
                        id="contact-phone-input"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+966552529696"
                        className="w-full px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-brand-dark">{t.emailAddress} *</label>
                      <input
                        id="contact-email-input"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@example.com"
                        className="w-full px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-brand-dark">{t.district} *</label>
                      <select
                        id="contact-district-select"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-xs font-bold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50 cursor-pointer"
                      >
                        {currentLang === 'en'
                          ? RIYADH_DISTRICTS_EN.map((dist) => <option key={dist} value={dist}>{dist}</option>)
                          : RIYADH_DISTRICTS_AR.map((dist) => <option key={dist} value={dist}>{dist}</option>)
                        }
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-xs font-bold text-brand-dark">{t.containerSizeRequired}</label>
                      <select
                        id="contact-size-select"
                        value={formData.sizeId}
                        onChange={(e) => setFormData({ ...formData, sizeId: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl text-xs font-bold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50 cursor-pointer"
                      >
                        {DUMPSTER_SIZES.filter((size) => size.id === '12yd').map((size) => (
                          <option key={size.id} value={size.id}>
                            {size.sizeYard} {currentLang === 'en' ? 'Yards Container' : 'ياردة - حاوية أنقاض'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-brand-dark">{t.additionalNotes}</label>
                    <textarea
                      id="contact-notes-input"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder={currentLang === 'en' ? 'Please add special directions, pavement concerns...' : 'أضف تعليمات خاصة، تفاصيل الموقع والحي...'}
                      className="w-full px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                    />
                  </div>

                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full text-sm font-bold text-white bg-brand-blue hover:bg-brand-blue/95 transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-blue/20 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{currentLang === 'en' ? 'Dispatching Manifest Report...' : 'جاري إرسال التقرير اللوجستي...'}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>{t.submitRequest}</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Contact Submission success feedback screen */
                <div id="contact-success-screen" className="text-center py-10 flex flex-col items-center gap-4 relative z-10">
                  <div className="w-14 h-14 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-brand-dark font-sans">{t.requestReceivedTitle}</h3>
                    <p className="text-xs text-brand-gray leading-relaxed mt-2 max-w-md font-sans mx-auto">
                      {t.requestReceivedBody}
                    </p>
                  </div>
                  <button
                    id="contact-success-close"
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        sizeId: '12yd',
                        duration: 'weekly',
                        wasteType: 'construction',
                        location: currentLang === 'en' ? RIYADH_DISTRICTS_EN[0] : RIYADH_DISTRICTS_AR[0],
                        deliveryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
                        notes: '',
                      });
                    }}
                    className="mt-2 px-6 py-2.5 rounded-full text-xs font-bold text-brand-dark bg-white border border-black/10 hover:bg-neutral-50 hover:scale-[1.01] transition-all"
                  >
                    {currentLang === 'en' ? 'Send Another Inquiry' : 'أرسل طلباً إضافياً'}
                  </button>
                </div>
              )}

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
