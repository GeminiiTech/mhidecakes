import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Clock, ChefHat, CheckCircle, Truck } from 'lucide-react';
import { getOrders, getOrder } from '../api';
import useAuthStore from '../stores/authStore';
import FadeIn from '../components/FadeIn';

const statusConfig = {
  pending: { icon: Clock, label: 'Pending', color: 'text-amber-600 bg-amber-50 border-amber-200' },
  confirmed: { icon: CheckCircle, label: 'Confirmed', color: 'text-blue-600 bg-blue-50 border-blue-200' },
  baking: { icon: ChefHat, label: 'Baking', color: 'text-orange-600 bg-orange-50 border-orange-200' },
  ready: { icon: Package, label: 'Ready', color: 'text-green-600 bg-green-50 border-green-200' },
  delivered: { icon: Truck, label: 'Delivered', color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
};
const statusSteps = ['pending', 'confirmed', 'baking', 'ready', 'delivered'];

export default function Orders() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDetail, setOrderDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    getOrders().then(({ data }) => setOrders(data)).catch(() => setOrders([])).finally(() => setLoading(false));
  }, [user]);

  const handleViewOrder = async (orderId) => {
    setSelectedOrder(selectedOrder === orderId ? null : orderId);
    if (selectedOrder !== orderId) {
      try { const { data } = await getOrder(orderId); setOrderDetail(data); } catch { setOrderDetail(null); }
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-2">My Orders</h1>
          <p className="text-muted mb-10">Track your order history and status</p>
        </FadeIn>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl p-8 animate-pulse shadow-sm">
                <div className="h-4 bg-cream-dark rounded-lg w-1/4 mb-3" />
                <div className="h-3 bg-cream-dark rounded-lg w-1/2" />
              </div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <FadeIn animation="scale-up">
            <div className="text-center py-24 bg-white rounded-2xl shadow-sm">
              <Package className="w-12 h-12 mx-auto text-muted/20 mb-4" strokeWidth={1.5} />
              <p className="font-heading font-semibold text-xl text-muted/30">No orders yet</p>
              <p className="text-muted/25 text-sm mt-3">Your order history will appear here</p>
              <button onClick={() => navigate('/shop')} className="btn-primary mt-8">
                Start Shopping
              </button>
            </div>
          </FadeIn>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => {
              const config = statusConfig[order.status] || statusConfig.pending;
              const StatusIcon = config.icon;
              const currentStep = statusSteps.indexOf(order.status);

              return (
                <FadeIn key={order.id} delay={i * 0.08}>
                  <div
                    className={`bg-white rounded-2xl p-7 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md ${
                      selectedOrder === order.id ? 'ring-2 ring-rose/20 shadow-md' : ''
                    }`}
                    onClick={() => handleViewOrder(order.id)}
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <h3 className="font-heading font-semibold text-chocolate">Order #{order.id}</h3>
                        <p className="text-[11px] text-muted mt-1">
                          {new Date(order.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-heading font-bold text-chocolate">${order.total.toFixed(2)}</span>
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase px-3 py-1.5 rounded-full border ${config.color}`}>
                          <StatusIcon className="w-3 h-3" strokeWidth={2} /> {config.label}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {statusSteps.map((step, si) => (
                        <div key={step} className="flex-1">
                          <div className={`h-1.5 rounded-full transition-colors duration-500 ${si <= currentStep ? 'bg-rose' : 'bg-chocolate/5'}`} />
                        </div>
                      ))}
                    </div>

                    {selectedOrder === order.id && orderDetail && (
                      <div className="mt-6 pt-6 border-t border-chocolate/5 space-y-3">
                        {orderDetail.items.map((item) => (
                          <div key={item.id} className="flex justify-between items-center text-sm">
                            <div>
                              <span className="font-semibold text-chocolate">{item.product_name}</span>
                              <span className="text-muted ml-2 text-xs">{item.size} / {item.flavor}</span>
                            </div>
                            <span className="text-muted text-xs font-semibold">x{item.quantity} &middot; ${item.price.toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </FadeIn>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
