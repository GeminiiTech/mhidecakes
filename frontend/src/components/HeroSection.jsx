import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { whatsappUrl } from '../utils/whatsapp.js';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900&q=85';

const SPARKLE_PATH = 'M12 1l1.5 7.5L21 10l-7.5 1.5L12 19l-1.5-7.5L3 10l7.5-1.5L12 1z';
const SPARKLES = [
  { top: '6%',   right: '10%', delay: '0s',    color: 'text-rose',     size: 'w-5 h-5'   },
  { top: '35%',  left: '-2%',  delay: '0.5s',  color: 'text-rose-hot', size: 'w-4 h-4'   },
  { bottom: '20%', left: '6%', delay: '1s',    color: 'text-gold',     size: 'w-6 h-6'   },
  { bottom: '8%',  right: '20%', delay: '1.6s', color: 'text-gold',    size: 'w-4 h-4'   },
];

const CONFETTI = [
  { left: '5%',  delay: '0s',   color: 'bg-rose',     shape: 'rounded-full' },
  { left: '18%', delay: '0.6s', color: 'bg-gold',     shape: 'rounded-sm'   },
  { left: '32%', delay: '1.2s', color: 'bg-rose-hot', shape: 'rounded-full' },
  { left: '70%', delay: '1.8s', color: 'bg-mint',     shape: 'rounded-sm'   },
  { left: '85%', delay: '2.4s', color: 'bg-rose',     shape: 'rounded-full' },
  { left: '94%', delay: '3s',   color: 'bg-gold',     shape: 'rounded-sm'   },
];

export default function HeroSection() {
  return (
    <section className="relative bg-blush overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className={`absolute bottom-0 w-1.5 h-1.5 ${c.color} ${c.shape} anim-confetti opacity-80`}
            style={{ left: c.left, animationDelay: c.delay }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-32 pb-20 sm:pt-36 sm:pb-24 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-lg">
            <p className="eyebrow mb-5">— Handcrafted with love</p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.02] text-ink mb-6 tracking-[-0.02em]">
              Freshly baked
              <br />
              cakes <em className="text-rose-gradient anim-shimmer not-italic font-medium" style={{ fontStyle: 'italic' }}>made with love.</em>
            </h1>

            <p className="text-base text-muted leading-relaxed mb-10 max-w-md">
              Custom cakes shaped by hand, baked to order with premium ingredients.
              From birthdays to weddings — and every reason in between.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp shine-sweep px-7 py-3.5"
              >
                <MessageCircle className="w-4 h-4" strokeWidth={2} />
                Order via WhatsApp
              </a>
              <Link to="/cakes" className="btn-outline px-7 py-3.5">
                View Cakes
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px] aspect-square">
              <div
                className="absolute inset-0 rounded-full anim-halo"
                style={{ background: 'radial-gradient(circle, rgba(236,65,128,0.4) 0%, transparent 65%)' }}
                aria-hidden="true"
              />

              <div className="absolute inset-[8%] rounded-full overflow-hidden anim-float-rot shadow-[0_30px_60px_-20px_rgba(236,65,128,0.35)]">
                <img
                  src={HERO_IMAGE}
                  alt="A freshly baked celebration cake"
                  className="w-full h-full object-cover"
                />
              </div>

              {SPARKLES.map((s, i) => (
                <span
                  key={i}
                  className={`absolute ${s.color} ${s.size} anim-sparkle`}
                  style={{
                    top: s.top, bottom: s.bottom, left: s.left, right: s.right,
                    animationDelay: s.delay,
                  }}
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                    <path d={SPARKLE_PATH} />
                  </svg>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
