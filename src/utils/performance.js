// أدوات تحسين الأداء
import { gsap } from 'gsap';

// دالة لتحسين GSAP animations
export const optimizeGsapAnimations = () => {
  // تعطيل animations على الأجهزة البطيئة
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.globalTimeline.timeScale(0);
    return;
  }

  // تحسين الأداء للشاشات الصغيرة
  if (window.innerWidth < 768) {
    gsap.globalTimeline.timeScale(1.2);
  }
};

// دالة لتحسين الصور
export const optimizeImages = () => {
  const images = document.querySelectorAll('img[data-src]');
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.classList.remove('lazy');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
};

// دالة لتحسين الخطوط
export const optimizeFonts = () => {
  // تحميل الخطوط بشكل غير متزامن
  const fontLinks = document.querySelectorAll('link[href*="fonts.googleapis.com"]');
  fontLinks.forEach(link => {
    link.rel = 'preload';
    link.as = 'style';
    link.onload = () => {
      link.rel = 'stylesheet';
    };
  });
};

// دالة لتحسين CSS
export const optimizeCSS = () => {
  // إزالة CSS غير المستخدم
  const unusedCSS = document.querySelectorAll('style[data-unused]');
  unusedCSS.forEach(style => style.remove());
};

// دالة لتحسين JavaScript
export const optimizeJS = () => {
  // تحميل JavaScript بشكل غير متزامن
  const scripts = document.querySelectorAll('script[data-async]');
  scripts.forEach(script => {
    const newScript = document.createElement('script');
    newScript.src = script.src;
    newScript.async = true;
    script.parentNode.replaceChild(newScript, script);
  });
};

// دالة لتحسين الأداء العام
export const optimizePerformance = () => {
  optimizeGsapAnimations();
  optimizeImages();
  optimizeFonts();
  optimizeCSS();
  optimizeJS();
};

// دالة لقياس الأداء
export const measurePerformance = () => {
  if ('performance' in window) {
    const perfData = performance.getEntriesByType('navigation')[0];
    console.log('Performance Metrics:', {
      loadTime: perfData.loadEventEnd - perfData.loadEventStart,
      domContentLoaded: perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart,
      firstPaint: performance.getEntriesByType('paint')[0]?.startTime,
      firstContentfulPaint: performance.getEntriesByType('paint')[1]?.startTime
    });
  }
};

// دالة لتحسين الذاكرة
export const optimizeMemory = () => {
  // تنظيف event listeners
  const cleanup = () => {
    const elements = document.querySelectorAll('[data-cleanup]');
    elements.forEach(element => {
      const events = element.dataset.cleanup.split(',');
      events.forEach(event => {
        element.removeEventListener(event, () => {});
      });
    });
  };

  // تنظيف كل 5 دقائق
  setInterval(cleanup, 300000);
};

export default {
  optimizeGsapAnimations,
  optimizeImages,
  optimizeFonts,
  optimizeCSS,
  optimizeJS,
  optimizePerformance,
  measurePerformance,
  optimizeMemory
};


