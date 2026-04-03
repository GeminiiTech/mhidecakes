import { create } from 'zustand';

const useCartStore = create((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (product, size, flavor, quantity = 1) => {
    const sizeMultiplier = { '6-inch': 0.8, '8-inch': 1.0, '10-inch': 1.3, '12-inch': 1.6, '6-pack': 1.0, '12-pack': 1.9, '24-pack': 3.6, '3-tier': 1.0, '4-tier': 1.4, '5-tier': 1.8 };
    const multiplier = sizeMultiplier[size] || 1.0;
    const price = Math.round(product.base_price * multiplier * 100) / 100;

    const existing = get().items.find(
      (i) => i.product_id === product.id && i.size === size && i.flavor === flavor
    );

    if (existing) {
      set({
        items: get().items.map((i) =>
          i === existing ? { ...i, quantity: i.quantity + quantity } : i
        ),
      });
    } else {
      set({
        items: [
          ...get().items,
          {
            id: Date.now(),
            product_id: product.id,
            product_name: product.name,
            size,
            flavor,
            quantity,
            price,
            image_url: product.image_url,
          },
        ],
      });
    }
    set({ isOpen: true });
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      set({ items: get().items.filter((i) => i.id !== id) });
    } else {
      set({
        items: get().items.map((i) => (i.id === id ? { ...i, quantity } : i)),
      });
    }
  },

  removeItem: (id) => {
    set({ items: get().items.filter((i) => i.id !== id) });
  },

  clearCart: () => set({ items: [] }),

  toggleCart: () => set({ isOpen: !get().isOpen }),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  get total() {
    return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  },

  getTotal: () => get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
  getCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));

export default useCartStore;
