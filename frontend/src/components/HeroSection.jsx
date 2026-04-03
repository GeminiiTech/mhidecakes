import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/2348116354898?text=Hi!%20I\'d%20like%20to%20order%20a%20cake';

export default function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center bg-cream">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-lg">
            <p className="section-label mb-6">Handcrafted with Love</p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-heading font-bold leading-[1.12] text-chocolate mb-6">
              Beautiful cakes for
              <br />
              <span className="text-rose italic">every occasion</span>
            </h1>

            <p className="text-base text-muted leading-relaxed mb-10 max-w-md">
              Premium handcrafted cakes for birthdays, weddings, and celebrations.
              Each creation is a work of art, made with the finest ingredients.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/cakes" className="btn-primary px-8 py-3.5">
                View Our Cakes
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp px-8 py-3.5"
              >
                Order via WhatsApp
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[460px] aspect-[4/5] rounded-3xl overflow-hidden shadow-lg shadow-chocolate/8">
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&q=80"
                alt="Beautiful handcrafted cake"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
