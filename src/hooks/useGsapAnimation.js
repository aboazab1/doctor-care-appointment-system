import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { safeGsapAnimation, waitForElement } from '../utils/gsapHelpers';

// Hook مخصص لـ GSAP animations
export const useGsapAnimation = (selector, animation, dependencies = []) => {
  const animationRef = useRef(null);

  useEffect(() => {
    if (!selector) return;

    const runAnimation = () => {
      waitForElement(selector, (elements) => {
        try {
          if (typeof animation === 'function') {
            animationRef.current = animation(elements);
          } else {
            animationRef.current = gsap[animation](elements);
          }
        } catch (error) {
          console.error('GSAP Animation Error:', error);
        }
      });
    };

    runAnimation();

    // Cleanup function
    return () => {
      if (animationRef.current && animationRef.current.kill) {
        animationRef.current.kill();
      }
    };
  }, dependencies);

  return animationRef.current;
};

// Hook للـ scroll-triggered animations
export const useScrollAnimation = (selector, animation, triggerOptions = {}) => {
  const animationRef = useRef(null);

  useEffect(() => {
    if (!selector) return;

    waitForElement(selector, (elements) => {
      try {
        gsap.registerPlugin(ScrollTrigger);
        
        animationRef.current = gsap.fromTo(elements, 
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
        console.error('ScrollTrigger Animation Error:', error);
      }
    });

    return () => {
      if (animationRef.current && animationRef.current.kill) {
        animationRef.current.kill();
      }
    };
  }, [selector, animation, triggerOptions]);

  return animationRef.current;
};

// Hook للـ hover animations
export const useHoverAnimation = (elementRef, hoverAnimation, leaveAnimation) => {
  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseEnter = () => {
      if (hoverAnimation) {
        safeGsapAnimation(element, hoverAnimation);
      }
    };

    const handleMouseLeave = () => {
      if (leaveAnimation) {
        safeGsapAnimation(element, leaveAnimation);
      }
    };

    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [elementRef, hoverAnimation, leaveAnimation]);
};

export default {
  useGsapAnimation,
  useScrollAnimation,
  useHoverAnimation
};
