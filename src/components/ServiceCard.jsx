import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';

const ServiceCard = ({ service, index }) => {
  const { t } = useTranslation();
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Initial animation
    gsap.fromTo(card, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, delay: index * 0.2, ease: 'power2.out' }
    );

    // Hover animations
    const handleMouseEnter = () => {
      gsap.to(card, {
        y: -10,
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
      const serviceIcon = card.querySelector('.service-icon');
      if (serviceIcon) {
        gsap.to(serviceIcon, {
          scale: 1.2,
          rotation: 10,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
      const serviceIcon = card.querySelector('.service-icon');
      if (serviceIcon) {
        gsap.to(serviceIcon, {
          scale: 1,
          rotation: 0,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    };

    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      card.removeEventListener('mouseenter', handleMouseEnter);
      card.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="card p-6 group cursor-pointer"
    >
      <div className="text-center">
        <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6 service-icon`}>
          <span className="text-3xl">{service.icon}</span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          {service.title}
        </h3>
        
        <p className="text-gray-600 mb-6 leading-relaxed">
          {service.description}
        </p>
        
        <div className="flex items-center justify-center text-primary-600 font-medium group-hover:text-primary-700 transition-colors duration-300">
          <span className="text-sm">اعرف المزيد</span>
          <ArrowRight size={16} className="mr-2 group-hover:translate-x-1 transition-transform duration-300" />
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
