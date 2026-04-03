import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Star, ArrowLeft, Minus, Plus } from 'lucide-react';
import { getProduct, getReviews, createReview } from '../api';
import useCartStore from '../stores/cartStore';
import useAuthStore from '../stores/authStore';
import ReviewCard from '../components/ReviewCard';
import FadeIn from '../components/FadeIn';

const fallbackProducts = {
  1: { id: 1, name: 'Rose Velvet Dream', description: 'A luxurious red velvet cake layered with rose-infused cream cheese frosting, adorned with edible rose petals and gold leaf.', base_price: 65.0, image_url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Vanilla,Chocolate,Red Velvet,Strawberry' },
  2: { id: 2, name: 'Chocolate Truffle Tower', description: 'Rich dark chocolate sponge with Belgian truffle ganache.', base_price: 75.0, image_url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=800', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Chocolate,Dark Chocolate,Milk Chocolate' },
  3: { id: 3, name: 'Caramel Macchiato Cake', description: 'Coffee-infused layers with salted caramel buttercream.', base_price: 70.0, image_url: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Coffee,Caramel,Vanilla' },
  4: { id: 4, name: 'Strawberry Cloud', description: 'Light vanilla sponge with fresh strawberry compote.', base_price: 55.0, image_url: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800', is_featured: true, sizes: '6-inch,8-inch,10-inch', flavors: 'Vanilla,Strawberry' },
};
const sizeMultiplier = { '6-inch': 0.8, '8-inch': 1.0, '10-inch': 1.3, '12-inch': 1.6, '6-pack': 1.0, '12-pack': 1.9, '24-pack': 3.6, '3-tier': 1.0, '4-tier': 1.4, '5-tier': 1.8 };

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFlavor, setSelectedFlavor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const addItem = useCartStore((s) => s.addItem);
  const { user } = useAuthStore();

  useEffect(() => {
    getProduct(id).then(({ data }) => { setProduct(data); setSelectedSize(data.sizes.split(',')[0]); setSelectedFlavor(data.flavors.split(',')[0]); })
      .catch(() => { const fb = fallbackProducts[id] || fallbackProducts[1]; setProduct(fb); setSelectedSize(fb.sizes.split(',')[0]); setSelectedFlavor(fb.flavors.split(',')[0]); });
    getReviews(id).then(({ data }) => setReviews(data)).catch(() => setReviews([]));
  }, [id]);

  if (!product) return (
    <div className="pt-28 min-h-screen flex items-center justify-center">
      <div className="animate-pulse text-muted/30 font-heading font-semibold text-xl">Loading...</div>
    </div>
  );

  const sizes = product.sizes.split(',');
  const flavors = product.flavors.split(',');
  const price = Math.round(product.base_price * (sizeMultiplier[selectedSize] || 1.0) * 100) / 100;

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) return;
    try { const { data } = await createReview({ product_id: Number(id), rating: reviewRating, comment: reviewText }); setReviews([data, ...reviews]); setReviewText(''); setReviewRating(5); } catch {}
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-rose mb-8 transition-colors duration-300">
          <ArrowLeft className="w-4 h-4" strokeWidth={2} /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <FadeIn animation="slide-in-left">
            <div className="rounded-2xl overflow-hidden bg-white shadow-sm">
              <img src={product.image_url} alt={product.name} className="w-full aspect-[4/5] object-cover" />
            </div>
          </FadeIn>

          <FadeIn animation="slide-in-right" delay={0.1}>
            <div className="lg:py-4">
              {product.is_featured && (
                <span className="inline-block text-[11px] font-semibold text-rose bg-rose-50 rounded-full px-3 py-1 mb-5">Featured</span>
              )}
              <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-4">{product.name}</h1>
              <p className="text-muted leading-relaxed mb-8">{product.description}</p>

              <div className="mb-6">
                <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-3 block">Size</label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button key={size} onClick={() => setSelectedSize(size)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 press-effect ${
                        selectedSize === size
                          ? 'bg-rose text-white shadow-sm'
                          : 'bg-white border border-chocolate/8 text-muted hover:border-rose/30'
                      }`}>
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <label className="text-xs font-semibold text-muted/60 uppercase tracking-widest mb-3 block">Flavor</label>
                <div className="flex flex-wrap gap-2">
                  {flavors.map((flavor) => (
                    <button key={flavor} onClick={() => setSelectedFlavor(flavor)}
                      className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 press-effect ${
                        selectedFlavor === flavor
                          ? 'bg-rose text-white shadow-sm'
                          : 'bg-white border border-chocolate/8 text-muted hover:border-rose/30'
                      }`}>
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between mb-8 py-5 border-y border-chocolate/5">
                <div className="flex items-center gap-3">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 rounded-full border border-chocolate/10 flex items-center justify-center hover:border-rose/40 transition-colors duration-300 press-effect">
                    <Minus className="w-4 h-4 text-chocolate/50" strokeWidth={2} />
                  </button>
                  <span className="text-sm font-semibold w-8 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 rounded-full border border-chocolate/10 flex items-center justify-center hover:border-rose/40 transition-colors duration-300 press-effect">
                    <Plus className="w-4 h-4 text-chocolate/50" strokeWidth={2} />
                  </button>
                </div>
                <p className="text-3xl font-heading font-bold text-chocolate">${(price * quantity).toFixed(2)}</p>
              </div>

              <button onClick={() => addItem(product, selectedSize, selectedFlavor, quantity)}
                className="btn-primary w-full py-4 rounded-xl text-sm">
                <ShoppingBag className="w-4 h-4" strokeWidth={2} /> Add to Cart
              </button>
            </div>
          </FadeIn>
        </div>

        <div className="mt-20">
          <FadeIn>
            <h2 className="text-2xl font-heading font-bold text-chocolate mb-8">Reviews ({reviews.length})</h2>
          </FadeIn>
          {user && (
            <FadeIn delay={0.1}>
              <form onSubmit={handleSubmitReview} className="mb-10 p-6 rounded-2xl bg-white shadow-sm">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-semibold text-muted/50 uppercase tracking-widest">Rating:</span>
                  <div className="flex gap-1">
                    {[1,2,3,4,5].map((star) => (
                      <button key={star} type="button" onClick={() => setReviewRating(star)} className="press-effect">
                        <Star className={`w-4 h-4 ${star <= reviewRating ? 'text-gold fill-gold' : 'text-chocolate/10'}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience..."
                  rows={3}
                  className="input-field resize-none"
                />
                <button type="submit" className="btn-primary text-xs py-2.5 px-6 mt-3">Submit Review</button>
              </form>
            </FadeIn>
          )}
          <div className="space-y-3">
            {reviews.map((review, i) => <FadeIn key={review.id} delay={i * 0.06}><ReviewCard review={review} /></FadeIn>)}
            {reviews.length === 0 && <p className="text-center text-muted/30 py-12 text-sm">No reviews yet. Be the first!</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
