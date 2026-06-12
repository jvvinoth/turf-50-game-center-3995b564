import React, { useEffect, useRef } from 'react';
import { Gamepad2, Trophy, Users } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Gamepad2,
  Trophy,
  Users,
};

const WhySection: React.FC = () => {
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
    <section id="why" ref={sectionRef} className="bg-background py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out text-secondary text-sm uppercase tracking-widest font-body font-semibold mb-4"
          >
            {siteContent.whySection.overline}
          </div>
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-4xl md:text-6xl text-text mb-6 tracking-tight"
          >
            {siteContent.whySection.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-body text-lg text-text-muted max-w-2xl mx-auto leading-relaxed"
          >
            {siteContent.whySection.description}
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {siteContent.whySection.features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-600 ease-out border-2 border-border p-8 hover:border-primary transition-colors duration-300 group"
              >
                <IconComponent
                  className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300"
                  size={32}
                />
                <h3 className="font-display text-2xl text-text mb-3">{feature.title}</h3>
                <p className="font-body text-base text-text-muted leading-relaxed">{feature.body}</p>
              </div>
            );
          })}
        </div>

        {/* Arena Photo Strip */}
        <div className="mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((num) => (
              <div
                key={num}
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-600 ease-out aspect-[4/3] bg-surface border-2 border-border relative overflow-hidden group"
              >
                <img
                  src={
                    num === 1
                      ? 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80'
                      : num === 2
                      ? 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80'
                      : num === 3
                      ? 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80'
                      : 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={`Gaming Arena ${num}`}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end justify-center pb-4">
                  <span className="text-text-muted text-sm font-body font-medium">Arena Photo {num}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
