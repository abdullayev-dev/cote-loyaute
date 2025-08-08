"use client";

import { createContext, useContext, useState, ReactNode } from "react";

// Har bir parfum uchun kerakli tiplar
export type Perfume = {
  uid: string;
  name: string;
  price: number;
  gender: string;
  image: string;
  description: string;
};

// Cart'dagi mahsulotlar — hozircha oddiy Perfume tipiga teng
type CartItem = Perfume;

// Context tipi
type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  totalItems: number;
};

// Context yaratamiz
const CartContext = createContext<CartContextType | undefined>(undefined);

// Provider komponenti
export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Savatga qo‘shish funksiyasi (faqat yangi element qo‘shadi, dublikat nazoratsiz)
  const addToCart = (item: CartItem) => {
    setCart((prev) => [...prev, item]);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, totalItems: cart.length }}>
      {children}
    </CartContext.Provider>
  );
};

// Context hook (custom hook)
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
