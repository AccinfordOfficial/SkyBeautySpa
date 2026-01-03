import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set, get) => ({
      // User State
      user: null,
      setUser: (user) => set({ user }),
      
      // Cart State
      cart: [],
      addToCart: (product) => {
        const currentCart = get().cart;
        const existingItem = currentCart.find((item) => item.id === product.id);
        
        if (existingItem) {
          set({
            cart: currentCart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          set({ cart: [...currentCart, { ...product, quantity: 1 }] });
        }
      },
      removeFromCart: (productId) =>
        set({ cart: get().cart.filter((item) => item.id !== productId) }),
      updateQuantity: (productId, quantity) =>
        set({
          cart: get().cart.map((item) =>
            item.id === productId ? { ...item, quantity: Math.max(0, quantity) } : item
          ),
        }),
      clearCart: () => set({ cart: [] }),
      
      // Booking State
      currentBooking: null,
      setCurrentBooking: (booking) => set({ currentBooking: booking }),
      clearBooking: () => set({ currentBooking: null }),
    }),
    {
      name: 'sky-spa-storage', // name of the item in the storage (must be unique)
    }
  )
);
