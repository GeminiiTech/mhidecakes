import { Star, Quote } from 'lucide-react';
import FadeIn from './FadeIn';

const testimonials = [
  { name: 'Sarah Mitchell', role: 'Birthday Party', rating: 5, text: 'The Rose Velvet Dream was absolutely stunning! Every bite was pure heaven. My guests couldn\'t stop talking about it.', avatar: 'S' },
  { name: 'James Chen', role: 'Wedding Cake', rating: 5, text: 'MhideCakes made our wedding cake dreams come true. The attention to detail made our special day even more memorable.', avatar: 'J' },
  { name: 'Emily Rodriguez', role: 'Regular Customer', rating: 5, text: 'I\'ve tried every bakery in town and nothing compares. The Caramel Macchiato Cake is my absolute favorite.', avatar: 'E' },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-warm">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-rose text-xs font-medium tracking-widest uppercase mb-3">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate">
              What Our Customers Say
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-7 rounded-2xl bg-white shadow-sm">
                <Quote className="w-8 h-8 text-rose/20 mb-4" strokeWidth={1.5} />
                <div className="flex gap-0.5 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`w-3.5 h-3.5 ${star <= t.rating ? 'text-gold fill-gold' : 'text-chocolate/10'}`} />
                  ))}
                </div>
                <p className="text-muted leading-relaxed text-sm mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-chocolate/5">
                  <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose font-heading font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-chocolate text-sm">{t.name}</p>
                    <p className="text-xs text-muted">{t.role}</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
