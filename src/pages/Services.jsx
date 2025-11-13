import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Clock, Users, Shield, Star } from 'lucide-react';
import { gsap } from 'gsap';
import ServiceCard from '../components/ServiceCard';

const Services = () => {
  const { t } = useTranslation();

  useEffect(() => {
    // Page animation
    const servicesSections = document.querySelectorAll('.services-section');
    if (servicesSections.length > 0) {
      gsap.fromTo(servicesSections, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' }
      );
    }
  }, []);

  const services = [
    {
      id: 'cardiology',
      icon: '❤️',
      title: t('services.cardiology.title'),
      description: t('services.cardiology.description'),
      color: 'from-red-500 to-pink-500',
      features: ['فحص القلب', 'قسطرة القلب', 'متابعة أمراض القلب'],
      duration: '30-60 دقيقة'
    },
    {
      id: 'neurology',
      icon: '🧠',
      title: t('services.neurology.title'),
      description: t('services.neurology.description'),
      color: 'from-purple-500 to-indigo-500',
      features: ['فحص الأعصاب', 'تخطيط الدماغ', 'علاج الصداع'],
      duration: '45-90 دقيقة'
    },
    {
      id: 'orthopedics',
      icon: '🦴',
      title: t('services.orthopedics.title'),
      description: t('services.orthopedics.description'),
      color: 'from-blue-500 to-cyan-500',
      features: ['علاج الكسور', 'جراحة العظام', 'العلاج الطبيعي'],
      duration: '30-120 دقيقة'
    },
    {
      id: 'pediatrics',
      icon: '👶',
      title: t('services.pediatrics.title'),
      description: t('services.pediatrics.description'),
      color: 'from-green-500 to-emerald-500',
      features: ['فحص الأطفال', 'التطعيمات', 'متابعة النمو'],
      duration: '20-45 دقيقة'
    },
    {
      id: 'dermatology',
      icon: '🧴',
      title: t('services.dermatology.title'),
      description: t('services.dermatology.description'),
      color: 'from-yellow-500 to-orange-500',
      features: ['فحص الجلد', 'علاج حب الشباب', 'إزالة الشامات'],
      duration: '15-30 دقيقة'
    },
    {
      id: 'internal',
      icon: '🩺',
      title: t('services.internal.title'),
      description: t('services.internal.description'),
      color: 'from-teal-500 to-blue-500',
      features: ['فحص عام', 'علاج الأمراض المزمنة', 'التحاليل الطبية'],
      duration: '30-60 دقيقة'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'احجز موعدك',
      description: 'احجز موعدك بسهولة عبر الموقع أو الهاتف',
      icon: <Clock size={32} className="text-primary-600" />
    },
    {
      step: '02',
      title: 'استقبال وفحص أولي',
      description: 'استقبال من فريق التمريض وإجراء الفحص الأولي',
      icon: <Users size={32} className="text-primary-600" />
    },
    {
      step: '03',
      title: 'استشارة الطبيب',
      description: 'استشارة مع الطبيب المختص وتشخيص الحالة',
      icon: <Shield size={32} className="text-primary-600" />
    },
    {
      step: '04',
      title: 'العلاج والمتابعة',
      description: 'تطبيق العلاج المناسب ومتابعة الحالة',
      icon: <Star size={32} className="text-primary-600" />
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="container mx-auto text-center">
          <h1 className="services-section text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('services.title')}
          </h1>
          <p className="services-section text-xl text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.id} className="services-section">
                <div className="card p-8 h-full">
                  <div className="text-center mb-6">
                    <div className={`w-20 h-20 bg-gradient-to-r ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                      <span className="text-3xl">{service.icon}</span>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>المدة الزمنية:</span>
                      <span className="font-medium">{service.duration}</span>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-3">الخدمات المقدمة:</h4>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-gray-100">
                    <button className="w-full flex items-center justify-center justify-center text-primary-600 font-medium hover:text-primary-700 transition-colors duration-300">
                      <span>احجز موعد</span>
                      <ArrowRight size={16} className="mr-2" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              كيف نعمل
            </h2>
            <p className="text-xl text-gray-600">
              خطوات بسيطة للحصول على أفضل رعاية طبية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="services-section text-center">
                <div className="relative">
                  <div className="w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center mx-auto mb-6">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {step.title}
                </h3>
                
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-600 to-blue-600">
        <div className="container mx-auto text-center">
          <div className="services-section max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              احجز موعدك الآن
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              احصل على أفضل رعاية طبية مع فريقنا المتخصص
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                احجز موعد
              </button>
              <button className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-all duration-300 transform hover:scale-105">
                تواصل معنا
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
