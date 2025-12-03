import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Services from './components/Services'; // This is now the "Solution/Methodology" section
import About from './components/About';
import Steps from './components/Steps';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Booking from './components/Booking';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-50 font-sans text-stone-700 antialiased selection:bg-sage-200 selection:text-brand-900">
      <Navbar />
      
      <main>
        <Hero />
        <PainPoints />
        <Services />
        <About />
        <Steps />
        <Testimonials />
        <FAQ />
        <Booking />
      </main>

      <Footer />
    </div>
  );
};

export default App;