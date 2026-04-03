import { Link } from 'react-router-dom';
import { Instagram, Mail, Phone, MapPin, Music2 } from 'lucide-react';

const WHATSAPP_URL = 'https://wa.me/2348116354898?text=Hi!%20I\'d%20like%20to%20order%20a%20cake';

export default function Footer() {
  return (
    <footer className="bg-chocolate text-white/40">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="font-heading text-xl font-bold text-white mb-3">
              Mhide<span className="text-rose-light">Cakes</span>
            </p>
            <p className="text-sm leading-relaxed text-white/30 max-w-xs">
              Premium handcrafted cakes made with love for every celebration and sweet moment.
            </p>
          </div>

          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/50 mb-5">Navigate</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors duration-300">Home</Link></li>
              <li><Link to="/cakes" className="hover:text-white transition-colors duration-300">Our Cakes</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors duration-300">About</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/50 mb-5">Get in Touch</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5"><Phone className="w-3.5 h-3.5 text-rose-light/50" strokeWidth={1.5} /> 0811 635 4898</li>
              <li className="flex items-center gap-2.5"><Mail className="w-3.5 h-3.5 text-rose-light/50" strokeWidth={1.5} /> hello@mhidecakes.com</li>
              <li className="flex items-center gap-2.5"><MapPin className="w-3.5 h-3.5 text-rose-light/50" strokeWidth={1.5} /> 123 Baker St, Sweet City</li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-medium tracking-[0.2em] uppercase text-white/50 mb-5">Follow</h4>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/irem41779?igsh=NGdtdDg4d2p3MDVt" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <Instagram className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href="https://www.tiktok.com/@mhidescakesandsuprise1?_r=1&_t=ZS-95E1LRrwOii" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <Music2 className="w-4 h-4" strokeWidth={1.5} />
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 mt-14 pt-6 text-center text-[11px] text-white/15 tracking-wide">
          &copy; {new Date().getFullYear()} MhideCakesandMore. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
