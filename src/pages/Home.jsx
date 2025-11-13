import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Users, Award, Clock } from 'lucide-react';
import { gsap } from 'gsap';
import BookingForm from '../components/BookingForm';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';

const Home = () => {
  const { t } = useTranslation();

  useEffect(() => {
    // Hero section animation
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroButtons = document.querySelector('.hero-buttons');
    const statItems = document.querySelectorAll('.stat-item');
    
    if (heroTitle) {
      gsap.fromTo(heroTitle, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
      );
    }
    
    if (heroSubtitle) {
      gsap.fromTo(heroSubtitle, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power2.out' }
      );
    }
    
    if (heroButtons) {
      gsap.fromTo(heroButtons, 
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.6, ease: 'power2.out' }
      );
    }

    // Stats animation
    if (statItems.length > 0) {
      gsap.fromTo(statItems, 
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, stagger: 0.2, delay: 1, ease: 'back.out(1.7)' }
      );
    }
  }, []);

  const services = [
    {
      id: 'cardiology',
      icon: '❤️',
      title: t('services.cardiology.title'),
      description: t('services.cardiology.description'),
      color: 'from-red-500 to-pink-500'
    },
    {
      id: 'neurology',
      icon: '🧠',
      title: t('services.neurology.title'),
      description: t('services.neurology.description'),
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'orthopedics',
      icon: '🦴',
      title: t('services.orthopedics.title'),
      description: t('services.orthopedics.description'),
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'pediatrics',
      icon: '👶',
      title: t('services.pediatrics.title'),
      description: t('services.pediatrics.description'),
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'أحمد محمد',
      rating: 5,
      text: 'خدمة ممتازة ومهنية عالية. فريق العمل متعاون جداً والطبيب كان دقيق في التشخيص.',
      avatar: '👨‍💼'
    },
    {
      id: 2,
      name: 'فاطمة أحمد',
      rating: 5,
      text: 'تجربة رائعة من البداية للنهاية. المركز نظيف والمواعيد منظمة.',
      avatar: '👩‍💼'
    },
    {
      id: 3,
      name: 'محمد علي',
      rating: 5,
      text: 'أشكركم على الرعاية المتميزة. سأعود مرة أخرى بالتأكيد.',
      avatar: '👨‍🔬'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="hero-title text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            {t('hero.title')}
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            {t('hero.subtitle')}
          </p>
          <div className="hero-buttons flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="btn-primary inline-flex items-center">
              {t('hero.cta')}
              <ArrowRight size={20} className="mr-2" />
            </Link>
            <Link to="/about" className="btn-secondary inline-flex items-center">
              {t('hero.learnMore')}
              <ArrowRight size={20} className="mr-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="stat-item text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-primary-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">1000+</h3>
              <p className="text-gray-600">مريض راضٍ</p>
            </div>
            <div className="stat-item text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={32} className="text-primary-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">15+</h3>
              <p className="text-gray-600">سنة خبرة</p>
            </div>
            <div className="stat-item text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-primary-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">4.9</h3>
              <p className="text-gray-600">تقييم العملاء</p>
            </div>
            <div className="stat-item text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-primary-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">24/7</h3>
              <p className="text-gray-600">خدمة الطوارئ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('services.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              {t('services.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="py-20 bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {t('booking.title')}
              </h2>
              <p className="text-xl text-gray-600">
                {t('booking.subtitle')}
              </p>
            </div>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t('testimonials.title')}
            </h2>
            <p className="text-xl text-gray-600">
              {t('testimonials.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
