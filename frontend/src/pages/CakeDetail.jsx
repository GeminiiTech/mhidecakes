import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone } from 'lucide-react';
import { getProduct } from '../api';
import FadeIn from '../components/FadeIn';

const WHATSAPP_BASE = 'https://wa.me/2348116354898?text=';

const fallbackCake = {
  id: 1,
  name: 'Rose Velvet Dream',
  description: 'A luxurious red velvet cake layered with rose-infused cream cheese frosting. This stunning creation features three layers of moist red velvet sponge, filled with delicate rose-infused cream cheese frosting, and finished with elegant piped rosettes. Perfect for birthdays, anniversaries, or any occasion that calls for something truly special.',
  image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80',
  sizes: '6-inch,8-inch,10-inch',
  flavors: 'Vanilla,Chocolate,Red Velvet',
};

export default function CakeDetail() {
  const { id } = useParams();
  const [cake, setCake] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    getProduct(id)
      .then(({ data }) => setCake(data))
      .catch(() => setCake(fallbackCake))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="pt-28 min-h-screen flex items-center justify-center">
        <p className="text-muted/30 font-heading font-semibold text-xl animate-pulse">Loading...</p>
      </div>
    );
  }

  if (!cake) return null;

  const sizes = cake.sizes ? cake.sizes.split(',') : [];
  const flavors = cake.flavors ? cake.flavors.split(',') : [];
  const whatsappMsg = encodeURIComponent(`Hi! I'm interested in ordering the "${cake.name}" cake.`);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <Link to="/cakes" className="inline-flex items-center gap-2 text-sm text-muted hover:text-chocolate transition-colors duration-300 mb-8">
            <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            Back to Gallery
          </Link>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <FadeIn>
            <div className="rounded-3xl overflow-hidden aspect-[4/5] bg-warm">
              <img
                src={cake.image_url}
                alt={cake.name}
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="py-4">
              {cake.is_featured && (
                <span className="inline-block px-3 py-1 bg-rose-50 text-rose text-[11px] font-semibold rounded-full mb-4">
                  Featured
                </span>
              )}

              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-4">
                {cake.name}
              </h1>

              <p className="text-muted leading-relaxed mb-8">
                {cake.description}
              </p>

              {sizes.length > 0 && (
                <div className="mb-6">
                  <p className="text-[11px] font-semibold text-muted/50 uppercase tracking-widest mb-3">Available Sizes</p>
                  <div className="flex flex-wrap gap-2">
                    {sizes.map((size) => (
                      <span key={size} className="px-4 py-2 text-sm rounded-full border border-chocolate/10 text-chocolate">
                        {size.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {flavors.length > 0 && (
                <div className="mb-10">
                  <p className="text-[11px] font-semibold text-muted/50 uppercase tracking-widest mb-3">Available Flavors</p>
                  <div className="flex flex-wrap gap-2">
                    {flavors.map((flavor) => (
                      <span key={flavor} className="px-4 py-2 text-sm rounded-full border border-chocolate/10 text-chocolate">
                        {flavor.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <a
                href={`${WHATSAPP_BASE}${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full sm:w-auto px-10 py-4 text-sm"
              >
                <Phone className="w-4 h-4" strokeWidth={2} />
                Order via WhatsApp
              </a>

              <p className="text-xs text-muted/40 mt-4">
                Tap above to message us on WhatsApp. We'll discuss sizing, flavors, and pricing.
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
