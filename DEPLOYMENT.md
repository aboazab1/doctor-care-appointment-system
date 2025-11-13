# دليل النشر السريع - Doctor Care

## خطوات النشر على Hostinger

### 1. إعداد قاعدة البيانات

```sql
-- في phpMyAdmin، قم بتشغيل هذا الكود:
CREATE DATABASE doctor_care_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- ثم استورد ملف bookings.sql
```

### 2. تعديل إعدادات قاعدة البيانات

في ملف `public_html/api/backend.php`:

```php
$servername = "localhost";
$username = "u123456789_doctor"; // اسم المستخدم من Hostinger
$password = "your_password_here"; // كلمة المرور
$dbname = "u123456789_doctor";   // اسم قاعدة البيانات
```

### 3. رفع الملفات

1. **ارفع محتويات مجلد `public_html/` إلى المجلد الرئيسي**
2. **تأكد من رفع مجلد `api/` مع ملف `backend.php`**
3. **ارفع ملف `bookings.sql` وستورده في phpMyAdmin**

### 4. إعدادات الأمان

1. **عدل كلمة مرور الإدارة** في `backend.php`:
```php
if ($password === 'admin123') { // غير هذا
```

2. **عدل روابط التواصل** في `src/components/FloatingContact.jsx`:
```javascript
const contactLinks = {
  whatsapp: 'https://wa.me/966XXXXXXXXX', // رقمك الحقيقي
  messenger: 'https://m.me/yourpage',     // صفحتك
  phone: 'tel:+966XXXXXXXXX'               // رقم الهاتف
};
```

### 5. تفعيل SSL

1. في لوحة تحكم Hostinger
2. اذهب إلى "SSL"
3. فعّل "Let's Encrypt SSL"
4. تأكد من إعادة التوجيه من HTTP إلى HTTPS

### 6. اختبار الموقع

1. **اختبر الصفحة الرئيسية**: `https://yourdomain.com`
2. **اختبر نظام الحجز**: املأ النموذج وأرسله
3. **اختبر لوحة الإدارة**: `https://yourdomain.com/admin`
4. **اختبر API**: `https://yourdomain.com/api/backend.php`

## استكشاف الأخطاء

### مشكلة: لا يعمل API
- تأكد من رفع ملف `backend.php` في مجلد `api/`
- تحقق من إعدادات قاعدة البيانات
- راجع ملف السجل للأخطاء

### مشكلة: لا تعمل الصفحات
- تأكد من رفع جميع الملفات في المجلد الصحيح
- تحقق من ملف `.htaccess`
- تأكد من تفعيل mod_rewrite

### مشكلة: لا تعمل قاعدة البيانات
- تحقق من اسم قاعدة البيانات والمستخدم
- تأكد من استيراد ملف `bookings.sql`
- راجع صلاحيات المستخدم

## نصائح مهمة

1. **احتفظ بنسخة احتياطية** من قاعدة البيانات
2. **اختبر الموقع** قبل الإعلان عنه
3. **عدل كلمات المرور الافتراضية**
4. **راجع إعدادات الأمان** في `.htaccess`
5. **اختبر على أجهزة مختلفة** (موبايل، تابلت، ديسكتوب)

## الدعم الفني

إذا واجهت مشاكل:

1. راجع ملف `README.md` للتفاصيل الكاملة
2. تحقق من ملفات السجل للأخطاء
3. تأكد من إعدادات Hostinger
4. اختبر API باستخدام Postman

---

**تذكير**: لا تنس تغيير جميع القيم الافتراضية قبل النشر!


