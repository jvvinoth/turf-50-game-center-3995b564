import React, { useEffect, useRef } from 'react';
import { MapPin, Clock, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const ContactSection: React.FC = () => {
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
    <section id="contact" ref={sectionRef} className="bg-background py-16 md:py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out text-secondary text-sm uppercase tracking-widest font-body font-semibold mb-4"
          >
            {siteContent.contact.overline}
          </div>
          <h2
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-display text-4xl md:text-6xl text-text mb-6 tracking-tight"
          >
            {siteContent.contact.headline}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out font-body text-lg text-text-muted leading-relaxed"
          >
            {siteContent.contact.description}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Map */}
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out"
          >
            <div className="aspect-[4/3] bg-surface border-2 border-border relative overflow-hidden">
              {/* Google Maps Embed Placeholder */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3928.8!2d79.45!3d10.33!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDE5JzQ4LjAiTiA3OcKwMjcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Turf 50 Game Center Location"
              />
            </div>
          </div>

          {/* Contact Details */}
          <div
            data-reveal
            className="opacity-0 translate-y-8 transition-all duration-600 ease-out space-y-8"
          >
            {/* Address */}
            <div className="border-2 border-border p-6 hover:border-primary transition-colors duration-300">
              <div className="flex items-start gap-4">
                <MapPin className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-display text-xl text-text mb-2">Location</h3>
                  <p className="font-body text-text-muted leading-relaxed">
                    {siteContent.contact.details.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="border-2 border-border p-6 hover:border-primary transition-colors duration-300">
              <div className="flex items-start gap-4">
                <Clock className="text-secondary flex-shrink-0 mt-1" size={24} />
                <div className="flex-1">
                  <h3 className="font-display text-xl text-text mb-4">Hours</h3>
                  {siteContent.contact.details.hours.map((hour, index) => (
                    <div key={index} className="flex justify-between mb-2">
                      <span className="font-body text-text-muted">{hour.days}</span>
                      <span className="font-body text-text font-semibold">{hour.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <div className="border-2 border-primary p-6 bg-primary/5">
              <div className="flex items-start gap-4 mb-4">
                <MessageCircle className="text-primary flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="font-display text-xl text-text mb-2">Quick Booking</h3>
                  <p className="font-body text-text-muted mb-4 leading-relaxed">
                    Message us on WhatsApp for instant bookings, tournament registration, or any questions.
                  </p>
                  <a
                    href="https://wa.me/91XXXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 uppercase text-sm tracking-wider font-body font-semibold border-2 border-primary hover:bg-transparent hover:text-primary transition-all duration-300"
                  >
                    <MessageCircle size={18} />
                    {siteContent.contact.cta}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
