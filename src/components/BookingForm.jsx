import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Clock, User, Phone, MessageSquare, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';

const BookingForm = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    doctor: '',
    date: '',
    time: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errors, setErrors] = useState({});

  const doctors = [
    { value: '', label: t('booking.doctors.select') },
    { value: 'drAhmed', label: t('booking.doctors.drAhmed') },
    { value: 'drFatima', label: t('booking.doctors.drFatima') },
    { value: 'drOmar', label: t('booking.doctors.drOmar') },
    { value: 'drLayla', label: t('booking.doctors.drLayla') }
  ];

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
  ];

  useEffect(() => {
    // Form animation
    gsap.fromTo('.booking-form', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
  }, []);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'رقم الهاتف مطلوب';
    } else if (!/^[0-9+\-\s]+$/.test(formData.phone)) {
      newErrors.phone = 'رقم الهاتف غير صحيح';
    }

    if (!formData.doctor) {
      newErrors.doctor = 'يرجى اختيار الطبيب';
    }

    if (!formData.date) {
      newErrors.date = 'التاريخ مطلوب';
    } else {
      const selectedDate = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'لا يمكن حجز موعد في تاريخ سابق';
      }
    }

    if (!formData.time) {
      newErrors.time = 'الوقت مطلوب';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/backend.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();

      if (result.success) {
        setShowSuccess(true);
        setFormData({
          name: '',
          phone: '',
          doctor: '',
          date: '',
          time: '',
          message: ''
        });
        
        // Success animation
        const successModal = document.querySelector('.success-modal');
        if (successModal) {
          gsap.fromTo(successModal, 
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
          );
        }
        
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      } else {
        throw new Error(result.message || 'حدث خطأ أثناء الحجز');
      }
    } catch (error) {
      console.error('Booking error:', error);
      alert(t('booking.form.error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="booking-form bg-white rounded-2xl shadow-xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name Field */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 space-x-reverse text-gray-700 font-medium">
              <User size={20} />
              <span>{t('booking.form.name')}</span>
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`input-field ${errors.name ? 'border-red-500' : ''}`}
              placeholder="أدخل اسمك الكامل"
            />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
          </div>

          {/* Phone Field */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 space-x-reverse text-gray-700 font-medium">
              <Phone size={20} />
              <span>{t('booking.form.phone')}</span>
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`input-field ${errors.phone ? 'border-red-500' : ''}`}
              placeholder="+966 XX XXX XXXX"
            />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
          </div>

          {/* Doctor Selection */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 space-x-reverse text-gray-700 font-medium">
              <User size={20} />
              <span>{t('booking.form.doctor')}</span>
            </label>
            <select
              name="doctor"
              value={formData.doctor}
              onChange={handleChange}
              className={`input-field ${errors.doctor ? 'border-red-500' : ''}`}
            >
              {doctors.map(doctor => (
                <option key={doctor.value} value={doctor.value}>
                  {doctor.label}
                </option>
              ))}
            </select>
            {errors.doctor && <p className="text-red-500 text-sm">{errors.doctor}</p>}
          </div>

          {/* Date Field */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 space-x-reverse text-gray-700 font-medium">
              <Calendar size={20} />
              <span>{t('booking.form.date')}</span>
            </label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className={`input-field ${errors.date ? 'border-red-500' : ''}`}
            />
            {errors.date && <p className="text-red-500 text-sm">{errors.date}</p>}
          </div>

          {/* Time Field */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 space-x-reverse text-gray-700 font-medium">
              <Clock size={20} />
              <span>{t('booking.form.time')}</span>
            </label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              className={`input-field ${errors.time ? 'border-red-500' : ''}`}
            >
              <option value="">اختر الوقت</option>
              {timeSlots.map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
            {errors.time && <p className="text-red-500 text-sm">{errors.time}</p>}
          </div>

          {/* Message Field */}
          <div className="md:col-span-2 space-y-2">
            <label className="flex items-center space-x-2 space-x-reverse text-gray-700 font-medium">
              <MessageSquare size={20} />
              <span>{t('booking.form.message')}</span>
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="input-field resize-none"
              placeholder="أي معلومات إضافية تريد إضافتها..."
            />
          </div>
        </div>

        <div className="mt-8 text-center">
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full md:w-auto px-12 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center space-x-2 space-x-reverse">
                <div className="loading-spinner"></div>
                <span>جاري الحجز...</span>
              </div>
            ) : (
              t('booking.form.submit')
            )}
          </button>
        </div>
      </form>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="success-modal bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={32} className="text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-2">تم بنجاح!</h3>
            <p className="text-gray-600 mb-6">{t('booking.form.success')}</p>
            <button
              onClick={() => setShowSuccess(false)}
              className="btn-primary"
            >
              {t('common.close')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default BookingForm;
