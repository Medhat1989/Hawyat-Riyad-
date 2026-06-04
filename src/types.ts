export type Language = 'en' | 'ar';

export type Page = 'home' | 'services' | 'about' | 'contact';

export interface BoxContainerSize {
  id: string;
  sizeYard: number;
  dimensionsEn: string;
  dimensionsAr: string;
  capacityEn: string;
  capacityAr: string;
  bestForEn: string;
  bestForAr: string;
  priceEstimate: number;
  image: string;
}

export interface BookingForm {
  name: string;
  phone: string;
  email: string;
  sizeId: string;
  duration: 'daily' | 'weekly' | 'monthly';
  wasteType: 'construction' | 'household' | 'garden' | 'concrete';
  location: string;
  deliveryDate: string;
  notes?: string;
  price?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

export interface FaqItem {
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
}
