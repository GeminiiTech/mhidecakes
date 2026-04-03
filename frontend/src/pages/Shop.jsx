import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { getProducts } from '../api';
import ProductCard from '../components/ProductCard';
import FadeIn from '../components/FadeIn';

const categories = [
  { id: null, name: 'All' },
  { id: 1, name: 'Birthday' },
  { id: 2, name: 'Wedding' },
  { id: 3, name: 'Cupcakes' },
  { id: 4, name: 'Pastries' },
  { id: 5, name: 'Custom' },
];

const fallbackProducts = [
  { id: 1, name: 'Rose Velvet Dream', description: 'A luxurious red velvet cake layered with rose-infused cream cheese frosting.', base_price: 65.0, image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Vanilla,Chocolate,Red Velvet', category_id: 1 },
  { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.', base_price: 75.0, image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Chocolate,Dark Chocolate', category_id: 1 },
  { id: 3, name: 'Caramel Macchiato Cake', description: 'Coffee-infused layers with salted caramel buttercream.', base_price: 70.0, image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Coffee,Caramel', category_id: 1 },
  { id: 4, name: 'Strawberry Cloud', description: 'Light vanilla sponge with fresh strawberry compote.', base_price: 55.0, image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Vanilla,Strawberry', category_id: 1 },
  { id: 5, name: 'Lavender Honey Bliss', description: 'Delicate lavender cake with honey buttercream.', base_price: 68.0, image_url: 'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=600', is_featured: false, sizes: '6-inch,8-inch,10-inch', flavors: 'Lavender,Honey', category_id: 5 },
  { id: 6, name: 'Classic Tiered Elegance', description: 'Three-tiered vanilla and almond cake with sugar flowers.', base_price: 350.0, image_url: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600', is_featured: true, sizes: '3-tier,4-tier,5-tier', flavors: 'Vanilla,Almond,Lemon', category_id: 2 },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const activeCategory = searchParams.get('category') ? Number(searchParams.get('category')) : null;

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (activeCategory) params.category_id = activeCategory;
    if (search) params.search = search;
    getProducts(params)
      .then(({ data }) => setProducts(Array.isArray(data) ? data : fallbackProducts))
      .catch(() => {
        let filtered = fallbackProducts;
        if (activeCategory) filtered = filtered.filter(p => p.category_id === activeCategory);
        if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
        setProducts(filtered);
      })
      .finally(() => setLoading(false));
  }, [activeCategory, search]);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="text-rose text-xs font-medium tracking-widest uppercase mb-3">Our Products</p>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-chocolate">
              The Collection
            </h1>
            <p className="text-muted mt-3">Find the perfect cake for any occasion</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-col sm:flex-row gap-4 mb-12 items-center justify-between">
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted/40" strokeWidth={2} />
              <input
                type="text"
                placeholder="Search cakes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-field pl-11"
              />
            </div>
            <div className="flex gap-1 bg-white rounded-xl p-1 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat.id ?? 'all'}
                  onClick={() => cat.id ? setSearchParams({ category: cat.id }) : setSearchParams({})}
                  className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-rose text-white'
                      : 'text-muted hover:text-chocolate'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map((n) => (
              <div key={n} className="animate-pulse rounded-2xl bg-white overflow-hidden shadow-sm">
                <div className="aspect-[4/5] bg-cream-dark" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-cream-dark rounded w-3/4" />
                  <div className="h-3 bg-cream-dark rounded w-full" />
                  <div className="h-4 bg-cream-dark rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-muted/40 font-heading font-semibold text-xl">No cakes found</p>
            <p className="text-muted/30 text-sm mt-2">Try a different search or category</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.06}><ProductCard product={product} /></FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
