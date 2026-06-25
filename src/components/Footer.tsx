import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, MapPin, Phone, MessageCircle } from 'lucide-react';
import { useAdmin } from '../context/AdminContext';

export default function Footer() {
  const { settings } = useAdmin();

  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <img src={settings.logoUrl} alt={settings.storeName} className="h-12 w-auto brightness-0 invert" />
              <span className="font-serif text-2xl font-bold text-white">{settings.storeName}</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed">
              Sri Lankan online boutique for elegant dresses. Curated styles for weddings, office, beach days, and every special moment.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="p-2 bg-stone-800 rounded-full hover:bg-amber-700 transition-colors"
                  aria-label="Social media"
                >
                  <Icon size={18} />
                </a>
              ))}
              <a
                href={`https://wa.me/${(settings.whatsappNumber || '').replace(/\s/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-stone-800 rounded-full hover:bg-green-600 transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Home', path: '/' },
                { name: 'Shop', path: '/shop' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact', path: '/contact' },
                { name: 'FAQs', path: '/faq' },
                { name: 'My Account', path: '/account' },
                { name: 'Wishlist', path: '/wishlist' },
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.path} className="hover:text-amber-500 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-3 text-sm">
              {[
                { name: 'Women Fashion', path: '/shop' },
                { name: 'Men Fashion', path: '/shop' },
                { name: 'Kids Fashion', path: '/shop' },
                { name: 'Accessories', path: '/shop' },
                { name: 'Footwear', path: '/shop' },
              ].map(item => (
                <li key={item.name}>
                  <Link to={item.path} className="hover:text-amber-500 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-500 mt-0.5 shrink-0" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-amber-500 shrink-0" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle size={18} className="text-green-500 shrink-0" />
                <a
                  href={`https://wa.me/${(settings.whatsappNumber || '').replace(/\s/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-500 transition-colors"
                >
                  WhatsApp: {settings.whatsappNumber || '+94 11 234 5678'}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-amber-500 shrink-0" />
                <span>{settings.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-stone-500">
          <p>&copy; {new Date().getFullYear()} {settings.storeName}. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link to="/privacy" className="hover:text-amber-500 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-amber-500 transition-colors">Terms of Service</Link>
            <Link to="/shipping" className="hover:text-amber-500 transition-colors">Shipping</Link>
            <Link to="/returns" className="hover:text-amber-500 transition-colors">Returns</Link>
            <Link to="/admin" className="hover:text-amber-500 transition-colors">Admin Login</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
