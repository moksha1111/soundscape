import { unsplashUrl } from '../../utils/images';

const stats = [
  { value: '50K+', label: 'Products' },
  { value: '200+', label: 'Brands' },
  { value: '1M+', label: 'Musicians' },
];

function ArrowRight() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}
function PlayIcon() {
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={unsplashUrl('1493225457124-a3eb161ffa5f', 1920, 85)}
          alt="Guitarist on stage"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-10 w-full">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 bg-red px-3 py-1 text-white text-xs font-heading font-bold tracking-widest uppercase mb-6"
          style={{ animation: 'fadeUp 0.5s 0.2s ease forwards', opacity: 0 }}
        >
          New Arrivals 2024
        </div>

        {/* Headline */}
        <h1
          className="font-heading font-extrabold uppercase leading-none text-white mb-2"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', animation: 'fadeUp 0.6s 0.35s ease forwards', opacity: 0 }}
        >
          Your Sound
        </h1>
        <h1
          className="font-heading font-extrabold uppercase leading-none text-red mb-8"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)', animation: 'fadeUp 0.6s 0.5s ease forwards', opacity: 0 }}
        >
          Starts Here.
        </h1>

        {/* Subtitle */}
        <p
          className="text-white/60 text-base md:text-lg max-w-md leading-relaxed mb-10"
          style={{ animation: 'fadeUp 0.6s 0.65s ease forwards', opacity: 0 }}
        >
          Explore premium musical instruments, studio gear, and audio equipment trusted by musicians worldwide. From beginner to professional.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-wrap gap-4 mb-16"
          style={{ animation: 'fadeUp 0.6s 0.8s ease forwards', opacity: 0 }}
        >
          <a href="#categories" className="btn-red rounded-sm">
            Explore Instruments <ArrowRight />
          </a>
          <a href="#bestsellers" className="btn-outline rounded-sm">
            <PlayIcon /> Shop Best Sellers
          </a>
        </div>

        {/* Stats */}
        <div
          className="flex flex-wrap gap-10"
          style={{ animation: 'fadeUp 0.6s 0.95s ease forwards', opacity: 0 }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-heading font-extrabold text-3xl text-white">{s.value}</p>
              <p className="text-white/40 text-xs tracking-wider uppercase mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
