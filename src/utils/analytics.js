// أدوات التحليل والإحصائيات
import { reportError } from './errorBoundary.jsx';

// Google Analytics integration
export const initAnalytics = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    // Initialize Google Analytics
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_title: document.title,
      page_location: window.location.href
    });
  }
};

// Track page views
export const trackPageView = (url) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', 'GA_MEASUREMENT_ID', {
      page_path: url,
      page_title: document.title
    });
  }
};

// Track custom events
export const trackEvent = (action, category, label, value) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value
    });
  }
};

// Track booking events
export const trackBooking = (step, data = {}) => {
  trackEvent('booking', 'engagement', step, 1);
  
  // Track specific booking steps
  switch (step) {
    case 'form_started':
      trackEvent('form_start', 'booking', 'appointment_form', 1);
      break;
    case 'form_submitted':
      trackEvent('form_submit', 'booking', 'appointment_form', 1);
      break;
    case 'booking_success':
      trackEvent('conversion', 'booking', 'appointment_booked', 1);
      break;
    case 'booking_error':
      trackEvent('error', 'booking', 'appointment_failed', 1);
      break;
  }
};

// Track contact events
export const trackContact = (method, data = {}) => {
  trackEvent('contact', 'engagement', method, 1);
  
  switch (method) {
    case 'whatsapp':
      trackEvent('click', 'contact', 'whatsapp_button', 1);
      break;
    case 'phone':
      trackEvent('click', 'contact', 'phone_button', 1);
      break;
    case 'email':
      trackEvent('click', 'contact', 'email_button', 1);
      break;
  }
};

// Track service views
export const trackServiceView = (serviceName) => {
  trackEvent('view', 'service', serviceName, 1);
};

// Track language changes
export const trackLanguageChange = (language) => {
  trackEvent('language_change', 'engagement', language, 1);
};

// Track admin actions
export const trackAdminAction = (action, data = {}) => {
  trackEvent('admin_action', 'admin', action, 1);
  
  switch (action) {
    case 'login':
      trackEvent('login', 'admin', 'admin_login', 1);
      break;
    case 'logout':
      trackEvent('logout', 'admin', 'admin_logout', 1);
      break;
    case 'booking_delete':
      trackEvent('delete', 'admin', 'booking_deleted', 1);
      break;
  }
};

// Track performance metrics
export const trackPerformance = () => {
  if (typeof window !== 'undefined' && window.performance) {
    const perfData = window.performance.getEntriesByType('navigation')[0];
    
    if (perfData) {
      const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
      const domContentLoaded = perfData.domContentLoadedEventEnd - perfData.domContentLoadedEventStart;
      
      trackEvent('performance', 'timing', 'page_load', Math.round(loadTime));
      trackEvent('performance', 'timing', 'dom_content_loaded', Math.round(domContentLoaded));
    }
  }
};

// Track user engagement
export const trackEngagement = (action, data = {}) => {
  trackEvent('engagement', 'user', action, 1);
  
  switch (action) {
    case 'scroll':
      trackEvent('scroll', 'engagement', 'page_scroll', data.scrollPercent || 0);
      break;
    case 'time_on_page':
      trackEvent('time_on_page', 'engagement', 'page_time', data.time || 0);
      break;
    case 'click':
      trackEvent('click', 'engagement', data.element || 'unknown', 1);
      break;
  }
};

// Track errors
export const trackError = (error, context = {}) => {
  trackEvent('error', 'system', error.message || 'unknown_error', 1);
  reportError(error, context);
};

// Initialize all tracking
export const initTracking = () => {
  // Track page load
  trackPerformance();
  
  // Track scroll depth
  let maxScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
    if (scrollPercent > maxScroll) {
      maxScroll = scrollPercent;
      trackEngagement('scroll', { scrollPercent });
    }
  });
  
  // Track time on page
  const startTime = Date.now();
  window.addEventListener('beforeunload', () => {
    const timeOnPage = Math.round((Date.now() - startTime) / 1000);
    trackEngagement('time_on_page', { time: timeOnPage });
  });
};

export default {
  initAnalytics,
  trackPageView,
  trackEvent,
  trackBooking,
  trackContact,
  trackServiceView,
  trackLanguageChange,
  trackAdminAction,
  trackPerformance,
  trackEngagement,
  trackError,
  initTracking
};
