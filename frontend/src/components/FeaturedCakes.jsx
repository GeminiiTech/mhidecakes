import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getProducts } from '../api';
import CakeCard from './CakeCard';
import FadeIn from './FadeIn';

const FLAVORS = ['Vanilla', 'Chocolate', 'Strawberry', 'Blueberry'];

const fallbackCakes = [
  { id: 1, name: 'Rose Velvet Dream',       description: 'A luxurious red velvet cake layered with rose-infused cream cheese frosting.', image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600', is_featured: true },
  { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.',                       image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600', is_featured: true },
  { id: 3, name: 'Caramel Macchiato Cake',  description: 'Coffee-infused layers with salted caramel buttercream.',                          image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600', is_featured: true },
  { id: 4, name: 'Strawberry Cloud',        description: 'Light vanilla sponge with fresh strawberry compote.',                             image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=600', is_featured: true },
];

export default function FeaturedCakes() {
  const [cakes, setCakes] = useState([]);
  const [activeFlavor, setActiveFlavor] = useState(FLAVORS[0]);

  useEffect(() => {
    getProducts({ featured: true })
      .then(({ data }) => setCakes(Array.isArray(data) && data.length ? data.slice(0, 4) : fallbackCakes))
      .catch(() => setCakes(fallbackCakes));
  }, []);

  // Flavor tabs are presentational on the Home strip (filtering requires a backend `flavor` field that
  // doesn't exist yet — out of scope per spec §5). The active flavor styles the tab; cakes shown stay the same.
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-8">
            <p className="eyebrow mb-2">Explore exquisite flavours of</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
              Birthday Cakes
            </h2>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="flex justify-center mb-12">
            <div className="inline-flex gap-1 p-1.5 bg-blush-deep rounded-full">
              {FLAVORS.map((flavor) => (
                <button
                  key={flavor}
                  onClick={() => setActiveFlavor(flavor)}
                  className={`px-4 sm:px-5 py-2 text-xs font-semibold rounded-full transition-all duration-300 ${
                    activeFlavor === flavor
                      ? 'bg-white text-rose shadow-sm'
                      : 'text-ink/65 hover:text-rose'
                  }`}
                >
                  {flavor}
                </button>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {cakes.map((cake, i) => (
            <FadeIn key={cake.id} delay={i * 0.08}>
              <CakeCard cake={cake} />
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <div className="text-center mt-12">
            <Link to="/cakes" className="btn-outline px-7 py-3.5 group">
              View All Cakes
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
