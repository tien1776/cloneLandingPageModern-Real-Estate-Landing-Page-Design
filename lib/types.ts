export type PropertyType = "Apartments" | "Villas" | "Houses" | "Penthouses";

export type PropertyStatus = "For Sale" | "For Rent" | "New Listing";

export type PriceBand = "under-1m" | "1m-3m" | "3m-6m" | "6m-plus";

export type PriceUnit = "sale" | "month";

export interface Property {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  location: string;
  type: PropertyType;
  status: PropertyStatus;
  price: string;
  priceValue: number;
  priceUnit: PriceUnit;
  beds: number;
  baths: number;
  area: number;
  parking: number;
  yearBuilt: number;
  image: string;
  imageAlt: string;
  description: string[];
  features: string[];
}

export interface PropertyCategory {
  name: PropertyType;
  tagline: string;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  quote: string;
  image: string;
}

export interface Insight {
  slug: string;
  title: string;
  category: string;
  date: string;
  dateLabel: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  paragraphs: string[];
  quote: string;
}

export interface PriceBandOption {
  value: PriceBand;
  label: string;
  min: number;
  max: number;
}

export interface SearchFilters {
  location?: string;
  type?: PropertyType;
  price?: PriceBand;
  status?: PropertyStatus;
}

export interface SearchFormValues {
  location: string;
  type: "" | PropertyType;
  price: "" | PriceBand;
}
