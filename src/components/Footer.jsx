import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white relative z-10">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">DC</span>
              </div>
              <span className="text-xl font-bold">Doctor Care</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors duration-300">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors duration-300">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-white transition-colors duration-300">
                  {t('nav.services')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-white transition-colors duration-300">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('footer.services')}</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-300">{t('services.cardiology.title')}</li>
              <li className="text-gray-300">{t('services.neurology.title')}</li>
              <li className="text-gray-300">{t('services.orthopedics.title')}</li>
              <li className="text-gray-300">{t('services.pediatrics.title')}</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">{t('footer.contact')}</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin size={16} className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  الرياض، المملكة العربية السعودية
                </span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone size={16} className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+966 XX XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Mail size={16} className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">info@doctorcare.com</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Clock size={16} className="text-primary-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  الأحد - الخميس: 8:00 - 20:00
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} Doctor Care. {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


