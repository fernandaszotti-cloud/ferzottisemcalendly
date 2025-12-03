import React, { useState } from 'react';
import { FAQ_ITEMS } from '../constants';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl text-brand-900 mb-4">Perguntas Frequentes</h2>
        </div>

        <div className="divide-y divide-brand-100">
          {FAQ_ITEMS.map((item, index) => (
            <div key={index} className="py-2">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between py-5 text-left focus:outline-none group"
              >
                <span className={`font-medium text-lg transition-colors ${openIndex === index ? 'text-brand-600' : 'text-stone-800 group-hover:text-brand-600'}`}>
                  {item.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="text-brand-600 w-5 h-5 flex-shrink-0" />
                ) : (
                  <ChevronDown className="text-stone-400 w-5 h-5 flex-shrink-0 group-hover:text-brand-600" />
                )}
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-40 opacity-100 mb-4' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="text-stone-600 font-light leading-relaxed pr-8">
                  {item.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;