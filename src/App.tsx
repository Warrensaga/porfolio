import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Work from './sections/Work';
import Services from './sections/Services';
import Process from './sections/Process';
import Testimonials from './sections/Testimonials';
import Pricing from './sections/Pricing';
import Contact from './sections/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full bg-[#07080A] text-[#F4F2EE] selection:bg-accent selection:text-black font-sans antialiased"
        id="app-root-wrapper"
      >
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <Work />
          <Services />
          <Process />
          <Testimonials />
          <Pricing />
          <Contact />
        </main>
        <Footer />
        <ScrollToTop />
      </motion.div>
    </AnimatePresence>
  );
}
