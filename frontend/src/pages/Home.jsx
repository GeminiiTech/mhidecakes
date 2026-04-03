import HeroSection from '../components/HeroSection';
import CategoryScroll from '../components/CategoryScroll';
import FeaturedCakes from '../components/FeaturedCakes';
import HowItWorks from '../components/HowItWorks';
import Testimonials from '../components/Testimonials';
import FadeIn from '../components/FadeIn';
import { ArrowRight } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/2348116354898?text=Hi!%20I\'d%20like%20to%20order%20a%20cake';

export default function Home() {
  return (
    <div>
      <HeroSection />
      <CategoryScroll />
      <FeaturedCakes />
      <HowItWorks />
      <Testimonials />

      <FadeIn>
        <section className="py-20 px-5 sm:px-8">
          <div className="max-w-3xl mx-auto text-center bg-chocolate rounded-3xl px-8 py-16 sm:px-16 sm:py-20">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-4">
              Ready to Order Your Dream Cake?
            </h2>
            <p className="text-white/40 mb-10 max-w-md mx-auto text-sm leading-relaxed">
              Whether it's a birthday, wedding, or just because — we'll make it unforgettable.
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-white text-chocolate text-sm font-semibold rounded-full hover:bg-cream transition-colors duration-300"
            >
              Order via WhatsApp
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </a>
          </div>
        </section>
      </FadeIn>
    </div>
  );
}
