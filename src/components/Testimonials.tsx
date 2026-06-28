import React from 'react';
import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Rajesh Kumar",
    role: "Home Relocation",
    text: "Excellent packing and safe delivery service. The team was highly professional and handled our fragile items with great care. Highly recommended!",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 2,
    name: "Priya Sharma",
    role: "Office Shifting",
    text: "Professional team and affordable pricing. They managed our entire office relocation within a weekend, ensuring zero downtime for our business operations.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=5"
  },
  {
    id: 3,
    name: "Arun S",
    role: "Car Transportation",
    text: "Best relocation company in Chennai. Shipped my car from Chennai to Delhi securely. Received it without a single scratch and exactly on the promised date.",
    rating: 5,
    image: "https://i.pravatar.cc/150?img=12"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white dark:bg-dark-bg relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute left-0 bottom-0 w-1/3 h-1/2 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-brand-orange font-semibold tracking-wider uppercase text-sm mb-3"
          >
            <span className="w-8 h-0.5 bg-brand-orange"></span>
            <span>Testimonials</span>
            <span className="w-8 h-0.5 bg-brand-orange"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display text-gray-900 dark:text-white"
          >
            What Our <span className="text-gradient">Customers</span> Say
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="glass-card bg-white dark:bg-dark-surface p-8 rounded-2xl relative group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="absolute top-6 right-6 text-gray-200 dark:text-gray-800 group-hover:text-brand-blue/20 transition-colors">
                <Quote className="w-12 h-12 rotate-180" />
              </div>

              <div className="flex space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-orange text-brand-orange" />
                ))}
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-8 italic leading-relaxed relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center space-x-4 border-t border-gray-100 dark:border-gray-800 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-brand-blue"
                />
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
