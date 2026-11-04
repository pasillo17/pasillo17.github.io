export interface Artist {
  id: number;
  name: string;
  image: string;
  role?: string;
  highlight?: string;
  streams?: string;
}

export interface Release {
  id: number;
  title: string;
  artist: string;
  image: string;
  link: string;
  color?: string; // Hex color for the glow effect
  audio?: string; // URL to the audio file
  streams?: string;
  tag?: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceUnit: string;
  features: string[];
  recommended?: boolean;
  ctaText: string;
  icon: 'mic' | 'waveform' | 'disc' | 'crown';
  idealFor?: string;
  spotsLeft?: number;
  installments?: string;
  valueAnchor?: string;
  deliveryTime?: string;
}

export interface Testimonial {
  id: number;
  artist: string;
  track: string;
  quote: string;
  metric: string;
  planUsed: string;
  avatar: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface EquipmentItem {
  id: number;
  title: string;
  description: string;
  icon: 'settings' | 'ear' | 'light';
}

export interface Course {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  features: string[];
  ctaLink: string;
}