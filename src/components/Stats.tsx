import React from 'react';
import { motion } from 'motion/react';
import CountUp from 'react-countup';
import { CheckCircle, Smile, Award, Users } from 'lucide-react';

const stats = [
  { id: 1, icon: CheckCircle, value: 6500, label: "Projects completed", suffix: "+" },
  { id: 2, icon: Smile, value: 5000, label: "Happy clients", suffix: "+" },
  { id: 3, icon: Award, value: 15, label: "Years experience", suffix: "+" },
  { id: 4, icon: Users, value: 100, label: "Trained experts", suffix: "+" },
];

export default function Stats() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Massive sleek container */}
        <div className="bg-[#0B0F19] rounded-[2.5rem] lg:rounded-[3rem] p-10 lg:p-20 relative overflow-hidden shadow-2xl">

          {/* Decorative Background Map/Network Image */}
          <div className="absolute top-0 right-0 w-full h-full opacity-20 pointer-events-none">
            <img
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop"
              alt="Global network"
              className="w-full h-full object-cover mix-blend-luminosity"
              referrerPolicy="no-referrer"
            />
            {/* Gradient mask to blend image into the dark background */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B0F19] via-[#0B0F19]/80 to-transparent"></div>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center relative z-10 w-full">

            {/* Left Header Area */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center justify-center lg:justify-start space-x-2 text-brand-blue font-semibold tracking-wider uppercase text-sm mb-4">
                  <span className="w-8 h-0.5 bg-brand-blue"></span>
                  <span>Our Impact</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-6 leading-tight tracking-tight">
                  Delivering With <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-amber-400">
                    Proven Excellence
                  </span>
                </h2>
                <p className="text-gray-400 text-lg font-light max-w-md mx-auto lg:mx-0">
                  Every number represents a successful journey, a satisfied family, or a smoothly transitioned business across India.
                </p>
              </motion.div>
            </div>

            {/* Right Stats Grid */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-x-8 gap-y-12 lg:pl-12">
              {stats.map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + idx * 0.1 }}
                    className="relative group border-l-2 border-gray-800 pl-6 hover:border-brand-blue transition-colors duration-500"
                  >
                    <div className="mb-4 text-gray-500 group-hover:text-brand-orange transition-colors duration-500">
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-white mb-2 tracking-tighter">
                      <CountUp end={stat.value} duration={3} enableScrollSpy scrollSpyOnce />
                      <span className="text-brand-blue ml-1 inline-block -translate-y-1">{stat.suffix}</span>
                    </h3>
                    <p className="text-gray-400 font-medium text-sm md:text-base uppercase tracking-widest mt-2 group-hover:text-gray-200 transition-colors">
                      {stat.label}
                    </p>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
