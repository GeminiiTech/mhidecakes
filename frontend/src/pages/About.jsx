import FadeIn from '../components/FadeIn';
import { Heart, Award, Leaf } from 'lucide-react';

const VALUES = [
  { Icon: Heart,  title: 'Made with Love',   description: 'Every cake is crafted with passion and attention to detail, ensuring each bite is a memorable experience.' },
  { Icon: Award,  title: 'Premium Quality',  description: 'We use only the finest ingredients sourced from trusted suppliers to create our signature flavors.' },
  { Icon: Leaf,   title: 'Fresh & Natural',  description: 'No artificial preservatives or flavors. Everything is baked fresh for your special occasion.' },
];

export default function About() {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="eyebrow mb-2">— Our Story</p>
            <h1 className="font-display text-3xl sm:text-5xl font-medium text-ink mb-4 tracking-[-0.02em]">
              About <span className="text-rose">MhideCakes</span>
            </h1>
            <p className="text-muted max-w-lg mx-auto leading-relaxed">
              A passion for baking turned into a dream of creating beautiful, delicious cakes
              for every celebration.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <FadeIn animation="slide-in-left">
            <div className="relative aspect-[4/3]">
              <div
                className="absolute inset-0 rounded-3xl"
                style={{ background: 'radial-gradient(ellipse at 50% 60%, rgba(236,65,128,0.2) 0%, transparent 70%)' }}
                aria-hidden="true"
              />
              <div className="relative rounded-3xl overflow-hidden h-full bg-blush shadow-[0_30px_60px_-20px_rgba(236,65,128,0.20)]">
                <img
                  src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=900&q=85"
                  alt="A baker decorating a cake"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn animation="slide-in-right">
            <div>
              <p className="eyebrow mb-2">Since day one</p>
              <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink mb-6 tracking-[-0.01em]">
                Crafting sweet memories, one cake at a time.
              </h2>
              <div className="space-y-4 text-muted leading-relaxed text-sm sm:text-base">
                <p>
                  MhideCakes started from a simple love of baking — experimenting with recipes in a home kitchen,
                  perfecting flavors, and sharing creations with family and friends.
                </p>
                <p>
                  What began as a hobby quickly grew into something more. The joy on people's faces when they
                  saw and tasted our cakes inspired us to turn this passion into a business.
                </p>
                <p>
                  Today, we specialize in custom cakes for birthdays, weddings, and all of life's special moments.
                  Every order is made from scratch with premium ingredients and decorated with care.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {VALUES.map((v, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center p-8 rounded-2xl bg-white border border-ink/8 shadow-[0_4px_14px_rgba(0,0,0,0.03)]">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-blush flex items-center justify-center">
                  <v.Icon className="w-6 h-6 text-rose" strokeWidth={1.5} />
                </div>
                <h3 className="font-display font-semibold text-lg text-ink mb-2">{v.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{v.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
