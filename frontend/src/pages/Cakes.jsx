import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../api';
import CakeCard from '../components/CakeCard';
import FadeIn from '../components/FadeIn';
import { iconForCategory } from '../components/CategoryIcons';

const fallbackCakes = [
  { id: 1, name: 'Rose Velvet Dream',       description: 'Luxurious red velvet with rose-infused cream cheese frosting.',           image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', is_featured: true  },
  { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.',                image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', is_featured: true  },
  { id: 3, name: 'Caramel Macchiato Cake',  description: 'Coffee-infused layers with salted caramel buttercream.',                   image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', is_featured: true  },
  { id: 4, name: 'Strawberry Cloud',        description: 'Light vanilla sponge with fresh strawberry compote.',                      image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', is_featured: true  },
  { id: 5, name: 'Lemon Bliss',             description: 'Zesty lemon cake with vanilla bean Swiss meringue buttercream.',           image_url: 'https://images.unsplash.com/photo-1519869325930-281384f7f724?w=600', is_featured: false },
  { id: 6, name: 'Tiramisu Layer Cake',     description: 'Classic Italian tiramisu reimagined as a stunning layered cake.',          image_url: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600', is_featured: false },
];

const fallbackCategories = [
  { id: 0, name: 'All' },
  { id: 1, name: 'Birthday' },
  { id: 2, name: 'Wedding' },
  { id: 3, name: 'Cupcakes' },
  { id: 4, name: 'Pastries' },
  { id: 5, name: 'Custom' },
];

export default function Cakes() {
  const [cakes, setCakes] = useState([]);
  const [categories, setCategories] = useState(fallbackCategories);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = parseInt(searchParams.get('category') || '0', 10);

  useEffect(() => {
    getCategories()
      .then(({ data }) => setCategories(Array.isArray(data) ? [{ id: 0, name: 'All' }, ...data] : fallbackCategories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const params = activeCategory ? { category_id: activeCategory } : {};
    let cancelled = false;
    Promise.resolve()
      .then(() => { if (!cancelled) setLoading(true); return getProducts(params); })
      .then(({ data }) => { if (!cancelled) setCakes(Array.isArray(data) && data.length ? data : fallbackCakes); })
      .catch(() => { if (!cancelled) setCakes(fallbackCakes); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [activeCategory]);

  const handleCategory = (id) => {
    if (id === 0) setSearchParams({});
    else setSearchParams({ category: id.toString() });
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="eyebrow mb-2">Our</p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-ink mb-4 tracking-[-0.02em]">
              Cake Collection
            </h1>
            <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
              Each cake is handcrafted with premium ingredients and decorated with care.
              Browse the collection and tap one for full details.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-5 mb-14">
            {categories.map((cat) => {
              const Icon = cat.id === 0 ? null : iconForCategory(cat.name);
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleCategory(cat.id)}
                  className={`group flex flex-col items-center gap-2 transition-transform duration-300 hover:-translate-y-1`}
                >
                  <span className={`w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full border-[1.5px] flex items-center justify-center transition-all duration-300 ${
                    active
                      ? 'bg-rose text-white border-rose shadow-[0_12px_24px_-8px_rgba(236,65,128,0.45)]'
                      : 'bg-white text-rose border-rose/60 hover:border-rose'
                  }`}>
                    {Icon
                      ? <Icon className="w-7 h-7" />
                      : <span className="font-display text-base font-medium">All</span>
                    }
                  </span>
                  <span className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${active ? 'text-rose' : 'text-ink/60'}`}>
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </FadeIn>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-muted font-display italic text-lg animate-pulse">Baking up the gallery…</p>
          </div>
        ) : cakes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted font-display italic text-base">No cakes match — try another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {cakes.map((cake, i) => (
              <FadeIn key={cake.id} delay={i * 0.06}>
                <CakeCard cake={cake} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
