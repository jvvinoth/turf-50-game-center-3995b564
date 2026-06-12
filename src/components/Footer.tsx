import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const Footer: React.FC = () => {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-surface border-t-2 border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary flex items-center justify-center">
                <span className="text-white font-display text-2xl font-bold">T50</span>
              </div>
              <span className="font-display text-2xl text-text">TURF 50</span>
            </div>
            <p className="font-body text-text-muted leading-relaxed mb-6">
              {siteContent.footer.tagline}
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href={siteContent.footer.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href={siteContent.footer.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={siteContent.footer.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border-2 border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors duration-200"
                aria-label="YouTube"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg text-text mb-4 uppercase tracking-wider">Quick Links</h3>
            <nav className="space-y-3">
              {siteContent.footer.links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="block font-body text-text-muted hover:text-primary transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg text-text mb-4 uppercase tracking-wider">Visit Us</h3>
            <p className="font-body text-text-muted leading-relaxed mb-4">
              Main Road, Mannargudi<br />
              Thiruvarur District<br />
              Tamil Nadu 614001
            </p>
            <div className="space-y-2">
              <p className="font-body text-sm text-text-muted">
                <span className="text-text font-semibold">Mon-Fri:</span> 2 PM - 11 PM
              </p>
              <p className="font-body text-sm text-text-muted">
                <span className="text-text font-semibold">Sat-Sun:</span> 10 AM - 11 PM
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t-2 border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-sm text-text-muted text-center md:text-left">
              {siteContent.footer.copyright}
            </p>
            <div className="flex gap-6">
              <a href="#" className="font-body text-sm text-text-muted hover:text-primary transition-colors duration-200">
                Privacy Policy
              </a>
              <a href="#" className="font-body text-sm text-text-muted hover:text-primary transition-colors duration-200">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
