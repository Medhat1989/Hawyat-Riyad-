import React, { useState, useEffect } from 'react';
import { Language, BookingForm } from '../types';
import { DUMPSTER_SIZES, RIYADH_DISTRICTS_EN, RIYADH_DISTRICTS_AR, TRANSLATIONS } from '../data';
import { formatArabicNumber } from '../utils';
import { Calendar, Layers, MapPin, ClipboardList, CheckCircle, Smartphone, Mail, Sparkles, X, Loader2 } from 'lucide-react';

interface BookingFormModalProps {
  currentLang: Language;
  isOpen: boolean;
  onClose: () => void;
  preSelectedSizeId?: string;
}

export default function BookingFormModal({ currentLang, isOpen, onClose, preSelectedSizeId }: BookingFormModalProps) {
  const t = TRANSLATIONS[currentLang];
  const [formData, setFormData] = useState<Partial<BookingForm>>({
    name: '',
    phone: '',
    email: '',
    sizeId: preSelectedSizeId || '12yd',
    duration: 'daily',
    wasteType: 'garden',
    location: currentLang === 'en' ? RIYADH_DISTRICTS_EN[0] : RIYADH_DISTRICTS_AR[0],
    deliveryDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // tomorrow
    notes: '',
  });

  const [checkingAvailability, setCheckingAvailability] = useState(false);
  const [availableCount, setAvailableCount] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Re-synchronize selected size if changed externally
  useEffect(() => {
    if (preSelectedSizeId) {
      setFormData((prev) => ({ ...prev, sizeId: preSelectedSizeId }));
    }
  }, [preSelectedSizeId]);

  // Simulate checker when size or location changes
  useEffect(() => {
    if (!isOpen) return;
    setCheckingAvailability(true);
    const timer = setTimeout(() => {
      setCheckingAvailability(false);
      // Deterministic pseudo-random availability count (e.g. between 2 and 7) based on string length
      const seed = ((formData.location?.length || 5) + (formData.sizeId?.length || 4)) % 6 + 2;
      setAvailableCount(seed);
    }, 1200);

    return () => clearTimeout(timer);
  }, [formData.sizeId, formData.location, isOpen]);

  if (!isOpen) return null;

  // Real-time pricing formula
  const activeSizeObj = DUMPSTER_SIZES.find((s) => s.id === formData.sizeId) || DUMPSTER_SIZES[0];
  const baseCost = activeSizeObj.priceEstimate;
  
  let durationMultiplier = 1;
  if (formData.duration === 'weekly') durationMultiplier = 1.6;
  if (formData.duration === 'monthly') durationMultiplier = 4.2;

  let wasteExtra = 0;
  if (formData.wasteType === 'construction') wasteExtra = 150;
  if (formData.wasteType === 'concrete') wasteExtra = 250;
  if (formData.wasteType === 'household') wasteExtra = 50;

  const calculatedPrice = Math.round(baseCost * durationMultiplier + wasteExtra);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          price: calculatedPrice,
        }),
      });

      if (response.ok) {
        setSubmitSuccess(true);
      } else {
        console.error('Failed to submit booking');
      }
    } catch (err) {
      console.error('Error submitting booking form:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/25 backdrop-blur-md flex items-start justify-center p-2 sm:p-4 md:items-center">
      <div
        id="booking-modal-card"
        dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
        className="w-full max-w-3xl bg-white/90 rounded-3xl md:rounded-[32px] overflow-hidden shadow-2xl shadow-black/10 border border-white/60 backdrop-blur-2xl relative my-auto"
      >
        {/* Apple liquid glass finish accents */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white/90 via-white/20 to-transparent pointer-events-none z-0" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-[80px] pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-skyblue/10 rounded-full blur-[80px] pointer-events-none z-0" />

        {/* Modal Close Button */}
        <button
          id="close-booking-modal"
          onClick={onClose}
          className="absolute top-4 right-4 md:top-5 md:right-5 z-20 p-2 md:p-2.5 rounded-full bg-white/80 border border-white/60 shadow-sm text-brand-dark hover:text-brand-blue hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
        </button>

        {!submitSuccess ? (
          <form id="booking-manifest-form" onSubmit={handleSubmit} className="relative z-10 pt-8 pb-6 px-4 md:pt-10 md:pb-8 md:px-10 flex flex-col gap-4 md:gap-6">
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-brand-blue bg-brand-blue/10">
                <Sparkles className="w-2.5 md:w-3" />
                {t.brand} {currentLang === 'en' ? 'Smart Logistics' : 'لوجستيات ذكية'}
              </span>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-brand-dark mt-1.5 font-sans">
                {t.calculateQuote}
              </h2>
              <p className="text-[11px] md:text-xs text-brand-gray mt-0.5 font-sans">
                {t.calcSubtitle}
              </p>
            </div>

            {/* Configurate Section / Two grid layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 bg-white/45 p-3 sm:p-4 md:p-5 rounded-2xl md:rounded-[24px] border border-white/60 shadow-xl shadow-black/5 backdrop-blur-sm">
              
              {/* Left Column: Selector drop downs */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-dark flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-brand-gray" />
                    {t.containerSizeRequired}
                  </label>
                  <select
                    id="booking-size-select"
                    value={formData.sizeId}
                    onChange={(e) => setFormData({ ...formData, sizeId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-black/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/50 outline-none transition cursor-pointer"
                  >
                    {DUMPSTER_SIZES.filter((size) => size.id === '12yd').map((size) => (
                      <option key={size.id} value={size.id}>
                        {size.sizeYard} {currentLang === 'en' ? 'Yards Container' : 'ياردة - حاوية'} ({currentLang === 'en' ? size.dimensionsEn : size.dimensionsAr})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-brand-dark flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-gray" />
                    {t.district}
                  </label>
                  <select
                    id="booking-district-select"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-black/10 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/50 outline-none transition cursor-pointer"
                  >
                    {currentLang === 'en'
                      ? RIYADH_DISTRICTS_EN.map((dist) => <option key={dist} value={dist}>{dist}</option>)
                      : RIYADH_DISTRICTS_AR.map((dist) => <option key={dist} value={dist}>{dist}</option>)
                    }
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-brand-dark">
                      {t.rentalDuration}
                    </label>
                    <select
                      id="booking-duration-select"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-black/10 focus:border-brand-blue outline-none cursor-pointer"
                    >
                      <option value="daily">{t.daily}</option>
                      <option value="weekly">{t.weekly}</option>
                      <option value="monthly">{t.monthly}</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-brand-dark">
                      {t.wasteTypeLabel}
                    </label>
                    <select
                      id="booking-waste-select"
                      value={formData.wasteType}
                      onChange={(e) => setFormData({ ...formData, wasteType: e.target.value as any })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-black/10 focus:border-brand-blue outline-none cursor-pointer"
                    >
                      <option value="construction">{t.wasteConstruction}</option>
                      <option value="household">{t.wasteHousehold}</option>
                      <option value="garden">{t.wasteGarden}</option>
                      <option value="concrete">{t.wasteConcrete}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual elegant ticket-style price summary & real-time availability indicator */}
              <div 
                id="booking-ticket-card"
                className="flex flex-col justify-between p-4 md:p-5 rounded-2xl bg-[#1d1d1f] text-white border border-white/5 shadow-2xl relative overflow-hidden"
              >
                {/* Boarding pass ticket punch-out notches */}
                <div className="absolute -left-3 top-[48%] -translate-y-1/2 w-6 h-6 rounded-full bg-[#fafbfd] z-10 shadow-[inset_-3px_0_6px_rgba(0,0,0,0.06)]" />
                <div className="absolute -right-3 top-[48%] -translate-y-1/2 w-6 h-6 rounded-full bg-[#fafbfd] z-10 shadow-[inset_3px_0_6px_rgba(0,0,0,0.06)]" />

                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/20 rounded-full blur-3xl pointer-events-none" />
                
                <div className="relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-brand-skyblue tracking-wider uppercase font-mono">
                      {t.estimatedTotal}
                    </span>
                    <span className="text-[9px] font-semibold text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {currentLang === 'en' ? 'LIVE ESTIMATE' : 'تسعير مباشر'}
                    </span>
                  </div>
                  
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-3xl md:text-4xl font-extrabold tracking-tight text-white font-sans">
                      {formatArabicNumber(calculatedPrice, currentLang)}
                    </span>
                    <span className="text-xs font-bold text-slate-300">{t.sar}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 mt-2 font-mono leading-relaxed opacity-90">
                    * {currentLang === 'en' ? 'Includes instant logistics dispatch, container setup, and official transport clearance.' : 'يشمل عمليات تسليم سطحة فورية، وتنزيل آمن، والشهادات البيئية للتجميع والفرز.'}
                  </p>
                </div>

                {/* Perforation dashed tear line */}
                <div className="border-t border-dashed border-white/20 my-4 md:my-5 relative z-10" />

                <div className="relative z-10 flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-slate-400 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5 text-brand-skyblue" />
                      {t.availabilityActive}
                    </span>
                    {checkingAvailability ? (
                      <span className="inline-flex items-center gap-1 text-[10px] text-amber-400">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        {currentLang === 'en' ? 'Checking Riyadh network...' : 'يتم التحقق...'}
                      </span>
                    ) : (
                      <span className="text-[#007aff] font-mono text-[10px] font-bold flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#007aff] animate-pulse" />
                        {currentLang === 'en' ? 'STABLE' : 'مستقر'}
                      </span>
                    )}
                  </div>

                  {!checkingAvailability && availableCount !== null && (
                    <div className="p-2.5 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex flex-col gap-0.5">
                      <span className="text-[11px] font-bold text-brand-skyblue flex items-center gap-1.5">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-blue" />
                        {formatArabicNumber(availableCount, currentLang)} {t.availableNow}
                      </span>
                      <p className="text-[9px] text-slate-400 font-mono opacity-80">
                        {currentLang === 'en' ? 'Priority flatbed dispatch active in Riyadh.' : 'شاحنات السطحة متأهبة للتوصيل فوراً بالرياض.'}
                      </p>
                    </div>
                  )}

                  {/* Pseudo Barcode Logistics Decorator */}
                  <div className="flex items-center justify-between mt-2 pt-1 text-[8px] font-mono text-slate-500 uppercase tracking-widest leading-none">
                    <span>HAWYAT LOGISTICS SYSTEM</span>
                    <span className="opacity-80">|||| | | |||| | ||| ||</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Contact Credentials Header */}
            <div>
              <h3 className="text-xs font-bold text-brand-dark flex items-center gap-1.5 uppercase tracking-wide border-b border-black/5 pb-2 mb-4">
                <ClipboardList className="w-4 h-4 text-brand-blue" />
                {currentLang === 'en' ? 'Your Delivery Details' : 'تفاصيل الهوية والتسليم الخاصة بك'}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-dark">{t.fullName} *</label>
                  <input
                    id="booking-name-input"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder={currentLang === 'en' ? 'Medhat Safari' : 'مدحت سفاري'}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-dark">{t.phoneNumber} *</label>
                  <input
                    id="booking-phone-input"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+966 55 252 9696"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-dark">{t.emailAddress} *</label>
                  <input
                    id="booking-email-input"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="medhat.safari@gmail.com"
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-brand-dark flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-brand-gray" />
                    {t.deliveryDateLabel}
                  </label>
                  <input
                    id="booking-date-input"
                    type="date"
                    required
                    value={formData.deliveryDate}
                    onChange={(e) => setFormData({ ...formData, deliveryDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl text-xs font-bold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50 cursor-pointer"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1 mt-4">
                <label className="text-xs font-bold text-brand-dark">{t.additionalNotes}</label>
                <textarea
                  id="booking-notes-input"
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder={currentLang === 'en' ? 'Address details, landmarks near Al Noor St...' : 'تفاصيل التوصيل، علامات مميزة بالقرب من شارع مانع بن محمد...'}
                  className="w-full px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-[#007aff] focus:ring-1 focus:ring-[#007aff]/50"
                />
              </div>
            </div>

            {/* Submit Action Block */}
            <div className="flex flex-col sm:flex-row items-center justify-between border-t border-black/5 pt-4 md:pt-5 mt-1 md:mt-2 gap-4">
              <p className="text-[10px] text-brand-gray font-sans max-w-sm text-center sm:text-start">
                * {currentLang === 'en' ? 'By booking, you authorize Hawyat Flatbed operators to enter and park the container in compliance with regulations.' : 'بتأكيد الحجز، فإنك تفوض مشغلي "حاويات" لدخول وتنزيل الحاوية في موقع العمل بالتوافق مع المعايير البلدية.'}
              </p>
              
              <button
                id="submit-booking-manifest"
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-bold text-white bg-brand-blue hover:bg-brand-blue/95 flex items-center justify-center gap-2 transition-all duration-300 shadow-lg shadow-brand-blue/20 hover:scale-[1.02] active:scale-95 shrink-0 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{currentLang === 'en' ? 'Processing Booking...' : 'يتم الإرسال...'}</span>
                  </>
                ) : (
                  <span>{t.submitRequest}</span>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation Success screen with exquisite glass effects */
          <div id="booking-success-container" className="pt-16 pb-14 px-8 md:px-12 text-center flex flex-col items-center gap-5 relative z-10">
            <div className="w-16 h-16 rounded-full bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center text-brand-blue animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="max-w-xl">
              <h2 className="text-2xl font-bold text-brand-dark font-sans">
                {t.requestReceivedTitle}
              </h2>
              <p className="text-xs text-brand-gray leading-relaxed mt-3 font-sans">
                {t.requestReceivedBody}
              </p>
            </div>

            {/* Displaying detailed overview summary for medhat.safari@gmail.com */}
            <div className="w-full max-w-md bg-white/70 border border-white/50 p-5 rounded-[24px] text-left text-xs text-brand-dark flex flex-col gap-2.5 font-sans mt-2 shadow-2xl shadow-black/5 backdrop-blur-2xl">
              <span className="text-[10px] font-bold text-brand-gray tracking-wider uppercase font-mono text-center border-b border-black/5 pb-2">
                {currentLang === 'en' ? 'Forwarded Manifest Copy' : 'نسخة مروّسة للطلب الصادر'}
              </span>
              <div className="flex justify-between">
                <span className="text-brand-gray">{t.fullName}:</span>
                <span className="font-bold text-brand-dark">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray">{t.phoneNumber}:</span>
                <span className="font-bold text-brand-dark">{formData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray">{t.emailAddress}:</span>
                <span className="font-bold text-brand-blue">{formData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray">{currentLang === 'en' ? 'Container size' : 'مقاس الحاوية'}:</span>
                <span className="font-bold text-brand-dark">{activeSizeObj.sizeYard} {currentLang === 'en' ? 'Yards' : 'ياردة'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-gray">{t.district}:</span>
                <span className="font-bold text-brand-dark">{formData.location}</span>
              </div>
              <div className="flex justify-between border-t border-black/5 pt-2 font-semibold">
                <span className="text-brand-dark">{currentLang === 'en' ? 'Configured Price' : 'عرض السعر الدقيق'}:</span>
                <span className="text-brand-blue font-mono font-bold text-sm">
                  {formatArabicNumber(calculatedPrice, currentLang)} {t.sar}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-4">
              <a
                id="conf-whatsapp-btn"
                href={`https://wa.me/966552529696?text=${encodeURIComponent(
                  currentLang === 'en'
                    ? `Hello Hawyat logistics! I have just booked dumpster order: Name: ${formData.name}, Phone: ${formData.phone}, Location: ${formData.location}, Size: ${activeSizeObj.sizeYard} Yards. Please expedite!`
                    : `مرحباً شركة حاويات! لقد قمت للتو بطلب حجز حاوية: الاسم: ${formData.name}، الجوال: ${formData.phone}، الحي: ${formData.location}، المقاس: ${activeSizeObj.sizeYard} ياردة. يرجى المتابعة السريعة للتسليم!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 flex items-center justify-center gap-2 shadow-lg hover:scale-105 transition duration-300"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>{t.whatsappUs}</span>
              </a>

              <button
                id="success-back-to-home"
                onClick={() => {
                  setSubmitSuccess(false);
                  onClose();
                }}
                className="px-5 py-2.5 rounded-full text-xs font-bold text-brand-dark bg-white border border-black/10 hover:bg-neutral-50 hover:scale-105 transition-all cursor-pointer"
              >
                {t.backToHome}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
