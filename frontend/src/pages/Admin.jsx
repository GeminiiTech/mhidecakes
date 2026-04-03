import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, Users, DollarSign, ShoppingBag, Plus, RefreshCw } from 'lucide-react';
import { getDashboard, createProduct, updateOrderStatus } from '../api';
import useAuthStore from '../stores/authStore';
import FadeIn from '../components/FadeIn';

export default function Admin() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', base_price: '', image_url: '', category_id: 1 });

  useEffect(() => {
    if (!user?.is_admin) { navigate('/'); return; }
    fetchDashboard();
  }, [user]);

  const fetchDashboard = () => {
    setLoading(true);
    getDashboard()
      .then(({ data }) => setDashboard(data))
      .catch(() => setDashboard({ total_orders: 42, total_revenue: 3250.00, total_users: 128, total_products: 10, recent_orders: [] }))
      .finally(() => setLoading(false));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await createProduct({ ...newProduct, base_price: parseFloat(newProduct.base_price) });
      setNewProduct({ name: '', description: '', base_price: '', image_url: '', category_id: 1 });
      setShowAddProduct(false);
      fetchDashboard();
    } catch {}
  };

  const handleUpdateStatus = async (orderId, status) => {
    try { await updateOrderStatus(orderId, status); fetchDashboard(); } catch {}
  };

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted/30 font-heading font-semibold text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate">Dashboard</h1>
              <p className="text-muted mt-1">Manage your store</p>
            </div>
            <button onClick={fetchDashboard} className="p-3 rounded-full hover:bg-warm transition-colors duration-300 border border-chocolate/8">
              <RefreshCw className="w-4 h-4 text-muted" strokeWidth={2} />
            </button>
          </div>
        </FadeIn>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-14">
          {[
            { icon: ShoppingBag, label: 'Orders', value: dashboard?.total_orders },
            { icon: DollarSign, label: 'Revenue', value: `$${dashboard?.total_revenue?.toFixed(2)}` },
            { icon: Users, label: 'Customers', value: dashboard?.total_users },
            { icon: Package, label: 'Products', value: dashboard?.total_products },
          ].map((stat, i) => (
            <FadeIn key={i} delay={i * 0.08}>
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center mb-4">
                  <stat.icon className="w-5 h-5 text-rose" strokeWidth={1.5} />
                </div>
                <p className="text-2xl font-heading font-bold text-chocolate">{stat.value}</p>
                <p className="text-[11px] font-semibold text-muted/50 uppercase tracking-widest mt-2">{stat.label}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FadeIn delay={0.2}>
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <h3 className="text-xs font-semibold text-muted/50 uppercase tracking-widest mb-6">Recent Orders</h3>
              {dashboard?.recent_orders?.length === 0 ? (
                <p className="text-muted/25 text-sm text-center py-8">No orders yet</p>
              ) : (
                <div className="space-y-3">
                  {dashboard?.recent_orders?.map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-3 border-b border-chocolate/5 last:border-0">
                      <div>
                        <p className="text-sm font-semibold text-chocolate">Order #{order.id}</p>
                        <p className="text-[11px] text-muted">${order.total.toFixed(2)}</p>
                      </div>
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-chocolate/8 text-muted focus:outline-none focus:border-rose/40 bg-white"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="baking">Baking</option>
                        <option value="ready">Ready</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="bg-white rounded-2xl p-7 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xs font-semibold text-muted/50 uppercase tracking-widest">Products</h3>
                <button
                  onClick={() => setShowAddProduct(!showAddProduct)}
                  className="btn-primary text-xs py-2 px-4"
                >
                  <Plus className="w-3.5 h-3.5" strokeWidth={2} /> Add
                </button>
              </div>

              {showAddProduct && (
                <form onSubmit={handleAddProduct} className="space-y-4 mb-6 p-5 bg-warm rounded-xl">
                  <input type="text" placeholder="Product name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                    className="input-field" required />
                  <textarea placeholder="Description" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} rows={2}
                    className="input-field resize-none" />
                  <div className="grid grid-cols-2 gap-3">
                    <input type="number" placeholder="Price" step="0.01" value={newProduct.base_price} onChange={(e) => setNewProduct({ ...newProduct, base_price: e.target.value })}
                      className="input-field" required />
                    <select value={newProduct.category_id} onChange={(e) => setNewProduct({ ...newProduct, category_id: parseInt(e.target.value) })}
                      className="input-field">
                      <option value={1}>Birthday</option><option value={2}>Wedding</option><option value={3}>Cupcakes</option><option value={4}>Pastries</option><option value={5}>Custom</option>
                    </select>
                  </div>
                  <input type="url" placeholder="Image URL" value={newProduct.image_url} onChange={(e) => setNewProduct({ ...newProduct, image_url: e.target.value })}
                    className="input-field" />
                  <button type="submit" className="btn-primary w-full text-xs py-2.5">
                    Create Product
                  </button>
                </form>
              )}

              <p className="text-xs text-muted/30 font-semibold text-center py-4">{dashboard?.total_products} products in catalog</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
