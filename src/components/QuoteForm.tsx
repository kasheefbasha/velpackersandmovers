import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

export default function QuoteForm() {
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    email: '',
    from: '',
    to: '',
    service: 'home-shifting',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Prevent default and mock submit
    alert("Thank you! Your quote request has been received. We will contact you shortly.");
    setFormState({ name: '', phone: '', email: '', from: '', to: '', service: 'home-shifting', message: '' });
  };

  return (
    <section id="quote" className="py-24 bg-white dark:bg-dark-bg relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gray-50 dark:bg-dark-surface rounded-[2rem] p-8 lg:p-12 shadow-2xl border border-gray-100 dark:border-gray-800">
          <div className="grid lg:grid-cols-5 gap-12">
            
            {/* Context / Info */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center space-x-2 text-brand-orange font-semibold tracking-wider uppercase text-sm mb-3">
                  <span className="w-8 h-0.5 bg-brand-orange"></span>
                  <span>Get A Quote</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold font-display text-gray-900 dark:text-white mb-4">
                  Ready to Move? Get a <span className="text-gradient">Free Estimate</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-300">
                  Fill out the form with your moving details and our expert team will get back to you with a competitive customized quote.
                </p>
              </motion.div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white dark:bg-dark-bg rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                    <Phone className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">Call Us 24/7</h4>
                    <p className="text-gray-600 dark:text-gray-400">+91 91506 47664</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white dark:bg-dark-bg rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                    <Mail className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">Email Us</h4>
                    <p className="text-gray-600 dark:text-gray-400">Velpackersmoversv@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white dark:bg-dark-bg rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                    <MapPin className="w-5 h-5 text-brand-blue" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">Office Location</h4>
                    <p className="text-gray-600 dark:text-gray-400">108 Konnur High Road,<br/>Ayanavaram, Chennai 600023</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <motion.form 
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-[#151c2c] p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-800"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Floating Label Wrapper using Tailwind peer class */}
                  <div className="relative">
                    <input 
                      type="text" 
                      id="name"
                      name="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer" 
                      placeholder=" " 
                    />
                    <label htmlFor="name" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Full Name</label>
                  </div>
                  
                  <div className="relative">
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      required
                      value={formState.phone}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer" 
                      placeholder=" " 
                    />
                    <label htmlFor="phone" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Phone Number</label>
                  </div>
                  
                  <div className="relative md:col-span-2">
                    <input 
                      type="email" 
                      id="email"
                      name="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer" 
                      placeholder=" " 
                    />
                    <label htmlFor="email" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Email Address</label>
                  </div>

                  <div className="relative">
                    <input 
                      type="text" 
                      id="from"
                      name="from"
                      required
                      value={formState.from}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer" 
                      placeholder=" " 
                    />
                    <label htmlFor="from" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Moving From (City/Pin)</label>
                  </div>

                  <div className="relative">
                    <input 
                      type="text" 
                      id="to"
                      name="to"
                      required
                      value={formState.to}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer" 
                      placeholder=" " 
                    />
                    <label htmlFor="to" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Moving To (City/Pin)</label>
                  </div>

                  <div className="relative md:col-span-2">
                    <select
                      id="service"
                      name="service"
                      value={formState.service}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer"
                    >
                      <option value="home-shifting" className="dark:bg-dark-bg">Home Shifting</option>
                      <option value="office-shifting" className="dark:bg-dark-bg">Office Relocation</option>
                      <option value="car-transport" className="dark:bg-dark-bg">Car Transportation</option>
                      <option value="bike-transport" className="dark:bg-dark-bg">Bike Transportation</option>
                      <option value="packing" className="dark:bg-dark-bg">Only Packing & Loading</option>
                      <option value="warehousing" className="dark:bg-dark-bg">Warehousing & Storage</option>
                    </select>
                    <label htmlFor="service" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue left-1">Service Type</label>
                  </div>

                  <div className="relative md:col-span-2">
                    <textarea 
                      id="message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={handleChange}
                      className="block px-2.5 pb-2.5 pt-4 w-full text-sm text-gray-900 bg-transparent rounded-lg border border-gray-300 appearance-none dark:text-white dark:border-gray-600 dark:focus:border-brand-blue focus:outline-none focus:ring-0 focus:border-brand-blue peer" 
                      placeholder=" " 
                    />
                    <label htmlFor="message" className="absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white dark:bg-[#151c2c] px-2 peer-focus:px-2 peer-focus:text-brand-blue peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-6 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-1">Message (Items detail, BHK type, etc.)</label>
                  </div>
                </div>

                <button 
                  type="submit"
                  className="group relative w-full flex justify-center py-4 px-4 border border-transparent rounded-xl text-white bg-brand-blue hover:bg-sky-500 font-bold text-lg shadow-lg shadow-brand-blue/30 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue transition-all"
                >
                  <span className="flex items-center">
                    Submit Request
                    <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                </button>
              </motion.form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
