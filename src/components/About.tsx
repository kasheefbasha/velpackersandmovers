import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Award, Truck } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Images/Visuals Side */}
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative z-10 rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] lg:aspect-auto lg:h-[600px]"
            >
              <img 
                src="https://images.unsplash.com/photo-1580674285054-bed31e145f59?q=80&w=2940&auto=format&fit=crop" 
                alt="Packers preparing boxes" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </motion.div>

            {/* Floating Stats / Elements */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute -bottom-8 -right-8 glass-card bg-white dark:bg-dark-surface p-6 rounded-2xl z-20 shadow-xl max-w-[200px] border-l-4 border-l-brand-blue"
            >
              <h3 className="text-4xl font-bold font-display text-gray-900 dark:text-white mb-1">15+</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Years of Trust & Experience</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute top-10 -left-10 bg-brand-orange text-white p-4 rounded-xl z-20 shadow-lg hidden md:block"
            >
              <Truck className="w-8 h-8" />
            </motion.div>
          </div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <div className="flex items-center space-x-2 text-brand-blue font-semibold tracking-wider uppercase text-sm mb-3">
                <span className="w-8 h-0.5 bg-brand-blue"></span>
                <span>About Our Company</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white leading-tight">
                Your Trusted Partner for <span className="text-gradient">Safe Relocation</span>
              </h2>
            </div>

            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-light">
              Vel Packers and Movers is one of Chennai’s trusted relocation and logistics companies offering professional packing, moving, transportation, warehousing, and relocation services across India. 
            </p>
            
            <p className="text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              Our experienced team ensures safe handling, secure packaging, timely delivery, and stress-free shifting experiences for residential and commercial customers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {[
                "Home Relocation",
                "Office Shifting",
                "Vehicle Transportation",
                "Warehouse Services",
                "Domestic Relocation",
                "Industrial Logistics"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3">
                  <CheckCircle2 className="w-5 h-5 text-brand-blue flex-shrink-0" />
                  <span className="font-medium text-gray-800 dark:text-gray-200">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-gray-200 dark:border-gray-800 flex items-center space-x-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center">
                  <Award className="w-6 h-6 text-brand-blue" />
                </div>
                <div>
                  <div className="font-bold text-gray-900 dark:text-white">Govt. Registered</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Certified Company</div>
                </div>
              </div>
              <a href="#about" className="font-medium text-brand-blue hover:text-brand-dark transition-colors flex items-center group">
                Know More About Us
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
