import { BoxContainerSize, FaqItem } from './types';

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/hawayatez?igsh=dG00M2N4eDEwNnE4',
  snapchat: 'https://www.snapchat.com/@hawayatez?share_id=7Vn56rLJMKc&locale=ar-SA',
  tiktok: 'https://www.tiktok.com/@hawayatez?_r=1&_t=ZS-96d3CFPfXAl',
  x: 'https://x.com/hawayatez',
  whatsapp: 'https://wa.me/966552529696',
  email: 'hawayatez@gmail.com',
  mobile: '+966552529696',
  addressEn: 'Mani Ibn Muhammad St, Al Noor Dist, Riyadh, Saudi Arabia',
  addressAr: 'شارع مانع بن محمد، حي النور، الرياض، المملكة العربية السعودية',
};

export const RIYADH_DISTRICTS_EN = [
  'Al Noor', 'Al Malaz', 'Al Olaya', 'Al Yasmin', 'Al Narjis', 
  'Al Sahafah', 'Al Aqeeq', 'Al Qairawan', 'Diplomatic Quarter',
  'Al Quds', 'Al Rawdah', 'Al Hamra', 'Al Ghadir', 'Al Mursalat',
  'Al Sulaimaniyah', 'Ash Shuhada', 'Al Izdihar', 'Al Malqa'
];

export const RIYADH_DISTRICTS_AR = [
  'حي النور', 'الملز', 'العليا', 'الياسمين', 'النرجس', 
  'الصحافة', 'العقيق', 'القيروان', 'الحي الدبلوماسي',
  'القدس', 'الروضة', 'الحمراء', 'الغدير', 'المرسلات',
  'السليمانية', 'الشهداء', 'الازدهار', 'الملقا'
];

export const DUMPSTER_SIZES: BoxContainerSize[] = [
  {
    id: '10yd',
    sizeYard: 10,
    dimensionsEn: '3.6m x 1.8m x 1.2m',
    dimensionsAr: '٣.٦ م × ١.٨ م × ١.٢ م',
    capacityEn: 'Equivalent to 3-4 pickup truck loads',
    capacityAr: 'ما يعادل حمولة ٣ إلى ٤ سيارات نقل صغيرة',
    bestForEn: 'Garages, small home renovations, and yard cleanups',
    bestForAr: 'تنظيف المخازن، ترميم المنازل البسيطة، ومخلفات الحدائق',
    priceEstimate: 450,
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=600', // Dumpster / industrial texture
  },
  {
    id: '12yd',
    sizeYard: 12,
    dimensionsEn: '4.2m x 1.8m x 1.3m',
    dimensionsAr: '٤.٢ م × ١.٨ م × ١.٣ م',
    capacityEn: 'Equivalent to 4-5 pickup truck loads',
    capacityAr: 'ما يعادل حمولة ٤ إلى ٥ سيارات نقل صغيرة',
    bestForEn: 'Kitchen remodeling, small roof replacements, garden clutter',
    bestForAr: 'تجديد المطابخ، استبدال جزء من الأسقف، ومخلفات البستنة الكبيرة',
    priceEstimate: 450,
    image: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=600', // Recycling / steel containers
  },
  {
    id: '20yd',
    sizeYard: 20,
    dimensionsEn: '6.1m x 2.4m x 1.4m',
    dimensionsAr: '٦.١ م × ٢.٤ م × ١.٤ م',
    capacityEn: 'Equivalent to 8 pickup truck loads',
    capacityAr: 'ما يعادل حمولة ٨ سيارات نقل صغيرة',
    bestForEn: 'Medium renovations, floor tiles removals, large deck repairs',
    bestForAr: 'الترميمات المتوسطة، إزالة بلاط الأرضيات، وإصلاحات الأفنية الكبيرة',
    priceEstimate: 850,
    image: 'https://images.unsplash.com/photo-1595275372297-f01b4bfaf062?auto=format&fit=crop&q=80&w=600', // Containers yard
  },
  {
    id: '30yd',
    sizeYard: 30,
    dimensionsEn: '6.1m x 2.4m x 1.8m',
    dimensionsAr: '٦.١ م × ٢.٤ م × ١.٨ م',
    capacityEn: 'Equivalent to 12 pickup truck loads',
    capacityAr: 'ما يعادل حمولة ١٢ سيارة نقل صغيرة',
    bestForEn: 'Major home additions, full office cleanups, massive green waste',
    bestForAr: 'التوسعات السكنية الكبيرة، تفريغ كلي للمكاتب، وإزالة أوراق الشجر الكثيفة',
    priceEstimate: 1250,
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=600', // construction site
  },
  {
    id: '40yd',
    sizeYard: 40,
    dimensionsEn: '6.1m x 2.4m x 2.4m',
    dimensionsAr: '٦.١ م × ٢.٤ م × ٢.٤ م',
    capacityEn: 'Equivalent to 16 pickup truck loads',
    capacityAr: 'ما يعادل حمولة ١٦ سيارة نقل صغيرة',
    bestForEn: 'Heavy commercial construction, demolition projects, industrial waste',
    bestForAr: 'الإنشاءات التجارية الضخمة، مشاريع الهدم، والنفايات للمصانع الكبرى',
    priceEstimate: 1650,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600', // industrial skyscraper
  }
];

