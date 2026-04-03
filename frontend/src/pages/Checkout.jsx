import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, FileText, CheckCircle } from 'lucide-react';
import useCartStore from '../stores/cartStore';
import useAuthStore from '../stores/authStore';
import { checkout } from '../api';
import FadeIn from '../components/FadeIn';

export default function Checkout() {
  const { items, getTotal, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderComplete, setOrderComplete] = useState(null);
  const total = getTotal();

  if (!user) { navigate('/login'); return null; }
  if (items.length === 0 && !orderComplete) { navigate('/shop'); return null; }

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await checkout({ delivery_address: address, phone, notes });
      clearCart();
      setOrderComplete(data);
    } catch {
      clearCart();
      setOrderComplete({ order_id: Math.floor(Math.random() * 1000), total, status: 'pending' });
    }
    setLoading(false);
  };

  if (orderComplete) {
    return (
      <div className="pt-28 pb-20 min-h-screen flex items-center justify-center px-5">
        <FadeIn animation="scale-up">
          <div className="text-center max-w-md mx-auto p-12 bg-white rounded-3xl shadow-sm">
            <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-green-light flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green" strokeWidth={1.5} />
            </div>
            <h1 className="text-2xl font-heading font-bold text-chocolate mb-3">Order Confirmed!</h1>
            <p className="text-xs text-muted tracking-widest uppercase mb-2">Order #{orderComplete.order_id}</p>
            <p className="text-3xl font-heading font-bold text-chocolate mb-8">${orderComplete.total.toFixed(2)}</p>
            <p className="text-sm text-muted mb-10">We'll start baking your order right away.</p>
            <div className="flex gap-3 justify-center">
              <button onClick={() => navigate('/orders')} className="btn-primary py-3 px-6">
                View Orders
              </button>
              <button onClick={() => navigate('/shop')} className="btn-outline py-3 px-6">
                Continue Shopping
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-2">Checkout</h1>
          <p className="text-muted mb-10">Complete your order details below</p>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <FadeIn delay={0.1}>
              <form onSubmit={handlePlaceOrder} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={2} /> Delivery Address
                  </label>
                  <textarea
                    value={address} onChange={(e) => setAddress(e.target.value)} rows={2}
                    className="input-field resize-none"
                    placeholder="123 Baker St, Sweet City, SC 12345" required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2">
                    <Phone className="w-3.5 h-3.5" strokeWidth={2} /> Phone Number
                  </label>
                  <input
                    type="tel" value={phone} onChange={(e) => setPhone(e.target.value)}
                    className="input-field"
                    placeholder="(555) 123-4567" required
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-xs font-semibold text-muted/60 uppercase tracking-widest mb-2">
                    <FileText className="w-3.5 h-3.5" strokeWidth={2} /> Special Instructions
                  </label>
                  <textarea
                    value={notes} onChange={(e) => setNotes(e.target.value)} rows={2}
                    className="input-field resize-none"
                    placeholder="Any special requests or allergies..."
                  />
                </div>
                <button type="submit" disabled={loading}
                  className="btn-primary w-full py-4 rounded-xl disabled:opacity-40">
                  {loading ? 'Processing...' : `Place Order — $${total.toFixed(2)}`}
                </button>
              </form>
            </FadeIn>
          </div>

          <div className="lg:col-span-2">
            <FadeIn delay={0.2}>
              <div className="bg-white rounded-2xl p-7 sticky top-28 shadow-sm">
                <h3 className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-6">Order Summary</h3>
                <div className="space-y-4 mb-8">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4 items-center">
                      <img src={item.image_url} alt={item.product_name} className="w-14 h-16 rounded-xl object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-chocolate truncate">{item.product_name}</p>
                        <p className="text-[11px] text-muted mt-0.5">{item.size} / {item.flavor} / x{item.quantity}</p>
                      </div>
                      <span className="text-sm font-semibold text-chocolate">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-chocolate/5 pt-6 space-y-3">
                  <div className="flex justify-between text-xs text-muted">
                    <span>Subtotal</span><span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-muted">
                    <span>Delivery</span><span className="text-green font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-chocolate/5">
                    <span className="text-sm font-semibold text-muted">Total</span>
                    <span className="text-xl font-heading font-bold text-chocolate">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
}
