import React, { useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import Hero from '../components/Hero';
import About from '../components/About';
import WhyChooseUs from '../components/WhyChooseUs';
import Services from '../components/Services';
import Process from '../components/Process';
import Stats from '../components/Stats';
import Vehicles from '../components/Vehicles';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import QuoteForm from '../components/QuoteForm';
import CTA from '../components/CTA';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Check if there is a hash in the URL on manual entry and scroll to it
    if (window.location.hash) {
      const id = window.location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-brand-blue origin-left z-50 shadow-[0_0_10px_rgba(14,165,233,0.5)]"
        style={{ scaleX }}
      />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <Services />
        <Process />
        <Stats />
        <Vehicles />
        <Testimonials />
        <FAQ />
        <QuoteForm />
        <CTA />
      </main>
    </>
  );
}
