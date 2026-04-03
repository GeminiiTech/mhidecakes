import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const links = [
    { to: '/', label: 'Home' },
    { to: '/cakes', label: 'Our Cakes' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-[68px]">
          <Link to="/" className="font-heading text-xl font-bold text-chocolate tracking-tight">
            Mhide<span className="text-rose">Cakes</span>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                  isActive(link.to) ? 'text-chocolate' : 'text-muted hover:text-chocolate'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href="https://wa.me/2348116354898?text=Hi!%20I'd%20like%20to%20order%20a%20cake"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary text-xs py-2.5 px-6"
          >
            Order Now
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-chocolate/5 transition-colors duration-300"
          >
            {menuOpen
              ? <X className="w-5 h-5 text-chocolate/60" strokeWidth={1.5} />
              : <Menu className="w-5 h-5 text-chocolate/60" strokeWidth={1.5} />
            }
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden pb-5 space-y-1 border-t border-chocolate/5 pt-3">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 ${
                  isActive(link.to)
                    ? 'text-chocolate bg-warm'
                    : 'text-muted hover:text-chocolate hover:bg-warm'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://wa.me/2348116354898?text=Hi!%20I'd%20like%20to%20order%20a%20cake"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="block mx-3 mt-3 btn-primary text-center text-sm py-3"
            >
              Order Now
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
