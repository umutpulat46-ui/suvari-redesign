export type CategorySlug =
  | 'takim-elbise'
  | 'smokin-damatlik'
  | 'gomlek'
  | 'ceket'
  | 'pantolon'
  | 'dis-giyim'
  | 'ayakkabi-aksesuar';

export type FitType = 'Slim Fit' | 'Regular Fit' | 'Kruvaze' | 'Tailored Fit';

export type ProductBadge = 'YENİ' | 'İNOVATİF' | 'SEZON İNDİRİMİ' | null;

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductSize {
  label: string;
  stock: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  fit: FitType;
  drops?: string[];
  price: number;
  originalPrice?: number;
  badge: ProductBadge;
  colors: ProductColor[];
  sizes: ProductSize[];
  images: string[];
  fabric: string;
  innovativeFeatures: string[];
  care: string;
  description: string;
  pairedWith: string[];
  featured: boolean;
}

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  fit: FitType;
  size: string;
  drop?: string;
  color: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
}

export interface QuoteItemBreakdown {
  productId: string;
  slug: string;
  name: string;
  size: string;
  color: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface QuoteResponse {
  items: QuoteItemBreakdown[];
  itemCount: number;
  subtotal: number;
  bundleDiscount: number;
  bundleApplied: boolean;
  bundleMessage: string;
  couponCode: string | null;
  couponDiscount: number;
  couponValid: boolean;
  couponMessage: string | null;
  shipping: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  total: number;
  frizbiPointsEarned: number;
  installmentMonthly: number;
}

export interface LookbookItemRef {
  slug: string;
  role: string;
}

export interface LookbookOutfit {
  id: string;
  slug: string;
  title: string;
  occasion: string;
  subtitle: string;
  description: string;
  heroImage: string;
  bundleDiscountPercent: number;
  items: LookbookItemRef[];
}

export interface StoreLocation {
  id: string;
  city: string;
  district: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  isFlagship?: boolean;
}

export interface OrderRequest {
  customer: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    notes?: string;
  };
  deliveryMethod: 'kargo' | 'magaza';
  pickupStoreId?: string;
  paymentMethod: 'kart' | 'kapida';
  couponCode?: string;
  items: {
    productId: string;
    size: string;
    drop?: string;
    color: string;
    quantity: number;
  }[];
}

export interface OrderConfirmation {
  orderNumber: string;
  status: 'ONAYLANDI';
  createdAt: string;
  estimatedDelivery: string;
  deliveryMethod: 'kargo' | 'magaza';
  pickupStoreName?: string;
  customerName: string;
  quote: QuoteResponse;
}

export interface AppointmentRequest {
  storeId: string;
  service: string;
  date: string;
  time: string;
  fullName: string;
  phone: string;
  notes?: string;
}

export interface AppointmentConfirmation {
  reservationCode: string;
  status: 'ONAYLANDI';
  storeId: string;
  storeName: string;
  storeAddress: string;
  service: string;
  date: string;
  time: string;
  fullName: string;
}
