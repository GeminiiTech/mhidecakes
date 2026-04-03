import FadeIn from '../components/FadeIn';
import { Heart, Award, Leaf } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Made with Love', description: 'Every cake is crafted with passion and attention to detail, ensuring each bite is a memorable experience.' },
  { icon: Award, title: 'Premium Quality', description: 'We use only the finest ingredients sourced from trusted suppliers to create our signature flavors.' },
  { icon: Leaf, title: 'Fresh & Natural', description: 'No artificial preservatives or flavors. Everything is baked fresh for your special occasion.' },
];

export default function About() {
  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <FadeIn>
          <div className="text-center mb-16">
            <p className="section-label mb-3">Our Story</p>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate mb-4">
              About MhideCakes
            </h1>
            <p className="text-muted max-w-lg mx-auto leading-relaxed">
              A passion for baking turned into a dream of creating beautiful, delicious cakes
              for every celebration.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <FadeIn animation="slide-in-left">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-warm">
              <img
                src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=800&q=80"
                alt="Baker decorating a cake"
                className="w-full h-full object-cover"
              />
            </div>
          </FadeIn>

          <FadeIn animation="slide-in-right">
            <div>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-chocolate mb-6">
                Crafting sweet memories since day one
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((value, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center p-8 rounded-2xl bg-white shadow-sm">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-rose-50 flex items-center justify-center">
                  <value.icon className="w-6 h-6 text-rose" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading font-semibold text-lg text-chocolate mb-2">{value.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{value.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
