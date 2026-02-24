const footerLinks = {
  Shop: ['Guitars', 'Keyboards', 'Drums', 'DJ Equipment', 'Studio Gear', 'Accessories'],
  'Popular Brands': ['Fender', 'Gibson', 'Martin', 'Taylor', 'Roland', 'Yamaha'],
  Learn: ['Buying Guides', 'How-To Videos', 'Artist Interviews', 'Gear Reviews', 'Blog'],
  Support: ['Help Center', 'Shipping Info', 'Returns Policy', 'Track Order', 'Contact Us'],
};

const socials = [
  { label: 'FB', href: '#' },
  { label: 'TW', href: '#' },
  { label: 'IG', href: '#' },
  { label: 'YT', href: '#' },
];

const payments = ['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay'];

export default function Footer() {
  return (
    <footer className="bg-dark-card border-t border-white/8">
      {/* Newsletter strip */}
      <div className="border-b border-white/8 px-6 md:px-12 lg:px-20 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-heading font-bold uppercase text-white text-xl tracking-wide mb-1">
              Join the SoundScape Community
            </h3>
            <p className="text-white/45 text-sm">Subscribe for exclusive deals, new arrivals, and musician tips.</p>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-64 bg-dark-surface border border-white/10 rounded-sm px-4 py-3 text-white text-sm placeholder-white/30 focus:outline-none focus:border-red/40"
            />
            <button className="btn-red rounded-sm text-xs whitespace-nowrap">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl bg-logo-gradient flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">S</span>
              </div>
              <span className="font-heading font-bold text-white tracking-[0.1em] uppercase text-lg">SoundScape</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">
              Your trusted destination for premium musical instruments and professional audio gear since 2010.
            </p>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a key={s.label} href={s.href}
                   className="w-9 h-9 border border-white/15 hover:border-white/40 rounded-full flex items-center justify-center text-white/40 hover:text-white text-[10px] font-bold transition-colors">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <p className="font-heading font-bold uppercase tracking-[0.2em] text-white text-xs mb-5">{group}</p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/40 hover:text-white text-sm transition-colors duration-200">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 px-6 md:px-12 lg:px-20 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">© 2025 SoundScape. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <span className="text-white/30 text-xs">We accept:</span>
            {payments.map((p) => (
              <span key={p} className="border border-white/15 rounded px-2.5 py-1 text-white/50 text-[11px]">{p}</span>
            ))}
          </div>
          <div className="flex gap-5">
            {['Privacy Policy', 'Terms of Service'].map((item) => (
              <a key={item} href="#" className="text-white/30 hover:text-white/70 text-xs transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
