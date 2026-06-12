import React, { useEffect, useRef } from 'react';
import { Trophy, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('[data-animate]');
    elements?.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add('animate-in');
      }, index * 200);
    });
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center bg-background pt-20 overflow-hidden"
    >
      {/* Background glow effect */}
      <div className="absolute top-[20%] right-[10%] w-[600px] h-[600px] pointer-events-none">
        <div className="w-full h-full bg-primary/15 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 md:order-1">
            {/* Badge */}
            <div
              data-animate
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out inline-block border-2 border-secondary text-secondary px-4 py-1 mb-6 text-xs uppercase tracking-widest font-body font-semibold"
            >
              {siteContent.hero.badge}
            </div>

            {/* Headline */}
            <h1
              data-animate
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-6xl md:text-8xl text-text leading-[0.9] tracking-tight mb-6"
            >
              {siteContent.hero.headline[0]}
              <br />
              {siteContent.hero.headline[1]}
            </h1>

            {/* Subtext */}
            <p
              data-animate
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-body text-xl md:text-2xl text-text-muted max-w-xl mb-8 leading-relaxed"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-animate
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out flex flex-col sm:flex-row gap-4 mb-8"
            >
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 text-lg uppercase tracking-wider font-body font-semibold border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-300"
              >
                <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                {siteContent.hero.ctaPrimary}
              </a>
              <a
                href="#tournaments"
                className="inline-flex items-center justify-center text-secondary text-lg font-body font-semibold underline underline-offset-4 hover:text-accent transition-colors duration-200 px-4"
              >
                {siteContent.hero.ctaSecondary}
              </a>
            </div>

            {/* Trust Indicator */}
            <div
              data-animate
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out flex items-center gap-3 mt-8"
            >
              <Trophy className="text-warning" size={20} />
              <span className="text-sm text-text-muted font-body font-medium">
                {siteContent.hero.trustIndicator}
              </span>
            </div>
          </div>

          {/* Right Visual */}
          <div className="order-1 md:order-2">
            <div
              data-animate
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out aspect-[4/5] bg-surface border-2 border-border relative overflow-hidden group"
            >
              {/* Background Image Placeholder */}
              <img
                src="https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?auto=format&fit=crop&w=1600&q=80"
                alt="PS5 Gaming Setup"
                className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
              />
              
              {/* PS5 Text Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="font-display text-[200px] text-primary opacity-10 leading-none select-none">
                  {siteContent.hero.visualPlaceholder}
                </span>
              </div>

              {/* Accent Border Glow on Hover */}
              <div className="absolute inset-0 border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
