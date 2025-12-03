import React from 'react';
import { ABOUT_CONTENT } from '../constants';
import Button from './Button';

const About: React.FC = () => {
  return (
    <section id="sobre" className="py-20 bg-stone-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <div className="flex-1 w-full max-w-md lg:max-w-full relative">
            <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-xl">
               <img 
                src="https://i.imgur.com/l1u5IIa.jpeg" 
                alt="Fernanda Zotti no consultório" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Background block */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-r-2 border-b-2 border-brand-300 rounded-2xl -z-10 hidden sm:block"></div>
          </div>

          {/* Text Side */}
          <div className="flex-1">
            <span className="inline-block px-3 py-1 bg-sage-100 text-sage-600 text-xs tracking-widest uppercase font-semibold rounded-full mb-6">
              Sobre a Especialista
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-brand-900 mb-8 leading-tight">
              {ABOUT_CONTENT.title}
            </h2>
            
            <div className="space-y-6 text-lg text-stone-600 font-light leading-relaxed mb-10">
              {ABOUT_CONTENT.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Scroll to next section: Como Funciona */}
            <Button href="#como-funciona">{ABOUT_CONTENT.cta}</Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;