export const FAQS: FaqItem[] = [
  {
    questionEn: 'What types of waste are NOT permitted?',
    questionAr: 'ما هي أنواع النفايات غير المسموح بها؟',
    answerEn: 'Hazardous chemicals, medical waste, batteries, wet paint, and highly flammable propellants are strictly prohibited. Soil, concrete, green waste, and construction debris are perfectly fine!',
    answerAr: 'المواد الكيميائية الخطرة، والنفايات الطبية، والبطاريات، والطلاء السائل، والمواد سريعة الاشتعال محظورة تماماً. بينما تعتبر التربة والخرسانة ومخلفات البستنة والأنقاض مقبولة تماماً!',
  },
  {
    questionEn: 'Do you deliver everywhere in Riyadh?',
    questionAr: 'هل تقومون بالتوصيل لكافة أحياء الرياض؟',
    answerEn: 'Yes, Hawyat operates across all districts of Riyadh. Our fleet of logistics heavy-haul flatbeds will place the container exactly where required with precision.',
    answerAr: 'نعم، تعمل شركة حاويات "Hawyat" في جميع أحياء الرياض. سيقوم أسطولنا اللوجستي من الشاحنات الثقيلة بوضع الحاويات في المكان الذي تطلبه بدقة تامة.',
  },
  {
    questionEn: 'Is there any space requirement for setup?',
    questionAr: 'هل هناك متطلبات مساحة كافية لتثبيت الحاوية؟',
    answerEn: 'Yes, a clear path of approximately 3 meters wide and double the container height is ideal for safe flatbed delivery and pickup operations without disturbing neighbors.',
    answerAr: 'نعم، يفضل توفر مسار خالٍ بعرض ٣ أمتار تقريباً وضعف ارتفاع الحاوية لعملية تسليم وتنزيل آمنة للسطحة دون إزعاج الجيران.',
  }
];

