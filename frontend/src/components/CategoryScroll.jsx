import { Link } from 'react-router-dom';
import FadeIn from './FadeIn';

const categories = [
  { id: 1, name: 'Birthday', image: 'https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=400' },
  { id: 2, name: 'Wedding', image: 'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=400' },
  { id: 3, name: 'Cupcakes', image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=400' },
  { id: 4, name: 'Pastries', image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400' },
  { id: 5, name: 'Custom', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400' },
];

export default function CategoryScroll() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 max-w-6xl mx-auto">
      <FadeIn>
        <div className="text-center mb-14">
          <p className="section-label mb-3">Explore</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate">
            Our Specialties
          </h2>
        </div>
      </FadeIn>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
        {categories.map((cat, i) => (
          <FadeIn key={cat.id} delay={i * 0.08}>
            <Link to={`/cakes?category=${cat.id}`} className="group block">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate/60 via-chocolate/10 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-heading font-semibold text-lg">{cat.name}</p>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
