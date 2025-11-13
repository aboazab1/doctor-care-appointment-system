// مساعدات GSAP لتحسين الأداء وتجنب الأخطاء
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// دالة آمنة لتشغيل GSAP animations
export const safeGsapAnimation = (selector, animation, options = {}) => {
  const elements = typeof selector === 'string' ? document.querySelectorAll(selector) : selector;
  
  if (!elements || elements.length === 0) {
    console.warn(`GSAP: No elements found for selector: ${selector}`);
    return;
  }

  try {
    if (typeof animation === 'function') {
      animation(elements);
    } else {
      gsap[animation](elements, options);
    }
  } catch (error) {
    console.error('GSAP Animation Error:', error);
  }
};

// دالة لإنشاء timeline آمن
export const createSafeTimeline = (options = {}) => {
  try {
    return gsap.timeline(options);
  } catch (error) {
    console.error('GSAP Timeline Error:', error);
    return null;
  }
};

// دالة لتنظيف GSAP animations
export const cleanupGsapAnimations = (elements) => {
  if (!elements) return;
  
  const elementArray = Array.isArray(elements) ? elements : [elements];
  
  elementArray.forEach(element => {
    if (element && element.kill) {
      element.kill();
    }
  });
};

// دالة للتحقق من وجود العنصر قبل تشغيل animation
export const waitForElement = (selector, callback, timeout = 5000) => {
  const startTime = Date.now();
  
  const checkElement = () => {
    const element = document.querySelector(selector);
    
    if (element) {
      callback(element);
    } else if (Date.now() - startTime < timeout) {
      requestAnimationFrame(checkElement);
    } else {
      console.warn(`Element not found: ${selector}`);
    }
  };
  
  checkElement();
};

// دالة لإنشاء stagger animation آمن
export const safeStaggerAnimation = (selector, animation, staggerOptions = {}) => {
  waitForElement(selector, (elements) => {
    const elementList = elements.length ? elements : [elements];
    safeGsapAnimation(elementList, animation, staggerOptions);
  });
};

// دالة لإنشاء scroll-triggered animation
export const createScrollTrigger = (selector, animation, triggerOptions = {}) => {
  waitForElement(selector, (elements) => {
    try {
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(elements, 
        { opacity: 0, y: 50 },
        {
          ...animation,
          scrollTrigger: {
            trigger: elements,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
            ...triggerOptions
          }
        }
      );
    } catch (error) {
      console.error('ScrollTrigger Error:', error);
    }
  });
};

export default {
  safeGsapAnimation,
  createSafeTimeline,
  cleanupGsapAnimations,
  waitForElement,
  safeStaggerAnimation,
  createScrollTrigger
};
