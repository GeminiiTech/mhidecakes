import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { getProduct } from '../api';
import { whatsappUrl } from '../utils/whatsapp.js';
import FadeIn from '../components/FadeIn';

const fallbackCake = {
  id: 1,
  name: 'Rose Velvet Dream',
  description: "A luxurious red velvet cake layered with rose-infused cream cheese frosting. Three layers of moist red velvet sponge, filled with delicate rose cream cheese, and finished with elegant piped rosettes. Perfect for birthdays, anniversaries, or any occasion that calls for something truly special.",
  image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85',
  sizes: '6-inch,8-inch,10-inch',
  flavors: 'Vanilla,Chocolate,Red Velvet',
  is_featured: true,
};

export default function CakeDetail() {
  const { id } = useParams();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    let cancelled = false;
    Promise.resolve()
      .then(() => { if (!cancelled) setLoading(true); return getProduct(id); })
      .then(({ data }) => { if (!cancelled) setCake(data); })
      .catch(() => { if (!cancelled) setCake(fallbackCake); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 min-h-screen flex items-center justify-center">
        <p className="text-muted font-display italic text-lg animate-pulse">Plating the cake…</p>
      </div>
    );
  }

  if (!cake) return null;

  const sizes = cake.sizes ? cake.sizes.split(',') : [];
  const flavors = cake.flavors ? cake.flavors.split(',') : [];
  const orderMsg = `Hi! I'd like to order the ${cake.name}`;

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <Link to="/cakes" className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-muted hover:text-rose transition-colors duration-300 mb-10">
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
            Back to collection
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <FadeIn animation="reveal-slide">
            <div className="relative aspect-square">
              <div
                className="absolute inset-0 rounded-full anim-halo"
                style={{ background: 'radial-gradient(circle, rgba(236,65,128,0.30) 0%, transparent 65%)' }}
                aria-hidden="true"
              />
              <div className="absolute inset-[4%] rounded-3xl overflow-hidden bg-blush shadow-[0_30px_60px_-20px_rgba(236,65,128,0.30)]">
                <img src={cake.image_url} alt={cake.name} className="w-full h-full object-cover" />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="py-4">
              {cake.is_featured && (
                <span className="inline-block px-2.5 py-1 bg-blush text-rose text-[10px] font-semibold tracking-[0.18em] uppercase rounded-full mb-5">
                  ★ Featured
                </span>
              )}

              <p className="eyebrow mb-2">— Made fresh to order</p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-ink mb-5 tracking-[-0.02em]">
                {cake.name}
              </h1>

              <p className="text-muted leading-relaxed mb-8">
                {cake.description}
              </p>

              {sizes.length > 0 && (
                <div className="mb-6">
                  <p className="text-[11px] font-semibold text-muted/70 uppercase tracking-[0.2em] mb-3">Available Sizes</p>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <span key={size} className="px-4 py-2 text-sm rounded-full border border-ink/15 text-ink">
                        {size.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {flavors.length > 0 && (
                <div className="mb-10">
                  <p className="text-[11px] font-semibold text-muted/70 uppercase tracking-[0.2em] mb-3">Available Flavors</p>
                  <div className="flex flex-wrap gap-2">
                    {flavors.map((flavor) => (
                      <span key={flavor} className="px-4 py-2 text-sm rounded-full border border-ink/15 text-ink">
                        {flavor.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <a
                href={whatsappUrl(orderMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp shine-sweep w-full sm:w-auto px-9 py-4 text-sm"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                Order via WhatsApp
              </a>

              <p className="text-xs text-muted/55 mt-4 max-w-md">
                Tap above and we'll pick up the conversation on WhatsApp — sizing, flavors, pickup details all sorted there.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
