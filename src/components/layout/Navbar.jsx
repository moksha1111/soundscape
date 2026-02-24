import { useState, useEffect } from 'react';

const navLinks = [
  { label: 'Shop', href: '#categories' },
  { label: 'Instruments', href: '#categories' },
  { label: 'Brands', href: '#performance' },
  { label: 'Learn', href: '#' },
  { label: 'Deals', href: '#bestsellers' },
  { label: 'Contact', href: '#contact' },
];

function SearchIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
    </svg>
  );
}
function HeartIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}
function CartIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
}
function UserIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
    </svg>
  );
}
function MenuIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path d="M3 12h18M3 6h18M3 18h18" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-dark/98 backdrop-blur-md shadow-black/40 shadow-lg' : 'bg-dark/90 backdrop-blur-sm'
    } border-b border-white/5`}>
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16">

        {/* Logo */}
        <a href="#" className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-logo-gradient flex items-center justify-center">
            <span className="text-white font-heading font-bold text-lg">S</span>
          </div>
          <span className="font-heading font-bold text-white tracking-[0.1em] uppercase text-lg">SoundScape</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <li key={link.href + link.label}>
              <a href={link.href} className="nav-link">
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-red group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* Right icons */}
        <div className="hidden lg:flex items-center gap-1">
          {[SearchIcon, HeartIcon].map((Icon, i) => (
            <button key={i} className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white transition-colors">
              <Icon />
            </button>
          ))}
          {/* Cart with badge */}
          <button className="w-9 h-9 relative flex items-center justify-center text-white/50 hover:text-white transition-colors">
            <CartIcon />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red rounded-full text-[9px] font-bold flex items-center justify-center text-white">3</span>
          </button>
          <button className="w-9 h-9 flex items-center justify-center text-white/50 hover:text-white transition-colors">
            <UserIcon />
          </button>
          <a href="#categories" className="ml-3 btn-red text-xs py-2.5 px-5 rounded-sm">
            Shop Instruments
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="lg:hidden text-white/70 hover:text-white" onClick={() => setMenuOpen(!menuOpen)}>
          <MenuIcon />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-dark-card border-t border-white/10 px-6 py-5">
          <ul className="space-y-3 mb-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMenuOpen(false)}
                   className="block text-white/70 hover:text-white text-sm font-heading tracking-widest uppercase py-1.5">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#categories" className="btn-red text-xs w-full justify-center rounded-sm">
            Shop Instruments
          </a>
        </div>
      )}
    </nav>
  );
}
