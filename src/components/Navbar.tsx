import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, MapPin, Truck, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { servicesData } from '../data/services';
import LogoImage from '../Images/Logo.png';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/#home' },
    { name: 'About', href: '/#about' },
    { name: 'Process', href: '/#process' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Contact', href: '/#contact' },
  ];

  return (
    <>
      {/* Top Bar - Hidden on mobile */}
      <div className="hidden lg:flex justify-between items-center px-8 py-2 bg-dark-bg text-gray-300 text-sm">
        <div className="flex items-center space-x-6">
          <a href="mailto:Velpackersmoversv@gmail.com" className="flex items-center hover:text-brand-blue transition-colors">
            <Mail className="w-4 h-4 mr-2 text-brand-blue" />
            Velpackersmoversv@gmail.com
          </a>
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-brand-blue" />
            Chennai, Tamil Nadu, India
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-brand-orange font-medium">24/7 Available Services</div>
          <div className="h-4 w-px bg-gray-600"></div>
          <span className="text-gray-400">ISO 9001:2015 Certified</span>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={`fixed w-full z-40 transition-all duration-300 ${
          isScrolled ? 'top-0 glass-nav py-3' : 'top-0 lg:top-9 bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex-1 flex justify-start">
              <Link to="/" className="flex items-center group py-2">
                <img src={LogoImage} alt="Vel Packers & Movers" className="h-12 md:h-16 w-auto object-contain scale-[2] md:scale-[3] origin-left" />
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex flex-none justify-center">
              <ul className="flex space-x-8 items-center">
                <li>
                  <a href="/#home" className="font-medium text-gray-700 hover:text-brand-blue dark:text-gray-300 dark:hover:text-white transition-colors">Home</a>
                </li>
                <li>
                  <a href="/#about" className="font-medium text-gray-700 hover:text-brand-blue dark:text-gray-300 dark:hover:text-white transition-colors">About</a>
                </li>
                
                {/* Services Dropdown */}
                <li 
                  className="relative group"
                  onMouseEnter={() => setIsServicesOpen(true)}
                  onMouseLeave={() => setIsServicesOpen(false)}
                >
                  <button className="flex items-center font-medium text-gray-700 hover:text-brand-blue dark:text-gray-300 dark:hover:text-white transition-colors pt-2 pb-2">
                    Services <ChevronDown className="w-4 h-4 ml-1" />
                  </button>
                  
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-64 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 py-2 overflow-hidden z-50"
                      >
                        {servicesData.map((service) => (
                          <Link
                            key={service.id}
                            to={`/services/${service.slug}`}
                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-brand-blue hover:text-white transition-colors"
                          >
                            {service.title}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
                
                <li>
                  <a href="/#process" className="font-medium text-gray-700 hover:text-brand-blue dark:text-gray-300 dark:hover:text-white transition-colors">Process</a>
                </li>
                <li>
                  <a href="/#testimonials" className="font-medium text-gray-700 hover:text-brand-blue dark:text-gray-300 dark:hover:text-white transition-colors">Testimonials</a>
                </li>
                <li>
                  <a href="/#contact" className="font-medium text-gray-700 hover:text-brand-blue dark:text-gray-300 dark:hover:text-white transition-colors">Contact</a>
                </li>
              </ul>
            </div>

            <div className="hidden lg:flex flex-1 justify-end items-center space-x-4">
              <div className="border-l pl-4 border-gray-300 dark:border-gray-700">
                <a href="/#quote" className="font-medium text-white bg-brand-blue hover:bg-brand-dark px-6 py-2.5 rounded-full shadow-lg shadow-brand-blue/30 transition-all hover:-translate-y-0.5">
                  Get Free Quote
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center space-x-4">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-800 dark:text-white p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden glass-nav border-t border-gray-200 dark:border-gray-800 overflow-hidden bg-white/95"
            >
              <div className="px-4 py-4 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block px-4 py-2 font-medium text-gray-800 dark:text-gray-200 hover:bg-brand-blue/10 rounded-lg transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
                
                <div className="border-t border-gray-200 pt-2">
                  <div className="px-4 py-2 text-brand-blue font-bold tracking-wider text-sm uppercase">Services</div>
                  <div className="grid grid-cols-1 gap-1 px-2">
                     {servicesData.map((service) => (
                        <Link
                          key={service.id}
                          to={`/services/${service.slug}`}
                          className="block px-4 py-2 text-sm text-gray-600 hover:bg-brand-blue/10 rounded-lg"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {service.title}
                        </Link>
                     ))}
                  </div>
                </div>

                <div className="px-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                  <a
                    href="/#quote"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-center text-white bg-brand-blue px-6 py-3 rounded-lg font-medium shadow-lg shadow-brand-blue/30"
                  >
                    Get Free Quote
                  </a>
                  <div className="mt-4 flex flex-col space-y-2 text-sm text-gray-600 dark:text-gray-400">
                    <a href="tel:+919150647664" className="flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      +91 91506 47664
                    </a>
                    <a href="mailto:Velpackersmoversv@gmail.com" className="flex items-center">
                      <Mail className="w-4 h-4 mr-2" />
                      Velpackersmoversv@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
