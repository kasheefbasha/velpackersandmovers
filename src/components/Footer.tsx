import React from 'react';
import { Truck, MapPin, Phone, Mail, Facebook, Twitter, Instagram, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';
import LogoImage from '../Images/Logo.png';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#030712] text-white pt-20 pb-8 border-t border-gray-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center group inline-block">
              <img src={LogoImage} alt="Vel Packers & Movers" className="h-12 md:h-16 w-auto object-contain scale-[1.5] md:scale-[2] origin-left drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              India's trusted relocation partner delivering secure and fast logistics services for home, office, and vehicle transportation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors text-gray-400">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors text-gray-400">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/velpackersmovers?igsh=ZWVrazBidTRxaXd3" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors text-gray-400">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-brand-blue hover:text-white transition-colors text-gray-400">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/#home' },
                { name: 'About Us', href: '/#about' },
                { name: 'Our Process', href: '/#process' },
                { name: 'Testimonials', href: '/#testimonials' },
                { name: 'Contact Us', href: '/#contact' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="group text-gray-400 hover:text-brand-blue transition-colors flex items-center">
                    <span className="w-1.5 h-1.5 bg-brand-orange rounded-full mr-2 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">Services</h3>
            <ul className="space-y-3">
              {servicesData.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.slug}`} className="text-gray-400 hover:text-brand-blue transition-colors">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="space-y-6">
            <div>
              <h3 className="font-bold text-lg mb-6 border-b border-gray-800 pb-2 inline-block">Newsletter</h3>
              <p className="text-gray-400 text-sm mb-4">Subscribe for moving tips and offers.</p>
              <form className="flex relative" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-white/5 border border-gray-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-brand-blue text-white"
                />
                <button type="submit" className="absolute right-1 top-1 bottom-1 bg-brand-blue hover:bg-brand-orange text-white px-4 rounded-md transition-colors flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-gray-800">
              <div className="flex items-start text-gray-400 text-sm">
                <MapPin className="w-5 h-5 text-brand-blue mr-3 flex-shrink-0 mt-0.5" />
                <span>108 Konnur High Road,<br/>Ayanavaram, Chennai 600023</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <Phone className="w-5 h-5 text-brand-blue mr-3 flex-shrink-0" />
                <span>+91 91506 47664</span>
              </div>
              <div className="flex items-center text-gray-400 text-sm">
                <Mail className="w-5 h-5 text-brand-blue mr-3 flex-shrink-0" />
                <span>Velpackersmoversv@gmail.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Vel Packers and Movers. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