export const TRANSLATIONS = {
  en: {
    brand: 'Hawyat',
    subtitle: 'DUMP CONTAINERS & LOGISTICS',
    tagline: 'Modern Logistics for Big Waste',
    home: 'Home',
    services: 'Services',
    about: 'About Us',
    contact: 'Contact Us',
    arabic: 'العربية',
    english: 'English',
    orderNow: 'Book a Container',
    calculateQuote: 'Book Now & Get Quote',
    callUs: 'Call Us Now',
    whatsappUs: 'WhatsApp Direct',
    getInTouch: 'Get in Touch',
    address: 'Address',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    riyadhBranch: 'Riyadh Main Branch',
    copyright: '© 2026 Hawyat. All rights reserved. Premium Dump Container Logistics in Saudi Arabia.',
    
    // Hero
    heroTitle: 'Ultra-Reliable Dump Container Logistics in Riyadh',
    heroDesc: 'Renting premium 12 yard dumpsters with effortless tracking, professional flatbed logistics, and 1-hour fast response.',
    statsActive: 'Active Containers',
    statsDelivery: '1Hr Fast Delivery',
    statsRating: '5-Star Servicing',
    statsClients: 'Happy Clients',
    
    // Features / Parallax Section
    experienceTitle: 'The Liquid Waste & Rubble Standard',
    experienceDesc: 'At Hawyat, we elevate waste management logistics to an art of seamless operations, using elite flatbeds and precise container allocations.',
    featGlassEffect: 'Apple Glass Precision',
    featGlassDesc: 'We place containers exactly where they cause zero strain on your paving, complete with aesthetic wooden planks for surface preservation.',
    featFastDelivery: 'Real-time Deployment',
    featFastDesc: 'Riyadh wide logistics operations powered by smart scheduling routes that respect municipal traffic hours.',
    
    // Services Page
    ourFleet: 'Our Container Fleet & Sizes',
    fleetDesc: 'Select the optimal volume for your construction, residential, or commercial logistics operations. Real-time pricing with immediate deployment.',
    dimensions: 'Dimensions',
    capacity: 'Approximate Capacity',
    suitableFor: 'Best Suited For',
    estimatePrice: 'Base Price Estimate',
    sar: 'SAR',
    rentNow: 'Request This Container',
    heavyLoadWarning: 'Heavy load restrictions apply. Exceeding rim heights may lead to transport non-compliance under Riyadh municipal laws.',
    
    // About Us Page
    ourMissionTitle: 'Driven by Modern Logistics, Powered by Riyadh Vision 2030',
    aboutParagraph1: 'Hawyat established its roots in Riyadh as a logistics-first developer. We set out to streamline dump containers rentals. Rather than dealing with unpredictable times and uncooperative logistics, Hawyat brings Swiss-watch reliability to Saudi construction and waste clearing projects.',
    aboutParagraph2: 'Backed by state-of-the-art heavy-payload flatbeds, we integrate safety procedures with modern cloud dispatching. Whether you require a single 12-yard container for a kitchen renovation in Al Malqa, or a fleet of fifty 12-yard containers for commercial excavation in Olaya, we deliver precision.',
    greenCommitmentTitle: 'Environment & Riyadh Clean Initiatives',
    greenCommitmentDesc: 'We strictly follow Saudi Environmental protection protocols. Waste collected in Hawyat containers is routed to authorized Riyadh municipal sorting stations, advancing recycling quotas up to 45% for green and construction elements.',
    
    // Contact Us Page
    getFreeQuoteText: 'Have a special inquiry or multiple sites? Contact our 24/7 commercial logistics team immediately.',
    visitOurOffice: 'Visit Our Logistics Hub',
    followUsOnSocials: 'Follow Our Media Channels',
    quickMessageTitle: 'Send Instant Logistics Request',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    emailAddress: 'Email Address',
    district: 'Riyadh District / Delivery Location',
    containerSizeRequired: 'Required Container Size',
    rentalDuration: 'Rental Duration',
    wasteTypeLabel: 'Primary Waste Type',
    deliveryDateLabel: 'Select Delivery Date',
    additionalNotes: 'Special Instructions / Access Details',
    submitRequest: 'Submit Formal Booking',
    requestReceivedTitle: 'Logistics Request Dispatched!',
    requestReceivedBody: 'Your booking has been forwarded to the Hawyat Dispatch Center. A confirmation email and scheduling manifest has been sent to medhat.safari@gmail.com and a text notification is on its way to your phone.',
    backToHome: 'Back to Home',
    
    // Form Dropdowns & Values
    daily: 'Daily Rental',
    weekly: 'Weekly Rental (Most Popular)',
    monthly: 'Monthly Commercial Deal',
    wasteConstruction: 'Construction Debris & Concrete',
    wasteHousehold: 'Household Cleanout & Furniture',
    wasteGarden: 'Organic Garden Waste & Wood',
    wasteConcrete: 'Pure Concrete / Soil Excavation',
    
    // Calculator Form
    calcTitle: 'Real-Time Logistics Configurator',
    calcSubtitle: 'Configure your container size, location and period below to get an instant quote and book.',
    estimatedTotal: 'Estimated Logistics Quote',
    availabilityActive: 'Container Availability',
    availableNow: 'Containers Ready in your sector',
    highDemand: 'High Demand Area - Priority Booking Recommended',
    bookOrder: 'Finalize Reservation Now',
    
    // FAQs
    frequentlyAskedQuestions: 'Frequently Asked Questions',
    faqSubtitle: 'Learn more about Riyadh municipal compliance, permit requirements, and drop-off guidelines.',
    
    // Chat Widget
    chatHeader: 'Hawyat Assistant',
    chatOnlineStatus: 'Live Dispatch Specialist',
    chatInitialHello: 'Welcome to Hawyat Logistics! I can assist with dumpster rental availability in Riyadh, confirm our 12 yard container option, or calculate quotes. Please let me know how I can help, or fill out the express form!',
    chatPlaceholderEn: 'Type your question or location in Riyadh...',
    chatFormPrompt: 'Please share your details (Name, Phone, Email, Location, Type of Service) here or in our chat so I can finalize your reservation and automate your notification to medhat.safari@gmail.com!',
    fillFormButton: 'Open Express Booking Booking',
    aiFormShortcut: 'Auto-fill Booking Details',
    extractedLeadTitle: 'Dynamic Form Received!',
    whatsappFloatingText: 'WhatsApp Dispatch',
  },
  ar: {
    brand: 'حاويات',
    subtitle: 'حاويات النفايات والخدمات اللوجستية',
    tagline: 'خدمات لوجستية حديثة للنفايات الضخمة وكبيرة الحجم',
    home: 'الرئيسية',
    services: 'خدماتنا',
    about: 'من نحن',
    contact: 'اتصل بنا',
    arabic: 'العربية',
    english: 'English',
    orderNow: 'احجز حاوية الآن',
    calculateQuote: 'احجز الآن واحصل على عرض سعر',
    callUs: 'اتصل بنا الآن',
    whatsappUs: 'الواتساب المباشر',
    getInTouch: 'تواصل معنا',
    address: 'العنوان',
    emailLabel: 'البريد الإلكتروني',
    phoneLabel: 'الجوال',
    riyadhBranch: 'فرع الرياض الرئيسي',
    copyright: '© ٢٠٢٦ حاويات "Hawyat". جميع الحقوق محفوظة. خدمات لوجستية ممتازة لحاويات الأنقاض والنفايات بالرياض.',
    
    // Hero
    heroTitle: 'الخدمات اللوجستية المتطورة لحاويات النفايات بالرياض',
    heroDesc: 'نوفر حاويات أنقاض وبناء متميزة ١٢ ياردة، مع أسهل تتبع، ولوجستيات شاحنات سطحة احترافية، وتوصيل واستجابة سريعة في غضون ساعة واحدة.',
    statsActive: 'حاوية نشطة حالياً',
    statsDelivery: 'توصيل خلال ساعة',
    statsRating: 'تقييم ٥ نجوم ممتاز',
    statsClients: 'عميل راضٍ وسعيد',
    
    // Features / Parallax Section
    experienceTitle: 'المعيار المتطور لإدارة الأنقاض والنفايات اللوجستية',
    experienceDesc: 'في حاويات "Hawyat"، نرتقي بلوجستيات نقل الأنقاض والترميم إلى فن حقيقي من السلاسة التشغيلية والدقة المطلقة.',
    featGlassEffect: 'تأثير زجاج Apple الفاخر',
    featGlassDesc: 'نضع الحاويات بدقة على ألواح خشبية لامتصاص الصدمات وحماية الأرضيات والأرصفة الفاخرة بشكل كامل من أي كشط.',
    featFastDelivery: 'نشر فوري عبر الأقمار الصناعية',
    featFastDesc: 'عمليات لوجستية على نطاق الرياض مدفوعة بجدولة ذكية تحترم ساعات منع التجوال البلدي للشاحنات.',
    
    // Services Page
    ourFleet: 'أسطول حاوياتنا الفاخر ومقاساتها',
    fleetDesc: 'اختر السعة المثالية لعمليات البناء أو الترميم السكني أو التجاري. احصل على كشف فوري بالأسعار مع فرصة التسليم السريع.',
    dimensions: 'الأبعاد القياسية',
    capacity: 'السعة التقريبية للحاوية',
    suitableFor: 'مناسبة بشكل خاص لـ',
    estimatePrice: 'عرض السعر الأساسي التقريبي',
    sar: 'ريال سعودي',
    rentNow: 'اطلب هذه الحاوية الآن',
    heavyLoadWarning: 'تطبق قيود إضافية على الحمولات الزائدة والأنقاض الثقيلة للغاية. قد يؤدي تجاوز الارتفاع المحدد للحاوية إلى مخالفات نقل بلدية في مدينة الرياض.',
    
    // About Us Page
    ourMissionTitle: 'لوجستيات عصرية مدفوعة برؤية المملكة ٢٠٣٠',
    aboutParagraph1: 'تأسست شركة "حاويات" في مدينة الرياض برؤية لوجستية خالصة تهدف إلى إعادة هيكلة وتطوير قطاع تأجير حاويات الأنقاض ومخلفات البناء. بدلاً من التعامل مع الأوقات العشوائية وعدم التعاون، تقدم "Hawyat" التزاماً دقيقاً كالساعة السويسرية لقطاع المقاولات والترميم الفردي بالمملكة.',
    aboutParagraph2: 'بدعم من أسطول متطور من شاحنات السطحة ذات الحمولات الضخمة والجدولة السحابية المتقدمة لعمليات التوصيل والجمع، نلتزم بتسليم آمن ونظيف. سواء كنت بحاجة لحاوية ١٢ ياردة لترميم مطبخ في حي الملقا، أو كنت تبحث عن أسطول مكون من خمسين حاوية مقاس ١٢ ياردة لموقع حفر تجاري ضخم في حي العليا، فإننا نوفر الكفاءة دون تراجع.',
    greenCommitmentTitle: 'الالتزام البيئي ومبادرات الرياض الخضراء',
    greenCommitmentDesc: 'نحن نتبع بروتوكولات حماية البيئة الصارمة بالمملكة. يتم فرز وتوزيع النفايات والأنقاض المجمعة عبر شاحناتنا وتوجيهها لمحطات تجميع وفرز تابعة لأمانة الرياض، للمساهمة في تحقيق نسب تدوير تصل لـ ٤٥٪ من مخلفات البناء والمساحات الخضراء.',
    
    // Contact Us Page
    getFreeQuoteText: 'لديك مشروع ضخم أو مواقع تصنيع متعددة بالرياض؟ تواصل مع أسطول الدعم اللوجستي التجاري على مدار ٢٤ ساعة الآن.',
    visitOurOffice: 'تفضل بزيارة مركزنا اللوجستي الرئيسي',
    followUsOnSocials: 'تابع قنوات إعلامنا عبر التواصل الاجتماعي',
    quickMessageTitle: 'أرسل طلباً لوجستياً فورياً للحجز',
    fullName: 'الاسم الكامل',
    phoneNumber: 'رقم الجوال النشط',
    emailAddress: 'عنوان البريد الإلكتروني',
    district: 'حي الرياض / موقع التسليم المطلوب',
    containerSizeRequired: 'مقاس الحاوية المطلوب',
    rentalDuration: 'مدة الإيجار المطلوبة',
    wasteTypeLabel: 'نوع النفايات الغالب',
    deliveryDateLabel: 'حدد وقت وتاريخ التسليم',
    additionalNotes: 'تعليمات خاصة / تفاصيل الوصول والدخول للموقع',
    submitRequest: 'أرسل طلب الحجز الرسمي',
    requestReceivedTitle: 'تم إرسال طلبك اللوجستي بنجاح!',
    requestReceivedBody: 'تم توجيه طلبك فوراً إلى مركز توجيه العمليات اللوجستية لشركة "حاويات". تم إرسال نسخة من الفاتورة الرقمية وتفاصيل الجدولة إلى medhat.safari@gmail.com كما سيصلك إشعار عبر الجوال قريباً.',
    backToHome: 'العودة للرئيسية',
    
    // Form Dropdowns & Values
    daily: 'إيجار يومي',
    weekly: 'إيجار أسبوعي شامل (الأكثر طلباً)',
    monthly: 'عرض إيجار شهري للمشاريع',
    wasteConstruction: 'أنقاض بناء ومخلفات خرسانية ثقيلة',
    wasteHousehold: 'تنظيف منازل وأثاث ومخلفات عامة',
    wasteGarden: 'أوراق حدائق ومخلفات خشبية عضوية',
    wasteConcrete: 'صبات خرسانية / حفر وتربة نقية',
    
    // Calculator Form
    calcTitle: 'معدّل الجدولة والأسعار الذكية الفورية',
    calcSubtitle: 'اضبط مقاس الحاوية، وموقع حي التوصيل بالرياض، ومدة الإيجار للحصول على كشف سعر ذكي فوري وحجز مباشر.',
    estimatedTotal: 'القيمة التقريبية لإجمالي التكلفة اللوجستية',
    availabilityActive: 'حالة توفر حاويات الأنقاض حالياً',
    availableNow: 'حاويات جاهزة للاستلام والنقل فوراً في قطاعك',
    highDemand: 'الطلب مرتفع جداً في قطاعك - نوصي بالحجز العاجل لتأمين الشاحنة',
    bookOrder: 'أكد حجز الحاوية الآن',
    
    // FAQs
    frequentlyAskedQuestions: 'الأسئلة الأكثر شيوعاً بالرياض',
    faqSubtitle: 'اطلع على تفاصيل الامتثال لشهادة امتثال المباني والبلدية وموجهات المواقع.',
    
    // Chat Widget
    chatHeader: 'مساعد شركة حاويات الذكي',
    chatOnlineStatus: 'لوجستي توجيه العمليات الفوري',
    chatInitialHello: 'مرحباً بك في شركة حاويات "Hawyat" اللوجستية بالرياض! أنا هنا لمساعدتك في تأجير حاويات مخلفات الأنقاض بمقاس ١٢ ياردة والإجابة عن الأسعار. لا تتردد في كتابة استفسارك أو تعبئة نموذج الحجز السريع المباشر وتجربته!',
    chatPlaceholderEn: 'اكتب استفسارك أو موقعك بالرياض هنا...',
    chatFormPrompt: 'يسعدني حجز حاويتك! يرجى مشاركة تفاصيلك هنا (الاسم، الجوال، البريد الإلكتروني، الحي، نوع الحاوية والخدمة) في الدردشة أو تعبئته لإرسال تأكيد آلي فوري إلى medhat.safari@gmail.com!',
    fillFormButton: 'افتح الحجز السريع المباشر',
    aiFormShortcut: 'تعبئة مستندات الحاوية آلياً',
    extractedLeadTitle: 'تم استخراج وتوصيل النموذج بنجاح!',
    whatsappFloatingText: 'الرد اللوجستي السريع',
  }
};
