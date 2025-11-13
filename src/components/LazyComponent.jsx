import React, { Suspense, lazy, useRef, useEffect } from 'react';
import { gsap } from 'gsap';

// Loading component
const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-12">
    <div className="loading-spinner"></div>
    <span className="mr-3 text-gray-600">جاري التحميل...</span>
  </div>
);

// Lazy loading wrapper
const LazyComponent = ({ component: Component, ...props }) => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Component {...props} />
    </Suspense>
  );
};

// Lazy load pages
export const LazyHome = lazy(() => import('../pages/Home'));
export const LazyAbout = lazy(() => import('../pages/About'));
export const LazyServices = lazy(() => import('../pages/Services'));
export const LazyContact = lazy(() => import('../pages/Contact'));
export const LazyAdmin = lazy(() => import('../pages/Admin'));

// Lazy load components
export const LazyBookingForm = lazy(() => import('./BookingForm'));
export const LazyServiceCard = lazy(() => import('./ServiceCard'));
export const LazyTestimonialCard = lazy(() => import('./TestimonialCard'));

// HOC for lazy loading with GSAP animation
export const withLazyAnimation = (WrappedComponent, animationOptions = {}) => {
  return function LazyAnimatedComponent(props) {
    const componentRef = useRef(null);

    useEffect(() => {
      if (componentRef.current) {
        gsap.fromTo(componentRef.current, 
          { opacity: 0, y: 30 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: 'power2.out',
            ...animationOptions
          }
        );
      }
    }, []);

    return (
      <div ref={componentRef}>
        <WrappedComponent {...props} />
      </div>
    );
  };
};

export default LazyComponent;
