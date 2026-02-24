import { unsplashUrl } from '../../utils/images';
import { useInView } from '../../hooks/useInView';
import { features, stats } from '../../data/features';

function ProgressBar({ label, value, suffix, delay }) {
  const { ref, inView } = useInView();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms`, opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.5s ease, transform 0.5s ease' }}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-white/70 text-sm font-heading tracking-wide uppercase text-xs">{label}</span>
        <span className="text-white font-heading font-bold text-sm">{value}{suffix}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-red to-orange-500 rounded-full transition-all duration-1000"
          style={{ width: inView ? `${Math.min(value, 100)}%` : '0%', transitionDelay: `${delay + 200}ms` }}
        />
      </div>
    </div>
  );
}

export default function Performance() {
  const { ref: headRef, inView: headInView } = useInView();

  return (
    <section id="performance" className="relative section-pad bg-dark overflow-hidden">
      {/* Background image with strong overlay */}
      <div className="absolute inset-0">
        <img
          src={unsplashUrl('1493225457124-a3eb161ffa5f', 1600, 70)}
          alt="Performance background"
          className="w-full h-full object-cover object-center opacity-20"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/80 to-dark/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — text */}
          <div
            ref={headRef}
            style={{ opacity: headInView ? 1 : 0, transform: headInView ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
          >
            <p className="text-red font-heading font-bold tracking-[0.3em] uppercase text-xs mb-4">For Musicians, By Musicians</p>
            <h2 className="font-heading font-extrabold uppercase leading-none text-5xl md:text-6xl text-white mb-3">
              Crafted For
            </h2>
            <h2 className="font-heading font-extrabold uppercase leading-none text-5xl md:text-6xl text-red mb-8">
              Performance
            </h2>
            <p className="text-white/55 text-sm leading-relaxed mb-10 max-w-md">
              We understand the passion that drives every musician. That's why we partner with legendary brands to bring you instruments that inspire creativity and elevate your sound to new heights.
            </p>
            {/* Feature grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {features.map((f) => (
                <div key={f.id} className="flex items-start gap-3">
                  <div className="w-9 h-9 bg-red/10 border border-red/20 rounded-lg flex items-center justify-center shrink-0 text-base">
                    {f.icon}
                  </div>
                  <div>
                    <p className="text-white font-heading font-bold uppercase text-xs tracking-wider mb-1">{f.title}</p>
                    <p className="text-white/45 text-xs leading-relaxed">{f.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4">
              <a href="#contact" className="btn-red rounded-sm text-xs">Explore Our Story</a>
              <a href="#" className="btn-outline rounded-sm text-xs">Meet the Artists</a>
            </div>
          </div>

          {/* Right — stats */}
          <div className="bg-dark-card/80 backdrop-blur border border-white/10 rounded-xl p-8">
            <h3 className="font-heading font-bold uppercase text-white tracking-wider text-lg mb-8">
              Trusted by Professionals
            </h3>
            <div className="space-y-7">
              {stats.map((s, i) => (
                <ProgressBar key={s.label} label={s.label} value={s.value} suffix={s.suffix} delay={i * 150} />
              ))}
            </div>
            <div className="mt-8 pt-7 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['1493225457124-a3eb161ffa5f','1510915361894-db8b60106cb1','1520523839897-bd0b52f945a0'].map((id) => (
                    <img key={id} src={unsplashUrl(id, 60, 70)} alt="" className="w-8 h-8 rounded-full border-2 border-dark-card object-cover" />
                  ))}
                </div>
                <div>
                  <p className="text-white text-sm font-heading font-bold">Join 1M+ Musicians</p>
                  <p className="text-white/40 text-xs">Who trust SoundScape</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
