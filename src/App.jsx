import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import BackgroundAnimation from './components/BackgroundAnimation';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Admin from './pages/Admin';
import { gsap } from 'gsap';
import { optimizePerformance, measurePerformance } from './utils/performance';
import ErrorBoundary from './utils/errorBoundary.jsx';
import { initTracking, trackPageView } from './utils/analytics';

function App() {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Set document direction based on language
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  useEffect(() => {
    // تحسين الأداء
    optimizePerformance();
    
    // قياس الأداء
    measurePerformance();
    
    // Initialize tracking
    initTracking();
    
    // Track page view
    trackPageView(window.location.pathname);
    
    // Initialize GSAP animations
    const fadeElements = document.querySelectorAll('.fade-in');
    if (fadeElements.length > 0) {
      gsap.set(fadeElements, { opacity: 0, y: 30 });
      gsap.to(fadeElements, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out'
      });
    }
  }, []);

  return (
    <ErrorBoundary>
      <Router
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white relative overflow-hidden">
          <BackgroundAnimation />
          <Header />
          <main className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<Admin />} />
            </Routes>
          </main>
          <Footer />
          <FloatingContact />
        </div>
      </Router>
    </ErrorBoundary>
  );
}

export default App;
