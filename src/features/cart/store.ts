import { create } from "zustand";

import type { Product } from "../../types/product";

export type CartItem = {
  product: Product;
  quantity: number;
  levelPedas?: string;
  catatan?: string;
};

type CartState = {
  items: CartItem[];
  addItem: (product: Product) => void;
  clearCart: () => void;
  removeItem: (productId: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  totalItems: () => number;
  totalPrice: () => number;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addItem: (product) =>
    set((state) => {
      const existing = state.items.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
          ),
        };
      }
      return { items: [...state.items, { product, quantity: 1 }] };
    }),
  clearCart: () => set({ items: [] }),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    })),
  setQuantity: (productId, quantity) =>
    set((state) => ({
      items: state.items
        .map((item) => (item.product.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item))
        .filter((item) => item.quantity > 0),
    })),
  totalItems: () => get().items.reduce((total, item) => total + item.quantity, 0),
  totalPrice: () =>
    get().items.reduce((total, item) => total + Number(item.product.harga || 0) * item.quantity, 0),
}));
