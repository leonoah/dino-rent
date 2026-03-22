export interface Dinosaur {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  mainImage: string;
  gallery: string[];
  videoUrl: string | null;
  sizeHeightCm: number;
  sizeLengthCm: number;
  priceFrom: number;
  dangerLevel: 1 | 2 | 3 | 4 | 5;
  isKidFriendly: boolean;
  isFeatured: boolean;
  availability: boolean;
  locationAvailability: string[];
  tags: string[];
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  icon: string;
  count: number;
}

export interface Testimonial {
  id: string;
  customerName: string;
  customerRole: string;
  content: string;
  rating: 1 | 2 | 3 | 4 | 5;
  dinosaurId: string | null;
}

export interface RentalInquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  eventDate: string;
  eventLocation: string;
  eventType: string;
  participantsCount?: number;
  dinosaurId?: string;
  dinosaurNameFree?: string;
  notes?: string;
  status: 'new' | 'in_review' | 'quoted' | 'confirmed' | 'closed';
  adminNotes?: string;
  createdAt: string;
}

export type FilterValues = {
  search: string;
  categoryId: string | null;
  minPrice: number;
  maxPrice: number;
  isKidFriendly: boolean | null;
  dangerLevels: number[];
  availableOnly: boolean;
  sortBy: 'popularity' | 'price_asc' | 'price_desc' | 'name' | 'newest';
};
