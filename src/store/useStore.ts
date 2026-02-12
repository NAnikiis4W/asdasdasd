import { create } from 'zustand';
import type { CartItem, Product } from '../types';
import { products } from '../data/mockData';

export type ThemeMode = 'dark' | 'light';

interface AppState {
  products: Product[];
  favorites: string[];
  toggleFavorite: (productId: string) => void;

  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemsCount: () => number;

  searchQuery: string;
  setSearchQuery: (query: string) => void;

  activeTab: string;
  setActiveTab: (tab: string) => void;

  theme: ThemeMode;
  toggleTheme: () => void;

  isVerified: boolean;
  setVerified: (verified: boolean) => void;
  currentSubscription: string | null;
  setSubscription: (plan: string | null) => void;
}

export const useStore = create<AppState>((set, get) => ({
  products,
  favorites: [],
  toggleFavorite: (productId) =>
    set((state) => ({
      favorites: state.favorites.includes(productId)
        ? state.favorites.filter((id) => id !== productId)
        : [...state.favorites, productId],
    })),

  cart: [],
  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        cart: [...state.cart, { product, quantity: 1, selectedDelivery: product.deliveryOptions[0] }],
      };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    })),
  updateCartQuantity: (productId, quantity) =>
    set((state) => ({
      cart: quantity <= 0
        ? state.cart.filter((item) => item.product.id !== productId)
        : state.cart.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
    })),
  clearCart: () => set({ cart: [] }),
  getCartTotal: () => {
    const { cart } = get();
    return cart.reduce(
      (total, item) =>
        total + item.product.price * item.quantity + (item.selectedDelivery?.price || 0),
      0
    );
  },
  getCartItemsCount: () => {
    const { cart } = get();
    return cart.reduce((total, item) => total + item.quantity, 0);
  },

  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),

  theme: 'dark',
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      return { theme: next };
    }),

  isVerified: false,
  setVerified: (verified) => set({ isVerified: verified }),
  currentSubscription: null,
  setSubscription: (plan) => set({ currentSubscription: plan }),
}));
