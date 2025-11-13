import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Lock, Eye, EyeOff, Trash2, Calendar, User, Phone, MessageSquare, Filter, Search } from 'lucide-react';
import { gsap } from 'gsap';

const Admin = () => {
  const { t } = useTranslation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    date: '',
    doctor: ''
  });

  useEffect(() => {
    // Check if already authenticated
    const authStatus = localStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
      fetchBookings();
    }
  }, []);

  useEffect(() => {
    // Page animation
    const adminSections = document.querySelectorAll('.admin-section');
    if (adminSections.length > 0) {
      gsap.fromTo(adminSections, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.2, ease: 'power2.out' }
      );
    }
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulate authentication - replace with actual API call
      if (password === 'admin123') { // This should be configurable
        setIsAuthenticated(true);
        localStorage.setItem('admin_authenticated', 'true');
        await fetchBookings();
      } else {
        setError('كلمة المرور غير صحيحة');
      }
    } catch (err) {
      setError('حدث خطأ أثناء تسجيل الدخول');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    setBookings([]);
    setPassword('');
  };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/backend.php');
      const result = await response.json();
      
      if (result.success) {
        setBookings(result.data || []);
      } else {
        setError('فشل في جلب البيانات');
      }
    } catch (err) {
      setError('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  const deleteBooking = async (id) => {
    if (!confirm('هل أنت متأكد من حذف هذا الحجز؟')) {
      return;
    }

    try {
      const response = await fetch(`/api/backend.php?id=${id}`, {
        method: 'DELETE'
      });
      const result = await response.json();
      
      if (result.success) {
        setBookings(bookings.filter(booking => booking.id !== id));
      } else {
        alert('فشل في حذف الحجز');
      }
    } catch (err) {
      alert('حدث خطأ أثناء حذف الحجز');
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (filters.date && booking.date !== filters.date) return false;
    if (filters.doctor && booking.doctor !== filters.doctor) return false;
    return true;
  });

  if (!isAuthenticated) {
    return (
      <div className="pt-20 min-h-screen bg-gradient-to-br from-primary-50 to-blue-50 flex items-center justify-center px-4">
        <div className="admin-section max-w-md w-full">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock size={32} className="text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">
                {t('admin.login')}
              </h1>
              <p className="text-gray-600">
                أدخل كلمة المرور للوصول إلى لوحة الإدارة
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  {t('admin.password')}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="input-field pr-12"
                    placeholder="أدخل كلمة المرور"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2 space-x-reverse">
                    <div className="loading-spinner"></div>
                    <span>جاري التحقق...</span>
                  </div>
                ) : (
                  t('admin.loginBtn')
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="admin-section bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {t('admin.title')}
              </h1>
              <p className="text-gray-600">
                إدارة الحجوزات والمواعيد
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-300"
            >
              تسجيل الخروج
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="admin-section bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
            <Filter size={24} className="mr-2" />
            {t('admin.filter')}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t('admin.date')}
              </label>
              <input
                type="date"
                value={filters.date}
                onChange={(e) => setFilters({...filters, date: e.target.value})}
                className="input-field"
              />
            </div>
            
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                {t('admin.doctor')}
              </label>
              <select
                value={filters.doctor}
                onChange={(e) => setFilters({...filters, doctor: e.target.value})}
                className="input-field"
              >
                <option value="">جميع الأطباء</option>
                <option value="drAhmed">د. أحمد محمد</option>
                <option value="drFatima">د. فاطمة علي</option>
                <option value="drOmar">د. عمر حسن</option>
                <option value="drLayla">د. ليلى أحمد</option>
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                onClick={fetchBookings}
                className="btn-primary w-full"
              >
                تحديث البيانات
              </button>
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="admin-section bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              {t('admin.bookings')} ({filteredBookings.length})
            </h2>
            <button
              onClick={fetchBookings}
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              تحديث
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="loading-spinner mx-auto mb-4"></div>
              <p className="text-gray-600">جاري تحميل البيانات...</p>
            </div>
          ) : filteredBookings.length === 0 ? (
            <div className="text-center py-12">
              <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">{t('admin.noBookings')}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBookings.map((booking) => (
                <div key={booking.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <User size={20} className="text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-800">{booking.name}</p>
                        <p className="text-sm text-gray-500">الاسم</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <Phone size={20} className="text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-800">{booking.phone}</p>
                        <p className="text-sm text-gray-500">الهاتف</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3 space-x-reverse">
                      <Calendar size={20} className="text-gray-500" />
                      <div>
                        <p className="font-medium text-gray-800">{booking.date}</p>
                        <p className="text-sm text-gray-500">التاريخ</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-800">{booking.time}</p>
                        <p className="text-sm text-gray-500">الوقت</p>
                      </div>
                      <button
                        onClick={() => deleteBooking(booking.id)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors duration-300"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                  
                  {booking.message && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-start space-x-3 space-x-reverse">
                        <MessageSquare size={20} className="text-gray-500 mt-1" />
                        <div>
                          <p className="text-sm text-gray-500 mb-1">رسالة إضافية:</p>
                          <p className="text-gray-800">{booking.message}</p>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500">
                      تم الحجز في: {new Date(booking.created_at).toLocaleString('ar-SA')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
