-- ملف إنشاء قاعدة البيانات للحجوزات
-- يجب تشغيل هذا الملف في phpMyAdmin أو أي أداة إدارة قاعدة البيانات

-- إنشاء قاعدة البيانات (اختياري - يمكن استخدام قاعدة بيانات موجودة)
-- CREATE DATABASE doctor_care_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE doctor_care_db;

-- إنشاء جدول الحجوزات
CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL COMMENT 'اسم المريض',
    phone VARCHAR(20) NOT NULL COMMENT 'رقم الهاتف',
    doctor VARCHAR(100) NOT NULL COMMENT 'اسم الطبيب',
    date DATE NOT NULL COMMENT 'تاريخ الموعد',
    time TIME NOT NULL COMMENT 'وقت الموعد',
    message TEXT COMMENT 'رسالة إضافية من المريض',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'تاريخ إنشاء السجل',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'تاريخ آخر تحديث'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول حجوزات المواعيد';

-- إنشاء فهارس لتحسين الأداء
CREATE INDEX idx_doctor_date ON bookings(doctor, date);
CREATE INDEX idx_date ON bookings(date);
CREATE INDEX idx_created_at ON bookings(created_at);

-- إدراج بيانات تجريبية (اختياري)
INSERT INTO bookings (name, phone, doctor, date, time, message) VALUES
('أحمد محمد', '+966501234567', 'drAhmed', '2024-01-15', '09:00:00', 'موعد للمراجعة الدورية'),
('فاطمة أحمد', '+966507654321', 'drFatima', '2024-01-15', '10:30:00', 'شكوى من صداع مستمر'),
('محمد علي', '+966509876543', 'drOmar', '2024-01-16', '14:00:00', 'ألم في الركبة'),
('سارة حسن', '+966501111111', 'drLayla', '2024-01-16', '11:00:00', 'فحص طفل عمره 3 سنوات');

-- إنشاء جدول للأطباء (اختياري - لتحسين إدارة الأطباء)
CREATE TABLE IF NOT EXISTS doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE COMMENT 'رمز الطبيب',
    name_ar VARCHAR(100) NOT NULL COMMENT 'اسم الطبيب بالعربية',
    name_en VARCHAR(100) NOT NULL COMMENT 'اسم الطبيب بالإنجليزية',
    specialty_ar VARCHAR(100) NOT NULL COMMENT 'التخصص بالعربية',
    specialty_en VARCHAR(100) NOT NULL COMMENT 'التخصص بالإنجليزية',
    is_active BOOLEAN DEFAULT TRUE COMMENT 'حالة الطبيب',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول الأطباء';

-- إدراج بيانات الأطباء
INSERT INTO doctors (code, name_ar, name_en, specialty_ar, specialty_en) VALUES
('drAhmed', 'د. أحمد محمد', 'Dr. Ahmed Mohammed', 'أخصائي القلب', 'Cardiologist'),
('drFatima', 'د. فاطمة علي', 'Dr. Fatima Ali', 'أخصائية الأعصاب', 'Neurologist'),
('drOmar', 'د. عمر حسن', 'Dr. Omar Hassan', 'أخصائي العظام', 'Orthopedist'),
('drLayla', 'د. ليلى أحمد', 'Dr. Layla Ahmed', 'أخصائية الأطفال', 'Pediatrician');

-- إنشاء جدول لإعدادات النظام (اختياري)
CREATE TABLE IF NOT EXISTS settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(50) NOT NULL UNIQUE,
    setting_value TEXT,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='جدول إعدادات النظام';

-- إدراج إعدادات افتراضية
INSERT INTO settings (setting_key, setting_value, description) VALUES
('admin_password', 'admin123', 'كلمة مرور الإدارة'),
('clinic_name_ar', 'مركز عناية الطبيب', 'اسم العيادة بالعربية'),
('clinic_name_en', 'Doctor Care Center', 'اسم العيادة بالإنجليزية'),
('clinic_phone', '+966 XX XXX XXXX', 'رقم هاتف العيادة'),
('clinic_email', 'info@doctorcare.com', 'بريد العيادة الإلكتروني'),
('working_hours', 'الأحد - الخميس: 8:00 - 20:00', 'ساعات العمل'),
('whatsapp_link', 'https://wa.me/966XXXXXXXXX', 'رابط الواتساب'),
('messenger_link', 'https://m.me/yourpage', 'رابط الماسنجر');

-- إنشاء مستخدم للقاعدة البيانات (اختياري - للأمان)
-- CREATE USER 'doctor_care_user'@'localhost' IDENTIFIED BY 'secure_password_here';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON doctor_care_db.* TO 'doctor_care_user'@'localhost';
-- FLUSH PRIVILEGES;

-- عرض معلومات الجداول
SHOW TABLES;
DESCRIBE bookings;
DESCRIBE doctors;
DESCRIBE settings;


