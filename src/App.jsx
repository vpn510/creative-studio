import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import About from './pages/About';
import ServicesCard from './components/ServiceCard';
import Contact from './pages/Contact';
import TestimonialSection from './components/Testimonial';
import Footer from './components/Footer';
import WeddingPhotography from './pages/Services/WeddingPhotography';
import VideoEditing from './pages/Services/VideoEditing';
import PhotoRetouching from './pages/Services/PhotoEditing';
import WebDesigning from './pages/Services/WebDesigning';
import ShortsCreation from './pages/Services/ShortsCreation';

const App = () => {
  return (
    <div className="bg-white dark:bg-black text-gray-900 dark:text-white scroll-smooth">
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <HeroSection />
            <About />
            <ServicesCard />
            <Contact />
            <TestimonialSection />
            <Footer />
          </>
        } />
        <Route path="/services/wedding-photography" element={<WeddingPhotography />} />
        <Route path="/services/video-editing" element={<VideoEditing />} />
        <Route path="/services/photo-retouching" element={<PhotoRetouching />} />
        <Route path="/services/web-designing" element={<WebDesigning />} />
        <Route path="/services/shorts-creation" element={<ShortsCreation />} />
      </Routes>
    </div>
  );
};

export default App;
