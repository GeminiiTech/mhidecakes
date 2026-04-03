import { Search, MessageCircle, CookingPot, PartyPopper } from 'lucide-react';
import FadeIn from './FadeIn';

const steps = [
  { icon: Search, title: 'Browse Our Cakes', description: 'Explore our collection and find the perfect cake for your occasion.' },
  { icon: MessageCircle, title: 'Get in Touch', description: 'Reach out via WhatsApp or contact form to discuss your order.' },
  { icon: CookingPot, title: 'We Bake Fresh', description: 'Our artisan bakers craft your cake with premium ingredients.' },
  { icon: PartyPopper, title: 'Enjoy!', description: 'Pick up your freshly baked cake and make your celebration special.' },
];

export default function HowItWorks() {
  return (
    <section className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="section-label mb-3">How to Order</p>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-chocolate">
              Simple as 1, 2, 3, 4
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <FadeIn key={i} delay={i * 0.1}>
              <div className="text-center p-8 rounded-2xl bg-white shadow-sm">
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-rose-50 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-rose" strokeWidth={1.5} />
                </div>
                <p className="text-[11px] font-semibold text-muted/50 tracking-widest uppercase mb-3">Step {i + 1}</p>
                <h3 className="font-heading font-semibold text-lg text-chocolate mb-2">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{step.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
