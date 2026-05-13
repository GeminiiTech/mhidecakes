import { Star, Quote } from 'lucide-react';
import FadeIn from './FadeIn';

const TESTIMONIALS = [
  { name: 'Sarah Mitchell',  role: 'Birthday Party',   rating: 5, text: "The Rose Velvet Dream was absolutely stunning! Every bite was pure heaven. My guests couldn't stop talking about it.", avatar: 'S' },
  { name: 'James Chen',      role: 'Wedding Cake',     rating: 5, text: 'MhideCakes made our wedding cake dreams come true. The attention to detail made our special day even more memorable.', avatar: 'J' },
  { name: 'Emily Rodriguez', role: 'Regular Customer', rating: 5, text: "I've tried every bakery in town and nothing compares. The Caramel Macchiato Cake is my absolute favorite.",            avatar: 'E' },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8 bg-blush">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="eyebrow mb-2">From our</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink">
              Happy Customers
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((t, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="p-7 rounded-2xl bg-white border border-ink/8 shadow-[0_4px_14px_rgba(0,0,0,0.03)]">
                <Quote className="w-8 h-8 text-rose/30 mb-4" strokeWidth={1.5} />
                <div className="flex gap-0.5 mb-4">
                  {[1,2,3,4,5].map((star) => (
                    <Star key={star} className={`w-3.5 h-3.5 ${star <= t.rating ? 'text-gold fill-gold' : 'text-ink/10'}`} />
                  ))}
                </div>
                <p className="text-muted leading-relaxed text-sm mb-6 italic font-display">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-5 border-t border-ink/8">
                  <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-rose font-display font-semibold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-display font-semibold text-ink text-sm">{t.name}</p>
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
