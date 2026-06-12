import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const PricingSection: React.FC = () => {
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
    <section id="pricing" ref={sectionRef} className="bg-surface py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out text-secondary text-sm uppercase tracking-widest font-body font-semibold mb-4"
          >
            {siteContent.pricing.overline}
          </div>
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-4xl md:text-6xl text-text mb-6 tracking-tight"
          >
            {siteContent.pricing.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-body text-lg text-text-muted leading-relaxed"
          >
            {siteContent.pricing.description}
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.pricing.plans.map((plan, index) => (
            <div
              key={index}
              data-reveal
              className={`opacity-0 translate-y-8 transition-all duration-600 ease-out border-2 p-8 hover:-translate-y-1 transition-all duration-300 relative ${
                plan.highlight
                  ? 'border-primary bg-background shadow-[0_0_40px_rgba(255,77,0,0.3)]'
                  : 'border-border hover:border-primary'
              }`}
            >
              {/* Badge for highlighted plan */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-warning text-background px-4 py-1 text-xs uppercase font-body font-bold tracking-wider">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Plan Name */}
              <h3 className="font-display text-2xl text-text mb-4 text-center">{plan.name}</h3>

              {/* Price */}
              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center gap-1 mb-2">
                  <span className="font-display text-5xl text-primary">{plan.price}</span>
                </div>
                <p className="text-text-muted text-sm uppercase tracking-wider font-body">{plan.period}</p>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="text-accent flex-shrink-0 mt-0.5" size={18} />
                    <span className="text-text-muted font-body text-sm leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className={`block text-center py-3 px-6 uppercase text-sm tracking-wider font-body font-semibold border-2 transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-primary text-white border-primary hover:bg-transparent hover:text-primary'
                    : 'bg-transparent text-text border-border hover:border-primary hover:text-primary'
                }`}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
