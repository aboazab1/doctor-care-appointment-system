<?php
// ملف إعدادات Doctor Care
// انسخ هذا الملف إلى config.php وعدل القيم حسب إعداداتك

// إعدادات قاعدة البيانات
define('DB_HOST', 'localhost');
define('DB_USER', 'your_database_username');
define('DB_PASS', 'your_database_password');
define('DB_NAME', 'your_database_name');

// إعدادات الأمان
define('ADMIN_PASSWORD', 'admin123'); // غير كلمة مرور الإدارة
define('API_KEY', 'your_api_key_here'); // مفتاح API للحماية

// إعدادات الموقع
define('SITE_URL', 'https://yourdomain.com');
define('SITE_NAME_AR', 'مركز عناية الطبيب');
define('SITE_NAME_EN', 'Doctor Care Center');

// إعدادات التواصل
define('CLINIC_PHONE', '+966 XX XXX XXXX');
define('CLINIC_EMAIL', 'info@doctorcare.com');
define('WHATSAPP_LINK', 'https://wa.me/966XXXXXXXXX');
define('MESSENGER_LINK', 'https://m.me/yourpage');

// إعدادات البريد الإلكتروني (اختياري)
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'your_email@gmail.com');
define('SMTP_PASSWORD', 'your_app_password');
define('SMTP_FROM_EMAIL', 'noreply@yourdomain.com');
define('SMTP_FROM_NAME', 'Doctor Care');

// إعدادات الأداء
define('CACHE_ENABLED', true);
define('CACHE_DURATION', 3600); // ثانية
define('MAX_BOOKINGS_PER_DAY', 50);

// إعدادات الأمان الإضافية
define('ALLOWED_ORIGINS', [
    'https://yourdomain.com',
    'https://www.yourdomain.com',
    'http://localhost:3000'
]);

// إعدادات التطوير
define('DEBUG_MODE', false);
define('LOG_ERRORS', true);
define('ERROR_LOG_PATH', __DIR__ . '/logs/error.log');
?>


