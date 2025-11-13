import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, Phone, Mail, X } from 'lucide-react';
import { gsap } from 'gsap';

const FloatingContact = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  // Configuration - يمكن تعديل هذه الروابط
  const contactLinks = {
    whatsapp: 'https://wa.me/966XXXXXXXXX', // استبدل برقم الواتساب الحقيقي
    messenger: 'https://m.me/yourpage', // استبدل بصفحة الماسنجر
    phone: 'tel:+966XXXXXXXXX' // استبدل برقم الهاتف الحقيقي
  };

  useEffect(() => {
    const menu = document.querySelector('.floating-menu');
    const items = document.querySelectorAll('.floating-item');
    
    if (isOpen && menu) {
      gsap.fromTo(menu, 
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' }
      );
      if (items.length > 0) {
        gsap.fromTo(items, 
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.2, stagger: 0.1, ease: 'back.out(1.7)' }
        );
      }
    } else if (menu) {
      gsap.to(menu, {
        scale: 0,
        opacity: 0,
        duration: 0.2,
        ease: 'back.in(1.7)'
      });
    }
  }, [isOpen]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleContactClick = (type) => {
    // إضافة تأثير بصري عند النقر
    const element = document.querySelector(`.floating-item[data-type="${type}"]`);
    if (element) {
      gsap.to(element, {
        scale: 0.8,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      });
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      {/* Floating Menu */}
      {isOpen && (
        <div className="floating-menu absolute bottom-16 left-0 bg-white rounded-2xl shadow-2xl p-4 space-y-3 min-w-[200px]">
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-item flex items-center space-x-3 space-x-reverse p-3 rounded-xl hover:bg-green-50 transition-colors duration-300"
            data-type="whatsapp"
            onClick={() => handleContactClick('whatsapp')}
          >
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <MessageCircle size={20} className="text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-800">{t('contact.whatsapp')}</p>
              <p className="text-sm text-gray-500">واتساب</p>
            </div>
          </a>

          <a
            href={contactLinks.messenger}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-item flex items-center space-x-3 space-x-reverse p-3 rounded-xl hover:bg-blue-50 transition-colors duration-300"
            data-type="messenger"
            onClick={() => handleContactClick('messenger')}
          >
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
              <MessageCircle size={20} className="text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-800">{t('contact.messenger')}</p>
              <p className="text-sm text-gray-500">ماسنجر</p>
            </div>
          </a>

          <a
            href={contactLinks.phone}
            className="floating-item flex items-center space-x-3 space-x-reverse p-3 rounded-xl hover:bg-primary-50 transition-colors duration-300"
            data-type="phone"
            onClick={() => handleContactClick('phone')}
          >
            <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
              <Phone size={20} className="text-white" />
            </div>
            <div>
              <p className="font-medium text-gray-800">{t('contact.call')}</p>
              <p className="text-sm text-gray-500">اتصال مباشر</p>
            </div>
          </a>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onClick={toggleMenu}
        className="relative w-14 h-14 bg-primary-600 hover:bg-primary-700 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
      >
        {isOpen ? (
          <X size={24} className="text-white" />
        ) : (
          <MessageCircle size={24} className="text-white" />
        )}
        
        {/* Pulse animation */}
        <div className="absolute inset-0 rounded-full bg-primary-600 animate-ping opacity-20"></div>
      </button>

      {/* Tooltip */}
      {!isOpen && (
        <div className="absolute bottom-16 left-0 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {t('contact.title')}
        </div>
      )}
    </div>
  );
};

export default FloatingContact;
