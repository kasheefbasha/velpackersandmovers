import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "How long does shifting take?",
    answer: "The duration depends on the distance and volume of goods. Local shifting within Chennai usually takes 1 day, while interstate moves can take 3-7 days."
  },
  {
    question: "Do you provide insurance?",
    answer: "Yes, we provide comprehensive transit insurance for your goods to ensure complete protection against any unforeseen damages during transportation."
  },
  {
    question: "Is tracking available?",
    answer: "Yes, our transport vehicles are equipped with GPS tracking systems allowing you to track your shipment's real-time location. We also provide daily updates."
  },
  {
    question: "What are your pricing methods?",
    answer: "Our pricing is highly transparent. It depends on the size of the move, distance, packing materials required, and insurance. We provide a free pre-move survey and a written estimate."
  },
  {
    question: "Do you handle office shifting?",
    answer: "Absolutely! We have specialized teams and equipment (like server racks, safe crates) specifically for secure and fast IT and office relocations with minimal downtime."
  },
  {
    question: "How secure is vehicle transportation?",
    answer: "We transport cars and bikes using specially designed, fully enclosed car carrier trucks ensuring zero damage from weather or road conditions."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-gray-50 dark:bg-dark-surface relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center space-x-2 text-brand-blue font-semibold tracking-wider uppercase text-sm mb-3"
          >
            <span className="w-8 h-0.5 bg-brand-blue"></span>
            <span>FAQ</span>
            <span className="w-8 h-0.5 bg-brand-blue"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold font-display text-gray-900 dark:text-white"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white dark:bg-[#151c2c] rounded-2xl border transition-colors duration-300 overflow-hidden ${
                openIndex === index 
                  ? 'border-brand-blue dark:border-brand-blue shadow-md' 
                  : 'border-gray-200 dark:border-gray-800'
              }`}
            >
              <button
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                onClick={() => toggleFaq(index)}
              >
                <span className="font-semibold text-lg text-gray-900 dark:text-white pr-4">{faq.question}</span>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 transition-transform duration-300 ${openIndex === index ? 'rotate-180 bg-brand-blue/10 text-brand-blue dark:bg-brand-blue/20 dark:text-brand-blue' : ''}`}>
                  <ChevronDown className="w-5 h-5" />
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5 text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-800 pt-4">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
