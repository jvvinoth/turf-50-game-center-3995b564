import React, { useEffect, useRef } from 'react';
import { Star, Zap } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const GamesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('[data-reveal]');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="games" ref={sectionRef} className="bg-surface py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out text-secondary text-sm uppercase tracking-widest font-body font-semibold mb-4"
          >
            {siteContent.games.overline}
          </div>
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-4xl md:text-6xl text-text mb-6 tracking-tight"
          >
            {siteContent.games.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-body text-lg text-text-muted leading-relaxed"
          >
            {siteContent.games.description}
          </p>
        </div>

        {/* Featured: Son of Thanjai */}
        <div
          data-reveal
          className="opacity-0 translate-y-8 transition-all duration-600 ease-out mb-16 border-2 border-primary p-8 md:p-12 relative overflow-hidden group"
        >
          {/* Background glow */}
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
            {/* Left Content */}
            <div className="md:w-1/2">
              <div className="bg-primary text-white text-xs uppercase px-3 py-1 inline-block mb-4 font-body font-semibold tracking-wider">
                {siteContent.games.featured.badge}
              </div>
              <h3 className="font-display text-3xl md:text-5xl text-text mb-4">
                {siteContent.games.featured.title}
              </h3>
              <p className="font-body text-base text-text-muted mb-6 leading-relaxed">
                {siteContent.games.featured.description}
              </p>
              <div className="grid grid-cols-2 gap-3">
                {siteContent.games.featured.specs.map((spec, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Zap className="text-accent flex-shrink-0" size={16} />
                    <span className="text-sm text-text-muted font-body">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="md:w-1/2">
              <div className="aspect-[16/9] bg-background border-2 border-border relative overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1556438064-2d7646166914?auto=format&fit=crop&w=1600&q=80"
                  alt="Son of Thanjai - Tamil Gaming"
                  className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Star className="text-warning opacity-20" size={120} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Popular Games Grid */}
        <div>
          <h3
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-2xl md:text-3xl text-text mb-8 text-center"
          >
            Popular Titles
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {siteContent.games.popular.map((game, index) => (
              <div
                key={index}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-600 ease-out border-2 border-border p-6 hover:border-secondary transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="aspect-square bg-background mb-4 relative overflow-hidden">
                  <img
                    src={`https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=400&q=80&sig=${index}`}
                    alt={game.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Gamepad2 className="text-primary opacity-30" size={48} />
                  </div>
                </div>
                <h4 className="font-display text-lg text-text mb-1 leading-tight">{game.title}</h4>
                <p className="text-xs text-text-muted uppercase tracking-wider font-body">{game.genre}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Import this at the top for the icon
import { Gamepad2 } from 'lucide-react';

export default GamesSection;
