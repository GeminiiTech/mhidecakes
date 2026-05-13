import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { whatsappUrl } from '../utils/whatsapp.js';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/cakes', label: 'Cakes' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const isActive = (path) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link to="/" className="font-display text-xl sm:text-2xl font-semibold text-ink tracking-tight">
            <span className="text-rose">Mhide</span>Cakes
          </Link>

          <div className="hidden md:flex items-center gap-9">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${
                  isActive(link.to) ? 'text-rose' : 'text-ink/70 hover:text-rose'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-whatsapp shine-sweep text-xs py-2.5 px-5"
          >
            <MessageCircle className="w-4 h-4" strokeWidth={2} />
            Order
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 rounded-full hover:bg-rose/10 transition-colors duration-300"
          >
            {menuOpen
              ? <X className="w-5 h-5 text-ink/70" strokeWidth={1.75} />
              : <Menu className="w-5 h-5 text-ink/70" strokeWidth={1.75} />
            }
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-5 space-y-1 border-t border-ink/5 pt-3">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-semibold rounded-xl transition-all duration-200 ${
                  isActive(link.to)
                    ? 'text-rose bg-blush'
                    : 'text-ink/80 hover:text-rose hover:bg-blush'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 mx-3 btn-whatsapp shine-sweep w-[calc(100%-1.5rem)] py-3 text-sm"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={2} />
              Order via WhatsApp
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
