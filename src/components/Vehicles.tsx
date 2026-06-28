import React from 'react';
import { motion } from 'motion/react';

const vehicles = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2946&auto=format&fit=crop",
    title: "Container Vehicles",
    desc: "Weather-proof closed containers for long-distance transport."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2940&auto=format&fit=crop",
    title: "Moving Trucks",
    desc: "Spacious trucks for safe local & domestic household shifting."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2940&auto=format&fit=crop",
    title: "Car Carriers",
    desc: "Specialized enclosed carriers for secure vehicle transport."
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=2940&auto=format&fit=crop",
    title: "Warehouse Logistics",
    desc: "Modern handling equipment at our secure storage facilities."
  }
];

export default function Vehicles() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-dark-surface relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-brand-blue font-semibold tracking-wider uppercase text-sm mb-3"
          >
            <span className="w-8 h-0.5 bg-brand-blue"></span>
            <span>Our Fleet</span>
            <span className="w-8 h-0.5 bg-brand-blue"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white mb-6"
          >
            Transport & <span className="text-gradient">Vehicle Showcase</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 dark:text-gray-400 text-lg"
          >
            We maintain a large fleet of specialized vehicles to handle every type of relocation requirement safely and securely.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {vehicles.map((vehicle, idx) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg h-[400px] cursor-pointer"
            >
              <img 
                src={vehicle.image} 
                alt={vehicle.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
              
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="w-10 h-1 bg-brand-blue mb-4 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <h3 className="text-xl font-bold text-white mb-2">{vehicle.title}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                  {vehicle.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
