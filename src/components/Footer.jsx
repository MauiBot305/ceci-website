
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-cece-black text-white border-t border-cece-gray/20">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <h3 className="font-bodoni text-3xl">CECE</h3>
            <p className="text-sm text-white/70 font-light leading-relaxed">
              Luxury jewelry curated by Ceci Esteva. Bridging the gap between Argentine heritage and modern coastal elegance.
            </p>
          </div>

          {/* Shop */}
          <div className="space-y-6">
            <span className="font-bodoni text-lg text-cece-aqua">Jewelry</span>
            <nav className="flex flex-col space-y-3">
              <Link to="/shop" className="text-sm text-white/70 hover:text-white transition-colors">
                Shop All
              </Link>
              <Link to="/shop?category=necklaces" className="text-sm text-white/70 hover:text-white transition-colors">
                Necklaces
              </Link>
              <Link to="/shop?category=earrings" className="text-sm text-white/70 hover:text-white transition-colors">
                Earrings
              </Link>
              <Link to="/shop?category=rings" className="text-sm text-white/70 hover:text-white transition-colors">
                Rings
              </Link>
              <Link to="/shop?category=bracelets" className="text-sm text-white/70 hover:text-white transition-colors">
                Bracelets
              </Link>
            </nav>
          </div>

          {/* Customer Care */}
          <div className="space-y-6">
            <span className="font-bodoni text-lg text-cece-aqua">Client Services</span>
            <nav className="flex flex-col space-y-3">
              <Link to="/contact" className="text-sm text-white/70 hover:text-white transition-colors">
                Styling Concierge
              </Link>
              <Link to="/shipping" className="text-sm text-white/70 hover:text-white transition-colors">
                Shipping & Returns
              </Link>
              <Link to="/about" className="text-sm text-white/70 hover:text-white transition-colors">
                Our Story
              </Link>
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-6">
            <span className="font-bodoni text-lg text-cece-aqua">Follow Us</span>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/the.goldensunbeam"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="mailto:hello@cece.com"
                className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Mail className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50 font-light">
            © 2026 CECE Jewelry. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link to="/privacy" className="text-sm text-white/50 hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-sm text-white/50 hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
