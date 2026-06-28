import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[100svh] pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden bg-slate-50">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]"></div>
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center h-full">
          
          {/* Left Text Content */}
          <div className="text-center lg:text-left pt-10 lg:pt-0">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="inline-flex items-center bg-white border border-gray-200 rounded-full px-2 py-1 mb-6 shadow-sm"
            >
              <span className="bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mr-3">
                #1 Rated
              </span>
              <span className="text-sm font-medium text-gray-700 pr-3">
                Premium Relocation Services
              </span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="font-display text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6 tracking-tight"
            >
              Move With <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-blue to-cyan-500">
                Absolute Precision
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="text-lg md:text-xl text-gray-600 mb-10 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
            >
              Experience seamless, secure, and lightning-fast logistics with India's most trusted Packers & Movers. Whether it's a household or corporate shift, we deliver complete peace of mind.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <a href="#quote" className="w-full sm:w-auto px-8 py-4 bg-gray-900 hover:bg-brand-blue text-white rounded-full font-semibold text-lg transition-colors duration-300 shadow-xl shadow-gray-900/20 hover:shadow-brand-blue/30 flex items-center justify-center group overflow-hidden relative">
                <span className="relative z-10 flex items-center">
                  Get Free Estimate
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
              <a href="#services" className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 border border-gray-200 text-gray-900 rounded-full font-semibold text-lg transition-all flex items-center justify-center shadow-sm">
                Our Services
              </a>
            </motion.div>

            {/* Trust checkmarks */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="mt-10 flex flex-wrap justify-center lg:justify-start gap-4 text-sm font-medium text-gray-600"
            >
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-brand-orange mr-2" /> Damage-free</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-brand-orange mr-2" /> Live Tracking</span>
              <span className="flex items-center"><CheckCircle2 className="w-4 h-4 text-brand-orange mr-2" /> Zero Hidden Costs</span>
            </motion.div>
          </div>

          {/* Right Visual Composition */}
          <div className="relative hidden lg:block h-full min-h-[600px]">
             {/* Dynamic Image Collage */}
             <motion.div
               initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
               animate={{ opacity: 1, scale: 1, rotate: 0 }}
               transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
               className="absolute top-10 right-0 w-[80%] h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl z-10 border-4 border-white bg-gray-200"
             >
               <img 
                 src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2940&auto=format&fit=crop" 
                 alt="Professional packing and moving" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
             </motion.div>

             {/* Overlapping Secondary Image */}
             <motion.div
               initial={{ opacity: 0, x: -50, y: 50 }}
               animate={{ opacity: 1, x: 0, y: 0 }}
               transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
               className="absolute bottom-10 left-0 w-[55%] h-[300px] rounded-[2rem] overflow-hidden shadow-2xl z-20 border-4 border-white bg-gray-100"
             >
               <img 
                 src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2940&auto=format&fit=crop" 
                 alt="Secure warehouse logistics" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
             </motion.div>

             {/* Floating UI Elements */}
             <motion.div
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, delay: 1 }}
               className="absolute top-20 -left-12 z-30 bg-white p-4 rounded-2xl shadow-xl flex items-center space-x-4 border border-gray-100"
             >
                <div className="bg-green-100 p-3 rounded-full">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium">Fully Insured</p>
                  <p className="text-gray-900 font-bold">100% Protection</p>
                </div>
             </motion.div>

             <motion.div
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.8, delay: 1.2 }}
               className="absolute bottom-32 -right-8 z-30 bg-white p-5 rounded-3xl shadow-2xl flex flex-col items-center space-y-2 border border-gray-100"
             >
               <div className="flex -space-x-3">
                 <img src="https://i.pravatar.cc/100?img=11" className="w-10 h-10 rounded-full border-2 border-white" alt="Customer" />
                 <img src="https://i.pravatar.cc/100?img=1" className="w-10 h-10 rounded-full border-2 border-white" alt="Customer" />
                 <img src="https://i.pravatar.cc/100?img=5" className="w-10 h-10 rounded-full border-2 border-white" alt="Customer" />
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">+5k</div>
               </div>
               <div className="flex items-center text-brand-orange mt-1">
                 <Star className="w-4 h-4 fill-current" />
                 <Star className="w-4 h-4 fill-current" />
                 <Star className="w-4 h-4 fill-current" />
                 <Star className="w-4 h-4 fill-current" />
                 <Star className="w-4 h-4 fill-current" />
               </div>
               <p className="text-xs font-semibold text-gray-900 mt-1">Happy Families</p>
             </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
