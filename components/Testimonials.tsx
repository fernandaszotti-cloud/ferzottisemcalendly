import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-900 mb-2">
            Depoimentos
          </h2>
          <p className="text-stone-600">O que dizem as mulheres que já passaram por aqui</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div 
              key={item.id} 
              className="bg-white p-8 rounded-xl shadow-sm border border-sage-100 flex flex-col h-full"
            >
              <div className="mb-6">
                <Quote className="w-8 h-8 text-sage-300" fill="currentColor" />
              </div>
              <p className="text-stone-600 flex-grow italic leading-relaxed mb-6 font-light">
                "{item.text}"
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-sage-100">
                <div className="w-10 h-10 bg-sage-200 rounded-full flex items-center justify-center text-sage-700 font-serif font-bold">
                  {item.author.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-brand-900 text-sm">{item.author}</p>
                  <p className="text-xs text-stone-400 uppercase tracking-wider">Paciente</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;