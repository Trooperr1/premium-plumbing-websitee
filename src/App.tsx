/**
 * Main Application Component
 * Sets up routing and global providers for the premium plumbing website
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

// Layout Components
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import CustomCursor from './components/layout/CustomCursor';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Projects from './pages/Projects';
import About from './pages/About';
import Booking from './pages/Booking';
import Contact from './pages/Contact';

// Hooks for animations
import { useScrollAnimations } from './hooks/useScrollAnimations';

function App() {
  // Initialize scroll animations
  useScrollAnimations();

  // Smooth scroll behavior
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <Router>
      <div className="app relative">
        {/* Custom cursor for premium feel */}
        <CustomCursor />

        {/* Navigation */}
        <Navigation />

        {/* Main content with page transitions */}
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
