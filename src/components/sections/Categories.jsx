import { unsplashUrl } from '../../utils/images';
import { useInView } from '../../hooks/useInView';
import { categories } from '../../data/categories';

function CategoryCard({ label, sub, count, photoId, delay }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="group relative overflow-hidden rounded-lg aspect-[4/3] cursor-pointer"
      style={{
        transitionDelay: `${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease',
      }}
    >
      <img
        src={unsplashUrl(photoId, 700, 75)}
        alt={label}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      <div className="absolute inset-0 bg-red/0 group-hover:bg-red/10 transition-colors duration-300" />
      {/* Top-left count */}
      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm px-2 py-1 rounded">
        <p className="text-white/70 text-[10px] font-heading tracking-wider">{count} Products</p>
      </div>
      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-heading font-bold uppercase text-white text-lg tracking-wide leading-tight">{label}</h3>
        <p className="text-white/50 text-xs mt-1">{sub}</p>
        <div className="mt-3 flex items-center gap-1.5 text-red text-xs font-heading font-semibold tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Explore <span>→</span>
        </div>
      </div>
      {/* Red bottom border on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
    </div>
  );
}

export default function Categories() {
  const { ref, inView } = useInView();

  return (
    <section id="categories" className="section-pad bg-dark">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div
          ref={ref}
          className="text-center mb-12"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="text-red font-heading font-bold tracking-[0.3em] uppercase text-xs mb-3">Browse Categories</p>
          <h2 className="font-heading font-extrabold uppercase text-white text-4xl md:text-5xl tracking-wide">
            Find Your Instrument
          </h2>
          <p className="text-white/50 text-sm mt-3 max-w-lg mx-auto leading-relaxed">
            Explore our extensive collection of premium musical instruments and professional audio equipment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} {...cat} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  );
}
