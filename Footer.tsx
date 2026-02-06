import { Link } from 'react-router';
import { Leaf, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-emerald-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">VERDELIFE</span>
            </div>
            <p className="text-emerald-100 mb-4 max-w-md">
              Pure, natural wellness products made in Malaysia. 100% vegan ingredients, zero chemicals, ethical production.
            </p>
            <p className="text-sm text-emerald-300 font-medium">
              🇲🇾 Proudly Made in Malaysia
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-emerald-100 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-emerald-100 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/product" className="text-emerald-100 hover:text-white transition-colors">
                  Product
                </Link>
              </li>
              <li>
                <Link to="/philosophy" className="text-emerald-100 hover:text-white transition-colors">
                  Philosophy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-emerald-100 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <span className="text-emerald-100">Melaka, Malaysia</span>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <a href="https://wa.me/601172552201" className="text-emerald-100 hover:text-white transition-colors">
                  +60 11-7255 2201
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Mail className="w-5 h-5 text-emerald-300 mt-0.5 flex-shrink-0" />
                <a href="mailto:verdelife.fit@gmail.com" className="text-emerald-100 hover:text-white transition-colors">
                  verdelife.fit@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-emerald-800 mt-8 pt-8 text-center">
          <p className="text-emerald-200 text-sm">
            © {new Date().getFullYear()} VERDELIFE. All rights reserved.
          </p>
          <p className="text-emerald-300 text-xs mt-2">
            SSM Registered: VERDE LIFE FIT SOLUTIONS (003751383-P)
          </p>
          <p className="text-emerald-300 text-xs mt-1">
            <a href="https://www.verdelife.fit" className="hover:text-white transition-colors">
              www.verdelife.fit
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
