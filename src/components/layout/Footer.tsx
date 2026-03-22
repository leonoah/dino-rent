import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary-dark via-primary to-primary-mid text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🦖</span>
              <span className="font-extrabold text-2xl">DinoRental</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              Bringing prehistoric wonder to your events since 2018. The world's premier dinosaur rental service.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2.5 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="p-2.5 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">
              Explore
            </h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/catalog', label: 'Dinosaur Catalog' },
                { to: '/categories', label: 'Categories' },
                { to: '/about', label: 'About Us' },
                { to: '/faq', label: 'FAQ' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">
              Categories
            </h4>
            <ul className="space-y-2.5">
              {[
                { slug: 'carnivores', label: 'Carnivores' },
                { slug: 'herbivores', label: 'Herbivores' },
                { slug: 'flying', label: 'Flying Dinosaurs' },
                { slug: 'kids', label: 'Kids Friendly' },
                { slug: 'giants', label: 'Giant Dinosaurs' },
                { slug: 'events', label: 'Event Dinosaurs' },
              ].map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/categories/${cat.slug}`}
                    className="text-white/70 hover:text-white text-sm transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-white/50 mb-4">
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <Phone size={16} className="mt-0.5 flex-shrink-0" />
                <span>+1 (800) DINO-RENT</span>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <Mail size={16} className="mt-0.5 flex-shrink-0" />
                <span>hello@dinorental.com</span>
              </li>
              <li className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                <span>Serving Tel Aviv, Jerusalem, Haifa, Beer Sheva &amp; Eilat</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="inline-block mt-5 bg-accent hover:bg-amber-600 text-white px-5 py-2.5 rounded-btn text-sm font-semibold transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} DinoRental. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-white/50 hover:text-white/80 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/50 hover:text-white/80 text-sm transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
