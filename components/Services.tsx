import React from 'react';
import { SOLUTION } from '../constants';

const Services: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-500 font-bold tracking-widest uppercase text-xs mb-3 block">A Metodologia</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-900">
            Um espaço seguro para sua restauração
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {SOLUTION.map((item) => {
            const Icon = item.icon;
            return (
              <div 
                key={item.id}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-brand-50 hover:bg-brand-100/50 transition-colors duration-300"
              >
                <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-6 text-brand-500">
                  <Icon className="w-8 h-8" strokeWidth={1.5} />
                </div>
                
                <h3 className="font-serif text-2xl text-brand-900 mb-3">
                  {item.title}
                </h3>
                
                <p className="text-stone-600 leading-relaxed font-light">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;