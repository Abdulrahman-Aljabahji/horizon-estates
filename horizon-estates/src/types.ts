export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  beds: number;
  baths: number;
  sqm: number;
  type: 'Villa' | 'Apartment' | 'Penthouse' | 'Mansion';
  city: string;
  images: string[];
  description: string;
  features: string[];
  coordinates: { lat: number; lng: number };
}

export type Language = 'en' | 'ar' | 'tr';
export type Theme = 'light' | 'dark';
