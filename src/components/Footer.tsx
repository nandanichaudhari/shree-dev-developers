import React from 'react';
import { Logo } from './Logo';
import { Phone, Mail, MapPin, Globe, ArrowUp, Instagram, Facebook, Linkedin, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0e271d] text-[#F8F5EF] pt-20 pb-12 border-t border-[#C8A96A]/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand Line & Description */}
          <div className="space-y-4">
            <Logo variant="light" showTagline={true} />
            <p className="text-xs text-white/70 leading-relaxed max-w-sm pt-2">
              Shree Dev Developers — Turning Land Into Opportunities. Premium plots with 100% clear titles, DTCP & RERA approvals, and long-term value.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#E5D2A8] hover:bg-[#C8A96A] hover:text-[#143528] transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#E5D2A8] hover:bg-[#C8A96A] hover:text-[#143528] transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#E5D2A8] hover:bg-[#C8A96A] hover:text-[#143528] transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#E5D2A8] hover:bg-[#C8A96A] hover:text-[#143528] transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#E5D2A8] mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              <li><a href="#home" className="hover:text-[#C8A96A] transition-colors">Home</a></li>
              <li><a href="#projects" className="hover:text-[#C8A96A] transition-colors">Featured Projects</a></li>
              <li><a href="#why-us" className="hover:text-[#C8A96A] transition-colors">Why Choose Us</a></li>
              <li><a href="#investment-benefits" className="hover:text-[#C8A96A] transition-colors">Investment Benefits</a></li>
              <li><a href="#trust" className="hover:text-[#C8A96A] transition-colors">Trust & Credentials</a></li>
              <li><a href="#contact" className="hover:text-[#C8A96A] transition-colors">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#E5D2A8] mb-4">
              Contact Information
            </h4>
            <div className="space-y-3 text-xs text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                <span>Shree Dev Tower, Airport Corridor Road, Tech Zone, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <a href="tel:+919876543210" className="hover:text-[#C8A96A] transition-colors font-medium">
                  +91 98765 43210
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C8A96A] shrink-0" />
                <a href="mailto:info@shreedevdevelopers.com" className="hover:text-[#C8A96A] transition-colors">
                  info@shreedevdevelopers.com
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Google Maps Link & Scroll Top */}
          <div className="space-y-3">
            <h4 className="font-serif text-lg font-bold text-[#E5D2A8] mb-4">
              Find Our Office
            </h4>
            <p className="text-xs text-white/70">
              Visit our headquarters or schedule a free site trip with our plot advisors.
            </p>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 text-xs font-bold text-[#E5D2A8] border border-[#C8A96A]/40 hover:bg-[#C8A96A] hover:text-[#143528] transition-all duration-300"
            >
              <Globe className="w-4 h-4" />
              <span>Open Google Maps</span>
            </a>

            <div className="pt-4">
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/5 text-xs text-[#C8A96A] hover:bg-white/10 transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to Top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <div>
            © {new Date().getFullYear()} <strong>Shree Dev Developers</strong>. All Rights Reserved.
          </div>

          <div className="flex items-center gap-6 text-xs">
            <a href="#" className="hover:text-[#C8A96A] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#C8A96A] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#C8A96A] transition-colors">RERA Disclosures</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

