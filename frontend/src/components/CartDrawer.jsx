import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../stores/cartStore';
import useAuthStore from '../stores/authStore';

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem, getTotal, getCount } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const total = getTotal();

  const handleCheckout = () => { closeCart(); navigate(user ? '/checkout' : '/login'); };

  return (
    <>
      {isOpen && <div className="fixed inset-0 z-50 cart-overlay" onClick={closeCart} />}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md z-50 transform transition-transform duration-400 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col bg-white shadow-2xl">
          <div className="flex items-center justify-between px-6 py-5 border-b border-chocolate/5">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-heading font-semibold text-chocolate">Your Cart</h2>
              {getCount() > 0 && (
                <span className="text-[11px] font-semibold text-rose bg-rose-50 px-2 py-0.5 rounded-full">{getCount()}</span>
              )}
            </div>
            <button onClick={closeCart} className="p-2 rounded-full hover:bg-chocolate/5 transition-colors duration-200">
              <X className="w-5 h-5 text-muted" strokeWidth={1.5} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-muted/40">
                <ShoppingBag className="w-12 h-12 mb-4" strokeWidth={1} />
                <p className="font-heading font-semibold text-lg">Your cart is empty</p>
                <p className="text-sm mt-1">Add some treats to get started</p>
              </div>
            ) : items.map((item) => (
              <div key={item.id} className="flex gap-4 p-3 rounded-xl bg-cream hover:bg-cream-dark transition-colors duration-200">
                <img src={item.image_url} alt={item.product_name} className="w-16 h-20 rounded-xl object-cover" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-heading font-semibold text-chocolate text-sm truncate">{item.product_name}</h4>
                  <p className="text-[11px] text-muted mt-0.5">{item.size} / {item.flavor}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full border border-chocolate/10 flex items-center justify-center hover:border-rose/40 transition-colors press-effect">
                        <Minus className="w-3 h-3 text-chocolate/50" strokeWidth={2} />
                      </button>
                      <span className="text-xs font-semibold w-6 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full border border-chocolate/10 flex items-center justify-center hover:border-rose/40 transition-colors press-effect">
                        <Plus className="w-3 h-3 text-chocolate/50" strokeWidth={2} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-chocolate">${(item.price * item.quantity).toFixed(2)}</span>
                      <button onClick={() => removeItem(item.id)} className="p-1.5 rounded-full hover:bg-red-light transition-colors">
                        <Trash2 className="w-3.5 h-3.5 text-muted/40" strokeWidth={2} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {items.length > 0 && (
            <div className="px-6 py-5 border-t border-chocolate/5 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Subtotal</span>
                <span className="text-xl font-heading font-bold text-chocolate">${total.toFixed(2)}</span>
              </div>
              <button onClick={handleCheckout} className="btn-primary w-full py-3.5 rounded-xl">
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
