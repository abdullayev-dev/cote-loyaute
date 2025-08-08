export interface Perfume {
    id: string;
    name: string;
    brand: string;
    price: number;
    image: string;
    description: string;
    category: string;
  }
  type CartItem = {
    uid: string;
    name: string;
    price: number;
    gender: string;
    image: string;
    description: string;
  };
  
  interface CartContextType {
    cartItems: CartItem[];
    addToCart: (item: CartItem) => void;
    removeFromCart: (uid: string) => void;
    totalItems: number;
  }
  