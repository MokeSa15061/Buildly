import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { BackgroundEffects } from './components/BackgroundEffects';
import ProjectWizard from './components/ProjectWizard';
import Chatbot from './components/Chatbot';
import Questionnaire from './components/Questionnaire';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import Projects from './pages/Projects';
import About from './pages/About';
import Contact from './pages/Contact';

// Scroll to top component
const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);

  const handleOpenWizard = () => setIsWizardOpen(true);
  const handleCloseWizard = () => setIsWizardOpen(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-white overflow-x-hidden selection:bg-black/10 selection:text-black">
        {/* Global Background Ambience */}
        <BackgroundEffects />
        
        <Navbar onGetEstimate={handleOpenWizard} />
        
        <main className="min-h-screen">
          <Routes>
            <Route path="/" element={<Home onStartProject={handleOpenWizard} />} />
            <Route path="/services" element={<Services onStartProject={handleOpenWizard} />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        <Questionnaire />
        <Footer />
        
        {/* Components */}
        <ProjectWizard isOpen={isWizardOpen} onClose={handleCloseWizard} />
        <Chatbot />
      </div>
    </Router>
  );
}