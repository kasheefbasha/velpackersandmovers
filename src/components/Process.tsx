import React from 'react';
import { motion } from 'motion/react';
import { CalendarCheck, ClipboardCheck, Box, Truck, CheckCircle, Home } from 'lucide-react';

const steps = [
  { id: 1, icon: CalendarCheck, title: "Book Service", desc: "Schedule your shifting date easily." },
  { id: 2, icon: ClipboardCheck, title: "Survey & Planning", desc: "Free pre-move survey and planning." },
  { id: 3, icon: Box, title: "Packing Process", desc: "Expert packing with premium materials." },
  { id: 4, icon: Truck, title: "Loading & Transport", desc: "Safe loading and secure transportation." },
  { id: 5, icon: CheckCircle, title: "Safe Delivery", desc: "On-time damage-free delivery." },
  { id: 6, icon: Home, title: "Unpacking & Setup", desc: "Help with unpacking and arrangement." },
];

export default function Process() {
  return (
    <section id="process" className="py-24 bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-brand-blue font-semibold tracking-wider uppercase text-sm mb-3"
          >
            <span className="w-8 h-0.5 bg-brand-blue"></span>
            <span>How We Work</span>
            <span className="w-8 h-0.5 bg-brand-blue"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white"
          >
            Simple <span className="text-gradient">Process</span> Timeline
          </motion.h2>
        </div>

        <div className="relative">
          {/* Main Line */}
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-100 dark:bg-gray-800 -translate-y-1/2 hidden lg:block rounded-full"></div>
          
          {/* Animated Line */}
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-brand-blue to-brand-orange -translate-y-1/2 hidden lg:block rounded-full z-0"
          ></motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-4 relative z-10">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                  className="flex flex-col items-center text-center group"
                >
                  <div className="w-20 h-20 bg-white dark:bg-dark-surface rounded-full border-[4px] border-white dark:border-[#0B0F19] shadow-xl flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-brand-blue dark:group-hover:border-brand-blue transition-all duration-300">
                    <Icon className="w-8 h-8 text-brand-blue group-hover:text-brand-orange transition-colors" />
                    
                    {/* Step Number Badge */}
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-brand-orange text-white rounded-full text-xs font-bold flex items-center justify-center border-2 border-white dark:border-dark-bg">
                      {step.id}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm max-w-[180px]">{step.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
