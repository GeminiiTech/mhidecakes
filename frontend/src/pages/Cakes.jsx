import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCategories } from '../api';
import CakeCard from '../components/CakeCard';
import FadeIn from '../components/FadeIn';

const fallbackCakes = [
  { id: 1, name: 'Rose Velvet Dream', description: 'A luxurious red velvet cake layered with rose-infused cream cheese frosting.', image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', is_featured: true },
  { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.', image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', is_featured: true },
  { id: 3, name: 'Caramel Macchiato Cake', description: 'Coffee-infused layers with salted caramel buttercream.', image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', is_featured: true },
  { id: 4, name: 'Strawberry Cloud', description: 'Light vanilla sponge with fresh strawberry compote.', image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', is_featured: true },
  { id: 5, name: 'Lemon Bliss', description: 'Zesty lemon cake with vanilla bean Swiss meringue buttercream.', image_url: 'https://images.unsplash.com/photo-1519869325930-281384f7f724?w=600', is_featured: false },
  { id: 6, name: 'Tiramisu Layer Cake', description: 'Classic Italian tiramisu reimagined as a stunning layered cake.', image_url: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600', is_featured: false },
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
  const activeCategory = parseInt(searchParams.get('category') || '0');

  useEffect(() => {
    getCategories()
      .then(({ data }) => setCategories(Array.isArray(data) ? [{ id: 0, name: 'All' }, ...data] : fallbackCategories))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = activeCategory ? { category_id: activeCategory } : {};
    getProducts(params)
      .then(({ data }) => setCakes(Array.isArray(data) ? data : fallbackCakes))
      .catch(() => setCakes(fallbackCakes))
      .finally(() => setLoading(false));
  }, [activeCategory]);

  const handleCategory = (id) => {
    if (id === 0) {
      setSearchParams({});
    } else {
      setSearchParams({ category: id.toString() });
    }
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-12">
            <p className="section-label mb-3">Gallery</p>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-3">
              Our Cakes
            </h1>
            <p className="text-muted text-sm max-w-md mx-auto leading-relaxed">
              Each cake is handcrafted with premium ingredients and decorated with care.
              Browse our collection and find the perfect one for your celebration.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => handleCategory(cat.id)}
                className={`px-5 py-2 text-xs font-medium rounded-full transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-chocolate text-white'
                    : 'bg-white text-muted hover:text-chocolate border border-chocolate/8'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </FadeIn>

        {loading ? (
          <div className="text-center py-20">
            <p className="text-muted/30 font-heading font-semibold text-lg animate-pulse">Loading...</p>
          </div>
        ) : cakes.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted/40 text-sm">No cakes found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
