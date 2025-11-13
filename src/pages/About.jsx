import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Target, Eye, Users, Award, Clock, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';

const About = () => {
  const { t } = useTranslation();

  useEffect(() => {
    // Page animation
    const aboutSections = document.querySelectorAll('.about-section');
    if (aboutSections.length > 0) {
      gsap.fromTo(aboutSections, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' }
      );
    }
  }, []);

  const features = [
    {
      icon: <Heart size={32} className="text-red-500" />,
      title: 'رعاية متميزة',
      description: 'نقدم رعاية طبية متميزة بمعايير عالمية'
    },
    {
      icon: <Target size={32} className="text-blue-500" />,
      title: 'دقة التشخيص',
      description: 'تشخيص دقيق باستخدام أحدث التقنيات الطبية'
    },
    {
      icon: <Users size={32} className="text-green-500" />,
      title: 'فريق متخصص',
      description: 'فريق من الأطباء المختصين ذوي الخبرة العالية'
    },
    {
      icon: <Award size={32} className="text-yellow-500" />,
      title: 'جودة عالية',
      description: 'التزام بأعلى معايير الجودة والسلامة'
    }
  ];

  const stats = [
    { number: '15+', label: 'سنة خبرة' },
    { number: '1000+', label: 'مريض راضٍ' },
    { number: '50+', label: 'طبيب مختص' },
    { number: '24/7', label: 'خدمة الطوارئ' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="container mx-auto text-center">
          <h1 className="about-section text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('about.title')}
          </h1>
          <p className="about-section text-xl text-gray-600 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="about-section bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                {t('about.title')}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {t('about.description')}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target size={32} className="text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {t('about.mission')}
                  </h3>
                  <p className="text-gray-600">
                    {t('about.missionText')}
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye size={32} className="text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {t('about.vision')}
                  </h3>
                  <p className="text-gray-600">
                    {t('about.visionText')}
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart size={32} className="text-primary-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {t('about.values')}
                  </h3>
                  <p className="text-gray-600">
                    {t('about.valuesText')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              لماذا تختارنا؟
            </h2>
            <p className="text-xl text-gray-600">
              نتميز بتقديم خدمات طبية متميزة ومتخصصة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="about-section text-center">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="about-section text-center">
                <div className="w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white">{stat.number}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800">
                  {stat.label}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="container mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                مميزاتنا
              </h2>
              <p className="text-xl text-gray-600">
                نقدم خدمات طبية متميزة بمعايير عالمية
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="about-section bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <CheckCircle size={24} className="text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-800">
                    فريق طبي متخصص
                  </h3>
                </div>
                <p className="text-gray-600">
                  فريق من الأطباء المختصين ذوي الخبرة العالية في مختلف التخصصات الطبية
                </p>
              </div>

              <div className="about-section bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <CheckCircle size={24} className="text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-800">
                    تقنيات حديثة
                  </h3>
                </div>
                <p className="text-gray-600">
                  استخدام أحدث التقنيات والمعدات الطبية لتقديم أفضل الخدمات
                </p>
              </div>

              <div className="about-section bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <CheckCircle size={24} className="text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-800">
                    رعاية شاملة
                  </h3>
                </div>
                <p className="text-gray-600">
                  نقدم رعاية طبية شاملة من التشخيص إلى العلاج والمتابعة
                </p>
              </div>

              <div className="about-section bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center mb-4">
                  <CheckCircle size={24} className="text-green-500 mr-3" />
                  <h3 className="text-xl font-bold text-gray-800">
                    خدمة عملاء متميزة
                  </h3>
                </div>
                <p className="text-gray-600">
                  فريق خدمة عملاء متخصص لضمان رضاكم وتلبية احتياجاتكم
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
