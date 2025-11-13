import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const BackgroundAnimation = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Create floating medical elements
    const createFloatingElement = (type, delay = 0) => {
      const element = document.createElement('div');
      element.className = `floating-element ${type}`;
      
      // Set random position
      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;
      
      element.style.left = `${x}px`;
      element.style.top = `${y}px`;
      
      // Add content based on type
      switch (type) {
        case 'heart':
          element.innerHTML = '❤️';
          element.style.fontSize = '20px';
          break;
        case 'cross':
          element.innerHTML = '➕';
          element.style.fontSize = '16px';
          break;
        case 'pill':
          element.innerHTML = '💊';
          element.style.fontSize = '18px';
          break;
        case 'stethoscope':
          element.innerHTML = '🩺';
          element.style.fontSize = '22px';
          break;
        default:
          element.innerHTML = '⚕️';
          element.style.fontSize = '20px';
      }
      
      container.appendChild(element);
      
      // Animate the element
      gsap.set(element, {
        opacity: 0,
        scale: 0.5,
        rotation: Math.random() * 360
      });
      
      gsap.to(element, {
        opacity: 0.3,
        scale: 1,
        rotation: '+=360',
        duration: 8 + Math.random() * 4,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
        delay: delay
      });
      
      gsap.to(element, {
        x: Math.random() * 200 - 100,
        y: Math.random() * 200 - 100,
        duration: 10 + Math.random() * 5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
        delay: delay
      });
    };

    // Create multiple floating elements
    const elementTypes = ['heart', 'cross', 'pill', 'stethoscope', 'medical'];
    for (let i = 0; i < 15; i++) {
      const type = elementTypes[Math.floor(Math.random() * elementTypes.length)];
      createFloatingElement(type, i * 0.5);
    }

    // Create animated background pattern
    const createPattern = () => {
      const pattern = document.createElement('div');
      pattern.className = 'absolute inset-0 bg-medical-pattern';
      pattern.style.backgroundSize = '400px 400px';
      container.appendChild(pattern);
      
      gsap.to(pattern, {
        backgroundPosition: '400px 400px',
        duration: 20,
        repeat: -1,
        ease: 'linear'
      });
    };

    createPattern();

    // Cleanup function
    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ zIndex: -1 }}
    />
  );
};

export default BackgroundAnimation;


