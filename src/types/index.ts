export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  currency: string;
  images: string[];
  category: string;
  subcategory?: string;
  seller: Seller;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount?: number;
  deliveryType: DeliveryType;
  deliveryOptions: DeliveryOption[];
  certification: CertificationStatus;
  tags: string[];
  createdAt: string;
  isFavorite?: boolean;
}

export type DeliveryType = 'warehouse' | 'direct' | 'cargo';

export interface DeliveryOption {
  id: string;
  name: string;
  type: 'express' | 'standard' | 'economy' | 'cargo';
  estimatedDays: { min: number; max: number };
  price: number;
  cargoPartner?: string;
  route?: string;
}

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  rating: number;
  salesCount: number;
  businessType: 'individual' | 'small_business' | 'enterprise';
  country: string;
  memberSince: string;
  subscriptionPlan?: SubscriptionPlan;
}

export type CertificationStatus = 'certified' | 'pending' | 'not_certified';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  productCount: number;
  subcategories?: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  productCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedDelivery?: DeliveryOption;
}

export interface Order {
  id: string;
  items: CartItem[];
  status: OrderStatus;
  totalPrice: number;
  deliveryPrice: number;
  createdAt: string;
  estimatedDelivery?: string;
  trackingNumber?: string;
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'in_transit'
  | 'customs'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'refunded';

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  priceStars: number;
  period: 'month' | 'quarter' | 'year';
  features: string[];
  maxListings: number;
  priorityPlacement: boolean;
  analyticsAccess: boolean;
  cargoDiscount: number;
  commissionRate: number;
}

export interface VerificationRequest {
  id: string;
  userId: string;
  businessName: string;
  businessType: 'individual' | 'small_business' | 'enterprise';
  documents: Document[];
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
}

export interface Document {
  id: string;
  type: 'passport' | 'business_license' | 'tax_id' | 'certificate' | 'receipt';
  name: string;
  url: string;
  verified: boolean;
}

export interface CargoRoute {
  id: string;
  origin: string;
  destination: string;
  cargoPartner: string;
  estimatedDays: { min: number; max: number };
  pricePerKg: number;
  minWeight: number;
  maxWeight: number;
  customsIncluded: boolean;
  insuranceIncluded: boolean;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  gradient: string;
  link: string;
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  phone?: string;
  email?: string;
  isSeller: boolean;
  isVerified: boolean;
  balance: number;
  ordersCount: number;
  favoritesCount: number;
}

export interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  close: () => void;
  requestFullscreen: () => void;
  isFullscreen: boolean;
  MainButton: {
    text: string;
    color: string;
    textColor: string;
    isVisible: boolean;
    isActive: boolean;
    show: () => void;
    hide: () => void;
    onClick: (callback: () => void) => void;
    offClick: (callback: () => void) => void;
    setText: (text: string) => void;
    enable: () => void;
    disable: () => void;
  };
  BackButton: {
    isVisible: boolean;
    show: () => void;
    hide: () => void;
    onClick: (callback: () => void) => void;
    offClick: (callback: () => void) => void;
  };
  themeParams: {
    bg_color?: string;
    text_color?: string;
    hint_color?: string;
    link_color?: string;
    button_color?: string;
    button_text_color?: string;
    secondary_bg_color?: string;
    header_bg_color?: string;
    accent_text_color?: string;
    section_bg_color?: string;
    section_header_text_color?: string;
    subtitle_text_color?: string;
    destructive_text_color?: string;
  };
  initDataUnsafe: {
    user?: {
      id: number;
      first_name: string;
      last_name?: string;
      username?: string;
      language_code?: string;
      photo_url?: string;
    };
  };
  colorScheme: 'light' | 'dark';
  viewportHeight: number;
  viewportStableHeight: number;
  isExpanded: boolean;
  platform: string;
  version: string;
  HapticFeedback: {
    impactOccurred: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => void;
    notificationOccurred: (type: 'error' | 'success' | 'warning') => void;
    selectionChanged: () => void;
  };
  openInvoice: (url: string, callback?: (status: string) => void) => void;
  setHeaderColor: (color: string) => void;
  setBackgroundColor: (color: string) => void;
  enableClosingConfirmation: () => void;
  disableClosingConfirmation: () => void;
}

declare global {
  interface Window {
    Telegram?: {
      WebApp: TelegramWebApp;
    };
  }
}
