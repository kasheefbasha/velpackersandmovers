import React from 'react';
import { motion } from 'motion/react';
import { Shield, MapPin, Users, IndianRupee, Clock, HeadphonesIcon, Settings2, Lock } from 'lucide-react';

const reasons = [
  { icon: Shield, title: "Safe Packaging", desc: "Multi-layer premium packing materials to ensure zero damage." },
  { icon: MapPin, title: "GPS Tracking", desc: "Track your goods in real-time throughout the journey." },
  { icon: Users, title: "Trained Staff", desc: "Expert handling by background-verified professionals." },
  { icon: IndianRupee, title: "Affordable Pricing", desc: "Transparent pricing with no hidden charges or surprises." },
  { icon: Clock, title: "Timely Delivery", desc: "Strict adherence to schedules for on-time delivery." },
  { icon: HeadphonesIcon, title: "24/7 Support", desc: "Round-the-clock customer support for your queries." },
  { icon: Settings2, title: "Damage Protection", desc: "Comprehensive transit insurance for complete peace of mind." },
  { icon: Lock, title: "Secure Transport", desc: "Closed container vehicles for weather-proof shifting." },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative bg-white dark:bg-dark-surface overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-brand-orange font-semibold tracking-wider uppercase text-sm mb-3"
          >
            <span className="w-8 h-0.5 bg-brand-orange"></span>
            <span>Why Choose Us</span>
            <span className="w-8 h-0.5 bg-brand-orange"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white"
          >
            We Deliver <span className="text-gradient">Excellence</span> <br className="hidden sm:block"/> Every Time
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative bg-gray-50 dark:bg-[#151c2c] p-8 rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-brand-blue/50 dark:hover:border-brand-blue/50 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none"></div>
                
                <div className="w-14 h-14 bg-white dark:bg-dark-bg rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-brand-blue transition-all duration-300">
                  <Icon className="w-6 h-6 text-brand-blue group-hover:text-white transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-blue transition-colors">
                  {reason.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
