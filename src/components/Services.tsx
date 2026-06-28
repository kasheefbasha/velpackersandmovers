import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/services';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-[#080b13] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center space-x-2 text-brand-blue font-semibold tracking-wider uppercase text-sm mb-3"
            >
              <span className="w-8 h-0.5 bg-brand-blue"></span>
              <span>Our Services</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white"
            >
              Comprehensive <span className="text-gradient">Logistics</span> Solutions
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <a href="#quote" className="px-6 py-3 bg-white dark:bg-dark-surface border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white rounded-full font-medium hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-blue transition-colors shadow-sm inline-block">
              View All Services
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {servicesData.map((service, idx) => {
            const Icon = service.icon;
            // Make the first two cards span more on larger grids for a dynamic layout
            const isLarge = idx === 0 || idx === 1;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.1 }}
                className={`group relative bg-white dark:bg-dark-surface rounded-2xl p-8 border border-transparent hover:border-brand-blue/30 shadow-lg shadow-gray-200/50 dark:shadow-none transition-all overflow-hidden flex flex-col ${
                  isLarge ? "sm:col-span-2 lg:col-span-2 xl:col-span-2" : "col-span-1"
                }`}
              >
                {/* Gradient hover background */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
                
                <div className="relative z-10 flex-grow flex flex-col">
                  <div className="w-14 h-14 bg-blue-50 dark:bg-gray-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors">
                    <Icon className="w-7 h-7 text-brand-blue group-hover:text-white transition-colors" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 group-hover:text-white/80 transition-colors line-clamp-2">
                    {service.desc}
                  </p>
                  
                  <div className="mt-auto pt-4">
                    <Link to={`/services/${service.slug}`} className="inline-flex items-center font-medium text-brand-blue group-hover:text-white transition-colors">
                      Read More 
                      <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
