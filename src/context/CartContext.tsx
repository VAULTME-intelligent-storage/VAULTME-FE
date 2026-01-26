import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

export interface CartItem {
  id: string;
  ten: string;
  donVi: string;
  giaVND: number;
  hinhAnh?: string;
  soLuong: number;
}

export type CartItemPayload = Omit<CartItem, "soLuong">;

interface CartContextValue {
  items: CartItem[];
  cartCount: number;
  cartTotal: number;
  addItem: (item: CartItemPayload, soLuong?: number) => void;
  updateQuantity: (id: string, soLuong: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_STORAGE_KEY = "vlxdpro:cart";

const parseStoredCart = (): CartItem[] => {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = localStorage.getItem(CART_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed: CartItem[] = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>(parseStoredCart);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((item: CartItemPayload, soLuong = 1) => {
    if (soLuong <= 0) {
      return;
    }

    setItems((current) => {
      const existing = current.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return current.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, soLuong: cartItem.soLuong + soLuong }
            : cartItem
        );
      }

      return [...current, { ...item, soLuong }];
    });
  }, []);

  const updateQuantity = useCallback((id: string, soLuong: number) => {
    setItems((current) => {
      if (soLuong <= 0) {
        return current.filter((cartItem) => cartItem.id !== id);
      }

      return current.map((cartItem) =>
        cartItem.id === id ? { ...cartItem, soLuong } : cartItem
      );
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((current) => current.filter((cartItem) => cartItem.id !== id));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const cartCount = useMemo(
    () => items.reduce((total, cartItem) => total + cartItem.soLuong, 0),
    [items]
  );

  const cartTotal = useMemo(
    () => items.reduce((total, cartItem) => total + cartItem.giaVND * cartItem.soLuong, 0),
    [items]
  );

  const value: CartContextValue = {
    items,
    cartCount,
    cartTotal,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("CartContext chưa được cung cấp trong cây component.");
  }

  return context;
};
