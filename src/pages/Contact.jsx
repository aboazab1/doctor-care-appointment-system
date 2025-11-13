import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';
import { gsap } from 'gsap';

const Contact = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // Page animation
    const contactSections = document.querySelectorAll('.contact-section');
    if (contactSections.length > 0) {
      gsap.fromTo(contactSections, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' }
      );
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً');
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
    }, 2000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} className="text-primary-600" />,
      title: t('contact.address'),
      details: ['الرياض، المملكة العربية السعودية', 'شارع الملك فهد، حي العليا'],
      action: 'عرض على الخريطة'
    },
    {
      icon: <Phone size={24} className="text-primary-600" />,
      title: t('contact.phone'),
      details: ['+966 XX XXX XXXX', '+966 XX XXX XXXX'],
      action: 'اتصال مباشر'
    },
    {
      icon: <Mail size={24} className="text-primary-600" />,
      title: t('contact.email'),
      details: ['info@doctorcare.com', 'support@doctorcare.com'],
      action: 'إرسال بريد'
    },
    {
      icon: <Clock size={24} className="text-primary-600" />,
      title: t('contact.hours'),
      details: ['الأحد - الخميس: 8:00 - 20:00', 'الجمعة: 8:00 - 14:00'],
      action: 'مواعيد العمل'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-50 to-blue-50">
        <div className="container mx-auto text-center">
          <h1 className="contact-section text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t('contact.title')}
          </h1>
          <p className="contact-section text-xl text-gray-600 max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="contact-section">
              <h2 className="text-3xl font-bold text-gray-800 mb-8">
                معلومات التواصل
              </h2>
              
              <div className="space-y-8">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4 space-x-reverse">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 mb-2">
                        {info.title}
                      </h3>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-600 mb-1">
                          {detail}
                        </p>
                      ))}
                      <button className="text-primary-600 hover:text-primary-700 font-medium text-sm mt-2 transition-colors duration-300">
                        {info.action}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Media Links */}
              <div className="mt-12">
                <h3 className="text-xl font-bold text-gray-800 mb-6">
                  تواصل معنا عبر
                </h3>
                <div className="flex space-x-4 space-x-reverse">
                  <a
                    href="https://wa.me/966XXXXXXXXX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-green-500 hover:bg-green-600 rounded-lg flex items-center justify-center text-white transition-colors duration-300"
                  >
                    <MessageCircle size={20} />
                  </a>
                  <a
                    href="https://m.me/yourpage"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-blue-500 hover:bg-blue-600 rounded-lg flex items-center justify-center text-white transition-colors duration-300"
                  >
                    <MessageCircle size={20} />
                  </a>
                  <a
                    href="tel:+966XXXXXXXXX"
                    className="w-12 h-12 bg-primary-500 hover:bg-primary-600 rounded-lg flex items-center justify-center text-white transition-colors duration-300"
                  >
                    <Phone size={20} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-section">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  أرسل لنا رسالة
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        الاسم الكامل
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        البريد الإلكتروني
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="example@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        رقم الهاتف
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="+966 XX XXX XXXX"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">
                        الموضوع
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="input-field"
                        placeholder="موضوع الرسالة"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-700 font-medium mb-2">
                      الرسالة
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="input-field resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center space-x-2 space-x-reverse">
                        <div className="loading-spinner"></div>
                        <span>جاري الإرسال...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-2 space-x-reverse">
                        <Send size={20} />
                        <span>إرسال الرسالة</span>
                      </div>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="container mx-auto">
          <div className="contact-section text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              موقعنا على الخريطة
            </h2>
            <p className="text-xl text-gray-600">
              يمكنك العثور علينا بسهولة في موقعنا المتميز
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  خريطة الموقع ستظهر هنا
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  يمكن إضافة خريطة Google Maps هنا
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
