import { Link } from 'react-router-dom';
import { Crown, Phone, Mail, Instagram, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cream border-t border-gray-200">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Slogan */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Crown className="w-8 h-8 text-matte-gold" />
              <span className="font-serif text-xl font-bold text-matte-gold">
                Seri Anggun Couture
              </span>
            </div>
            <p className="text-gray-text text-sm leading-relaxed">
              Menghias Mahkota Raja Sehari Anda dengan koleksi pakaian pengantin yang eksklusif dan mewah.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-dark-text">
              Pautan Pantas
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-text hover:text-matte-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/brides" className="text-gray-text hover:text-matte-gold transition-colors">
                  Koleksi Brides
                </Link>
              </li>
              <li>
                <Link to="/grooms" className="text-gray-text hover:text-matte-gold transition-colors">
                  Koleksi Grooms
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-text hover:text-matte-gold transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-text hover:text-matte-gold transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-dark-text">
              Hubungi Kami
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-matte-gold flex-shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/601161219048"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-text hover:text-matte-gold transition-colors"
                >
                  011-61219048
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-matte-gold flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:fazlinMatTamidi@gmail.com"
                  className="text-gray-text hover:text-matte-gold transition-colors break-all"
                >
                  fazlinMatTamidi@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-matte-gold flex-shrink-0 mt-0.5" />
                <span className="text-gray-text text-sm">
                  G-01, The Grand Luxe, Jln Permaisuri 9, 56000 Kuala Lumpur
                </span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-matte-gold flex-shrink-0 mt-0.5" />
                <span className="text-gray-text text-sm">
                  11:00 AM - 7:00 PM<br />
                  (Tutup Isnin)
                </span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-dark-text">
              Ikuti Kami
            </h3>
            <a
              href="https://www.instagram.com/nrfalynnnn/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-gray-text hover:text-matte-gold transition-colors group"
            >
              <Instagram className="w-6 h-6" />
              <span>@nrfalynnnn</span>
            </a>
            <p className="text-gray-text text-sm mt-4 leading-relaxed">
              Ikuti kami untuk melihat koleksi terkini, testimoni pelanggan, dan inspirasi pakaian pengantin.
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 py-6">
        <div className="container-custom">
          <p className="text-center text-gray-text text-sm">
            © {new Date().getFullYear()} Seri Anggun Couture. Hak Cipta Terpelihara.
          </p>
        </div>
      </div>
    </footer>
  );
}
