import { useEffect, useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getProducts } from '../api';
import { whatsappUrl } from '../utils/whatsapp.js';
import FadeIn from './FadeIn';

const FALLBACK = {
  id: 1,
  name: 'Fruit Tart Chocolate',
  description: "Layers of dark chocolate sponge with fresh seasonal fruit and a thin chocolate ganache. Made fresh on Saturdays.",
  image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900&q=85',
};

export default function BestSellerSpotlight() {
  const [cake, setCake] = useState(FALLBACK);

  useEffect(() => {
    // No dedicated "is_bestseller" flag on the backend yet — pick the first featured cake as a stand-in.
    getProducts({ featured: true })
      .then(({ data }) => {
        if (Array.isArray(data) && data.length) setCake(data[0]);
      })
      .catch(() => {});
  }, []);

  const orderMessage = `Hi! I'd like to order the ${cake.name}`;

  return (
    <section className="py-12 sm:py-16 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="bg-gradient-to-br from-blush to-blush-deep rounded-3xl p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative aspect-square max-w-[420px] mx-auto w-full">
              <div
                className="absolute inset-0 rounded-full anim-halo"
                style={{ background: 'radial-gradient(circle, rgba(236,65,128,0.35) 0%, transparent 65%)' }}
                aria-hidden="true"
              />
              <div className="absolute inset-[6%] rounded-full overflow-hidden anim-float-rot shadow-[0_30px_60px_-20px_rgba(236,65,128,0.35)]">
                <img src={cake.image_url} alt={cake.name} className="w-full h-full object-cover" />
              </div>
            </div>

            <div>
              <p className="eyebrow mb-2">Taste the</p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink mb-2 tracking-[-0.01em]">
                Best Seller of the Week
              </h2>
              <p className="font-display text-xl sm:text-2xl text-rose font-medium mb-5">
                {cake.name}
              </p>
              <p className="text-sm text-muted leading-relaxed mb-7 max-w-md">
                {cake.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappUrl(orderMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp shine-sweep px-6 py-3.5"
                >
                  <MessageCircle className="w-4 h-4" strokeWidth={2} />
                  Order this cake
                </a>
                <Link to={`/cake/${cake.id}`} className="btn-outline px-6 py-3.5">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
