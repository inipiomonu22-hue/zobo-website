export type AvailabilityStatus = 'Available' | 'Limited Batch' | 'Out of Stock';

export type ProductCategory =
  | 'Classic Hibiscus'
  | 'Botanical & Citrus'
  | 'Spiced Infusions'
  | 'Reserve Collection';

export interface ProductOption {
  id: string;
  size: string;
  packaging: string;
  price: number;
  availability: AvailabilityStatus;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  flavourNotes: string;
  shortDescription: string;
  fullDescription: string;
  servingNotes: string;
  image: string;
  imageAlt: string;
  galleryImages: Array<{
    src: string;
    alt: string;
  }>;
  options: ProductOption[];
  featured: boolean;
}

export interface CartItem {
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  optionId: string;
  size: string;
  packaging: string;
  unitPrice: number;
  quantity: number;
}

export interface CustomerOrderDetails {
  fullName: string;
  phone: string;
  email: string;
  deliveryAddress: string;
  orderNotes: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Glass Servings' | 'Bottles & Lineup' | 'Lifestyle & Fruit';
  caption: string;
  src: string;
  alt: string;
}

export interface VideoAdItem {
  id: string;
  title: string;
  subtitle: string;
  durationLabel: string;
  videoSrc: string;
  posterSrc: string;
  caption: string;
}

export interface CustomerReview {
  id: string;
  authorName: string;
  location?: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface BrandConfig {
  brandName: string;
  tagline: string;
  subline: string;
  currencyCode: 'ZAR';
  currencySymbol: 'R';
  officialStickerPath: string;
  whatsapp: {
    number: string;
    displayNumber: string;
    directUrl: string;
    generalEnquiryMessage: string;
    heroOrderMessage: string;
  };
  contact: {
    phone: string;
    email: string;
    address: string;
    businessHours: string;
  };
  social: {
    instagramUrl: string;
    instagramHandle: string;
    facebookUrl: string;
    facebookHandle: string;
    tiktokUrl: string;
    tiktokHandle: string;
    xUrl: string;
    xHandle: string;
  };
}
