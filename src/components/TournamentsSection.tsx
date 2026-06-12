import React, { useEffect, useRef } from 'react';
import { Calendar, Clock, Trophy, Users, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const TournamentsSection: React.FC = () => {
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
    <section id="tournaments" ref={sectionRef} className="bg-background py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out text-secondary text-sm uppercase tracking-widest font-body font-semibold mb-4"
          >
            {siteContent.tournaments.overline}
          </div>
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-4xl md:text-6xl text-text mb-6 tracking-tight"
          >
            {siteContent.tournaments.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-body text-lg text-text-muted leading-relaxed"
          >
            {siteContent.tournaments.description}
          </p>
        </div>

        {/* Tournaments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {siteContent.tournaments.upcoming.map((tournament, index) => (
            <div
              key={index}
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-600 ease-out border-2 border-border p-8 hover:border-primary hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Accent corner */}
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary/10 transform translate-x-8 -translate-y-8 rotate-45 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-300" />

              <h3 className="font-display text-2xl text-text mb-4 relative z-10">{tournament.title}</h3>

              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <Calendar className="text-secondary flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-text-muted font-body text-sm">{tournament.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="text-secondary flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-text-muted font-body text-sm">{tournament.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Trophy className="text-warning flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-text font-body text-sm font-semibold">{tournament.prize}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="text-accent flex-shrink-0 mt-0.5" size={18} />
                  <div>
                    <p className="text-text-muted font-body text-sm">{tournament.format}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t-2 border-border">
                <span className="inline-block bg-accent/20 text-accent px-3 py-1 text-xs uppercase font-body font-semibold tracking-wider">
                  {tournament.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          data-reveal
          className="opacity-0 translate-y-8 transition-all duration-600 ease-out text-center"
        >
          <a
            href="https://wa.me/91XXXXXXXXXX"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 text-lg uppercase tracking-wider font-body font-semibold border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-300"
          >
            <MessageCircle size={20} />
            {siteContent.tournaments.cta}
          </a>
        </div>
      </div>
    </section>
  );
};

export default TournamentsSection;
