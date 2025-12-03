import React from 'react';
import { STEPS } from '../constants';
import Button from './Button';

const Steps: React.FC = () => {
  return (
    <section id="como-funciona" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-900 mb-4">
            Como Funciona?
          </h2>
          <p className="text-stone-500 font-light">O passo a passo para iniciar sua terapia</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line (Desktop only) */}
          <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-brand-100 -z-0"></div>

          {STEPS.map((step, index) => (
            <div key={index} className="relative z-10 bg-white md:bg-transparent pt-4">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-brand-500 text-white rounded-full flex items-center justify-center text-xl font-serif font-bold shadow-lg mb-6 border-4 border-white">
                  {step.number}
                </div>
                <h3 className="font-serif text-xl text-brand-900 mb-3">{step.title}</h3>
                <p className="text-stone-600 leading-relaxed max-w-xs mx-auto">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
           {/* Scroll to final section: Agendamento */}
           <Button variant="outline" href="#agendamento">Agendar 1ª Sessão Grátis</Button>
        </div>

      </div>
    </section>
  );
};

export default Steps;