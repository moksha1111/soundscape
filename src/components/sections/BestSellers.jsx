import { unsplashUrl } from '../../utils/images';
import { useInView } from '../../hooks/useInView';
import { products } from '../../data/products';

function StarIcon({ filled }) {
  return (
    <svg className={`w-3 h-3 ${filled ? 'text-amber-400' : 'text-white/20'}`} fill="currentColor" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

function ProductCard({ badge, badgeColor, brand, name, rating, reviews, price, originalPrice, photoId, delay }) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className="card-dark group cursor-pointer hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
      style={{
        transitionDelay: `${delay}ms`,
        opacity: inView ? 1 : 0,
        transform: inView ? 'translateY(0) translateY(0px)' : 'translateY(24px)',
        transition: 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s, box-shadow 0.3s',
      }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-dark-surface">
        <img
          src={unsplashUrl(photoId, 600, 75)}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Badge */}
        <div className={`absolute top-3 left-3 ${badgeColor} px-2.5 py-1 rounded-sm`}>
          <span className="text-white text-[10px] font-heading font-bold tracking-wider uppercase">{badge}</span>
        </div>
        {/* Wishlist */}
        <button className="absolute top-3 right-3 w-8 h-8 bg-dark/70 backdrop-blur-sm rounded-full flex items-center justify-center text-white/50 hover:text-red transition-colors opacity-0 group-hover:opacity-100">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="text-white/40 text-[11px] font-heading tracking-widest uppercase mb-1">{brand}</p>
        <h3 className="text-white text-sm font-medium leading-snug mb-2 line-clamp-2">{name}</h3>
        {/* Stars */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map(i => <StarIcon key={i} filled={i <= Math.round(rating)} />)}
          </div>
          <span className="text-amber-400 text-xs font-medium">{rating}</span>
          <span className="text-white/30 text-xs">({reviews.toLocaleString()})</span>
        </div>
        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-white font-heading font-bold text-lg">${price.toLocaleString()}</span>
            {originalPrice && (
              <span className="text-white/30 text-xs line-through">${originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button className="bg-red/10 hover:bg-red text-red hover:text-white text-xs font-heading font-bold px-3 py-1.5 rounded-sm transition-colors duration-200 tracking-wider">
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

export default function BestSellers() {
  const { ref, inView } = useInView();

  return (
    <section id="bestsellers" className="section-pad bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div
          ref={ref}
          className="flex items-end justify-between mb-10"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? 'translateY(0)' : 'translateY(24px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div>
            <p className="text-red font-heading font-bold tracking-[0.3em] uppercase text-xs mb-2">Featured Products</p>
            <h2 className="font-heading font-extrabold uppercase text-white text-3xl md:text-4xl tracking-wide">
              Best Sellers & New Arrivals
            </h2>
          </div>
          <a href="#" className="hidden md:inline-flex items-center gap-2 text-red text-sm font-heading font-semibold tracking-wider hover:text-red-hover transition-colors">
            View All Products →
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((p, i) => (
            <ProductCard key={p.id} {...p} delay={i * 80} />
          ))}
        </div>

        <div className="text-center mt-8 md:hidden">
          <a href="#" className="text-red text-sm font-heading font-semibold tracking-wider">View All Products →</a>
        </div>
      </div>
    </section>
  );
}
