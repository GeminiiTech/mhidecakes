import HeroSection from '../components/HeroSection';
import DripDivider from '../components/DripDivider';
import OrderProcessMarquee from '../components/OrderProcessMarquee';
import CategoryScroll from '../components/CategoryScroll';
import FeaturedCakes from '../components/FeaturedCakes';
import BestSellerSpotlight from '../components/BestSellerSpotlight';
import Testimonials from '../components/Testimonials';
import FadeIn from '../components/FadeIn';
import { MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <DripDivider fill="var(--color-blush)" />
      <OrderProcessMarquee />

      <CategoryScroll />
      <FeaturedCakes />
      <BestSellerSpotlight />
      <Testimonials />

      <FadeIn>
        <section className="py-20 sm:py-24 px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center bg-blush rounded-3xl px-8 py-16 sm:px-16 sm:py-20">
            <p className="eyebrow mb-3">— One more thing</p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink mb-4 tracking-[-0.01em]">
              Ready to order your dream cake?
            </h2>
            <p className="text-muted mb-9 max-w-md mx-auto text-sm leading-relaxed">
              Whether it's a birthday, wedding, or just because — we'll make it unforgettable.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp shine-sweep inline-flex px-8 py-3.5"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              Order via WhatsApp
            </a>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
