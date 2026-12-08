import { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import AppShowcase from './components/AppShowcase.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import Features from './components/Features.jsx';
import Gallery from './components/Gallery.jsx';
import Testimonials from './components/Testimonials.jsx';
import Pricing from './components/Pricing.jsx';
import FAQ from './components/FAQ.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import CustomCursor from './components/CustomCursor.jsx';
import BackToTop from './components/BackToTop.jsx';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState('');

  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <AppShowcase />
        <HowItWorks />
        <Features />
        <Gallery />
        <Testimonials />
        <Pricing onSelectPlan={setSelectedPlan} />
        <FAQ />
        <Contact selectedPlan={selectedPlan} />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
