import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, PhoneCall, ArrowRight, ShieldCheck } from 'lucide-react';
import { servicesData } from '../data/services';
import CTA from '../components/CTA';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = servicesData.find(s => s.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!service) {
    return <Navigate to="/" replace />;
  }

  const Icon = service.icon;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section for Service */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#030712]">
        <div className="absolute inset-0 z-0">
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover opacity-30 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link 
            to="/"
            className="inline-flex items-center text-gray-400 hover:text-white font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="w-20 h-20 bg-brand-blue/20 rounded-2xl flex items-center justify-center mb-8 border border-brand-blue/30 backdrop-blur-sm">
                <Icon className="w-10 h-10 text-brand-blue" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-extrabold text-white mb-6 tracking-tight font-display">
                {service.title}
              </h1>
              <p className="text-xl text-gray-300 max-w-2xl font-light leading-relaxed mb-8">
                {service.desc}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/#quote" className="inline-flex justify-center items-center px-8 py-4 bg-brand-blue hover:bg-sky-500 text-white rounded-full font-semibold transition-all shadow-lg shadow-brand-blue/30 group">
                  Get Free Estimate
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="tel:+919150647664" className="inline-flex justify-center items-center px-8 py-4 bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-full font-semibold transition-all backdrop-blur-md">
                  <PhoneCall className="w-5 h-5 mr-2" />
                  Call Now
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
            
            {/* Left Column: Details & Features */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold text-gray-900 mb-6 font-display">Service Overview</h2>
                <div className="prose prose-lg text-gray-600 mb-12">
                  <p className="leading-relaxed">{service.details}</p>
                </div>

                <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl shadow-gray-200/50 border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8 font-display flex items-center">
                    <ShieldCheck className="w-8 h-8 text-brand-orange mr-3" />
                    Key Features
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {service.features?.map((feature, idx) => (
                      <div key={idx} className="flex items-start">
                        <CheckCircle2 className="w-6 h-6 text-brand-blue mr-3 shrink-0" />
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Process & Sidebar */}
            <div className="lg:col-span-4">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="sticky top-24"
              >
                <div className="bg-[#0B0F19] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                  {/* Decorative element */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-3xl"></div>
                  
                  <h3 className="text-2xl font-bold text-white mb-8 font-display">How It Works</h3>
                  
                  <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-gradient-to-b before:from-brand-blue before:to-brand-orange">
                    {service.process?.map((step, idx) => (
                      <div key={idx} className="relative flex items-start">
                        <div className="absolute left-0 w-10 h-10 rounded-full bg-[#0B0F19] border-4 border-[#030712] flex items-center justify-center -translate-x-1/2 mt-1 z-10">
                           <div className="w-3 h-3 bg-brand-blue rounded-full"></div>
                        </div>
                        <div className="ml-12 w-full">
                           <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
                           <p className="text-sm text-gray-400 leading-relaxed">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8 bg-brand-orange text-white rounded-3xl p-8 text-center shadow-lg shadow-brand-orange/20">
                  <h4 className="font-bold text-xl mb-2">Need immediate assistance?</h4>
                  <p className="text-orange-100 mb-6 text-sm">Our support team is available 24/7 to help you with your queries.</p>
                  <a href="tel:+919150647664" className="inline-block w-full py-3 bg-white text-brand-orange font-bold rounded-xl hover:bg-gray-50 transition-colors">
                    +91 91506 47664
                  </a>
                </div>
              </motion.div>
            </div>
            
          </div>
        </div>
      </section>
      
      <CTA />
    </div>
  );
}

