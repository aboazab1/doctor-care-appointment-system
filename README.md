# Doctor Care | عناية الطبيب

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4.5.14-646CFF?logo=vite&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-8.0+-777BB4?logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479A1?logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.2.7-38B2AC?logo=tailwind-css&logoColor=white)
![License](https://img.shields.io/badge/License-All%20Rights%20Reserved-red)

مشروع ويب متكامل لمركز طبي يقدم خدمات حجز المواعيد مع واجهة إدارة متقدمة.

**🌐 الموقع المباشر:** [doctorcaresa.com](https://doctorcaresa.com) | **💻 GitHub:** [aboazab1/doctor-care-appointment-system](https://github.com/aboazab1/doctor-care-appointment-system)

## 🌐 الموقع الفعلي

**تجربة الموقع مباشرة:** [https://doctorcaresa.com](https://doctorcaresa.com)

## 👨‍💻 المطور

**عبدالرحمن عادل العزب يوسف الجزيري**  
مهندس برمجيات | Software Engineer

- 📧 **البريد الإلكتروني:** [اتصل بي](mailto:contact@doctorcaresa.com)
- 📱 **الهاتف:** 0573532943
- 🌐 **الموقع:** [doctorcaresa.com](https://doctorcaresa.com)
- 💻 **GitHub:** [aboazab1](https://github.com/aboazab1)

---

## 📄 حقوق النشر والترخيص

**© 2024 عبدالرحمن عادل العزب يوسف الجزيري. جميع الحقوق محفوظة.**

هذا المشروع من تطوير وإبداع **عبدالرحمن عادل العزب يوسف الجزيري** - مهندس برمجيات.

### الترخيص

هذا المشروع محمي بحقوق النشر. جميع الحقوق محفوظة للمطور **عبدالرحمن عادل العزب يوسف الجزيري**.

**الاستخدام:**
- ✅ يُسمح بالاستخدام الشخصي والتعليمي
- ✅ يُسمح بالاستنساخ والاستخدام التجاري بعد الحصول على إذن من المطور
- ❌ يُمنع إعادة توزيع الكود بدون ذكر المصدر والمطور
- ❌ يُمنع استخدام الكود في مشاريع تجارية بدون إذن

**للاستخدام التجاري أو الترخيص، يرجى التواصل:**
- 📧 البريد الإلكتروني
- 📱 الهاتف: 0573532943

---

## المميزات

- 🏥 **واجهة مستخدم حديثة** مع React + Vite + GSAP
- 🌐 **دعم اللغتين** العربية والإنجليزية
- 📱 **تصميم متجاوب** يعمل على جميع الأجهزة
- 🎨 **خلفية تفاعلية** مع عناصر طبية متحركة
- 📋 **نظام حجز متقدم** مع التحقق من البيانات
- 🔧 **لوحة إدارة** لإدارة الحجوزات
- 📞 **أيقونة تواصل عائمة** مع روابط قابلة للتخصيص
- 🔒 **أمان متقدم** مع حماية من SQL Injection
- ⚡ **تحسين الأداء** مع ضغط الملفات و Cache
- 🔍 **SEO محسن** مع meta tags و sitemap

## التقنيات المستخدمة

### Frontend
- React 18
- Vite
- Tailwind CSS
- GSAP (للحركات)
- React Router
- React i18next (للترجمة)

### Backend
- PHP 8+
- MySQL
- RESTful API

### الأدوات
- Git
- npm/yarn
- Hostinger (للنشر)

## التثبيت والتشغيل

### 1. إعداد البيئة المحلية

```bash
# استنساخ المشروع
git clone https://github.com/aboazab1/doctor-care-appointment-system.git
cd doctor-care-appointment-system

# تثبيت التبعيات
npm install

# تشغيل في وضع التطوير
npm run dev
```

### 2. إعداد قاعدة البيانات

1. قم بإنشاء قاعدة بيانات جديدة في Hostinger
2. استورد ملف `bookings.sql` في phpMyAdmin
3. عدل إعدادات الاتصال في `public_html/api/backend.php`

### 3. إعداد الملفات

```bash
# انسخ ملف الإعدادات
cp config.example.php config.php

# عدل الإعدادات في config.php
# - بيانات قاعدة البيانات
# - كلمة مرور الإدارة
# - روابط التواصل
```

### 4. بناء المشروع

```bash
# بناء المشروع للإنتاج
npm run build

# الملفات ستكون في مجلد public_html/
```

## النشر على Hostinger

### 1. إعداد قاعدة البيانات

1. ادخل إلى لوحة تحكم Hostinger
2. اذهب إلى "MySQL Databases"
3. أنشئ قاعدة بيانات جديدة
4. أنشئ مستخدم جديد واربطه بقاعدة البيانات
5. استورد ملف `bookings.sql`

### 2. رفع الملفات

1. ارفع محتويات مجلد `public_html/` إلى المجلد الرئيسي
2. تأكد من رفع مجلد `api/` مع ملف `backend.php`
3. عدل إعدادات قاعدة البيانات في `api/backend.php`

### 3. إعداد SSL

1. في لوحة تحكم Hostinger، اذهب إلى "SSL"
2. فعّل "Let's Encrypt SSL"
3. تأكد من إعادة التوجيه من HTTP إلى HTTPS

### 4. إعدادات إضافية

1. تأكد من تفعيل mod_rewrite في Apache
2. راجع ملف `.htaccess` للتأكد من الإعدادات
3. اختبر الروابط والتأكد من عمل API

## هيكل المشروع

```
doctor-care/
├── public_html/           # ملفات الإنتاج
│   ├── api/
│   │   └── backend.php    # API الخلفي
│   ├── assets/           # الصور والملفات الثابتة
│   ├── index.html        # الصفحة الرئيسية
│   ├── .htaccess         # إعدادات Apache
│   ├── robots.txt        # ملف robots
│   ├── sitemap.xml       # خريطة الموقع
│   └── manifest.json     # PWA manifest
├── src/                  # ملفات المصدر
│   ├── components/       # مكونات React
│   ├── pages/           # الصفحات
│   ├── i18n/            # ملفات الترجمة
│   └── App.jsx          # التطبيق الرئيسي
├── bookings.sql         # ملف قاعدة البيانات
├── config.example.php   # ملف الإعدادات
└── README.md           # هذا الملف
```

## التخصيص

### تغيير الألوان

عدل ملف `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // ألوانك المخصصة
      }
    }
  }
}
```

### تغيير النصوص

عدل ملفات الترجمة في `src/i18n/locales/`:
- `ar.json` للنصوص العربية
- `en.json` للنصوص الإنجليزية

### تغيير روابط التواصل

عدل ملف `config.php`:

```php
define('WHATSAPP_LINK', 'https://wa.me/966XXXXXXXXX');
define('MESSENGER_LINK', 'https://m.me/yourpage');
```

### إضافة خدمات جديدة

1. أضف الخدمة في ملفات الترجمة
2. أضف البطاقة في `src/pages/Services.jsx`
3. أضف الطبيب في `src/components/BookingForm.jsx`

## الأمان

- ✅ حماية من SQL Injection
- ✅ تحقق من البيانات المدخلة
- ✅ حماية مجلد API
- ✅ إعدادات CORS آمنة
- ✅ تشفير كلمات المرور
- ✅ حماية من XSS

## الأداء

- ✅ ضغط الملفات
- ✅ Cache للملفات الثابتة
- ✅ تحسين الصور
- ✅ تقسيم الكود (Code Splitting)
- ✅ Lazy Loading

## SEO

- ✅ Meta tags محسنة
- ✅ Open Graph tags
- ✅ Twitter Cards
- ✅ JSON-LD structured data
- ✅ Sitemap.xml
- ✅ Robots.txt
- ✅ Hreflang للغات متعددة

## الدعم

للحصول على الدعم:

1. راجع هذا الملف أولاً
2. تحقق من ملفات السجل للأخطاء
3. تأكد من إعدادات قاعدة البيانات
4. اختبر API باستخدام Postman أو أدوات مشابهة

## المساهمة

نرحب بالمساهمات! يرجى:

1. Fork المشروع
2. إنشاء branch جديد
3. إجراء التغييرات
4. إرسال Pull Request

**ملاحظة:** جميع المساهمات يجب أن تحترم حقوق النشر للمطور الأصلي.

---

## 📞 التواصل والدعم

**المطور:** عبدالرحمن عادل العزب يوسف الجزيري  
**المهنة:** مهندس برمجيات | Software Engineer

- 📱 **الهاتف:** 0573532943
- 🌐 **الموقع:** [doctorcaresa.com](https://doctorcaresa.com)
- 💻 **GitHub:** [aboazab1](https://github.com/aboazab1)
- 📧 **البريد الإلكتروني:** [اتصل بي](mailto:contact@doctorcaresa.com)

---

## ⚠️ ملاحظة مهمة

**تأكد من تغيير جميع القيم الافتراضية (كلمات المرور، الروابط، إلخ) قبل النشر على الإنتاج.**

---

## 📜 الترخيص وحقوق النشر

**© 2024 عبدالرحمن عادل العزب يوسف الجزيري. جميع الحقوق محفوظة.**

هذا المشروع محمي بحقوق النشر. جميع الحقوق محفوظة للمطور **عبدالرحمن عادل العزب يوسف الجزيري**.

للاستخدام التجاري أو الترخيص، يرجى التواصل مع المطور.

---

**صُنع بـ ❤️ بواسطة عبدالرحمن عادل العزب يوسف الجزيري**


