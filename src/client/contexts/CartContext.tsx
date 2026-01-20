import { createContext } from 'react';
import { CartItem } from '../../shared/types';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (productId: string, quantity: number) => void;
    updateCartItem: (productId: string, quantity: number) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;
}

export const CartContext = createContext<CartContextType>({
    cartItems: [],
    addToCart: () => { },
    updateCartItem: () => { },
    removeFromCart: () => { },
    clearCart: () => { }
});
