import React from 'react';
import { HERO_CONTENT } from '../constants';
import Button from './Button';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-brand-50 pt-12 md:pt-0 overflow-hidden">
      
      {/* Background Texture/Elements */}
      <div className="absolute top-0 right-0 w-2/3 h-full bg-brand-100/40 -skew-x-12 translate-x-1/3 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-12 md:pb-0">
        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-8 lg:gap-20">
          
          {/* Text Content */}
          <div className="flex-1 text-center md:text-left space-y-6 md:space-y-8 md:pr-8 animate-fade-in-up">
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-brand-900 leading-[1.15]">
              {HERO_CONTENT.headline}
            </h1>
            
            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl mx-auto md:mx-0 leading-relaxed font-light">
              {HERO_CONTENT.subheadline}
            </p>
            
            {/* DESKTOP ONLY: Buttons and Badges */}
            <div className="hidden md:block">
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-2">
                <Button icon href="#identificacao" className="bg-brand-500 hover:bg-brand-600 text-white border-none">
                  {HERO_CONTENT.cta}
                </Button>
              </div>
              
              <div className="pt-6 flex items-center justify-center md:justify-start gap-2 text-sm font-medium uppercase tracking-widest">
                 <span className="w-12 h-[1px] bg-brand-300"></span>
                 <span className="text-stone-500">Atendimento Online</span>
                 <span className="w-1 h-1 rounded-full bg-brand-300 mx-1"></span>
                 <span className="text-brand-600">1ª Sessão Gratuita</span>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="flex-1 relative w-full max-w-xs sm:max-w-md lg:max-w-lg mx-auto mt-2 md:mt-0">
            <div className="relative">
              {/* Decorative Frame */}
              <div className="absolute inset-0 border-2 border-brand-300 rounded-t-[8rem] rounded-b-[2rem] translate-x-4 translate-y-4 -z-10"></div>
              
              {/* Main Image */}
              <div className="relative rounded-t-[8rem] rounded-b-[2rem] overflow-hidden shadow-2xl aspect-[3/4]">
                <img 
                  src="https://i.imgur.com/r5B7gOe.jpeg" 
                  alt="Fernanda Zotti Terapeuta" 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/20 to-transparent pointer-events-none"></div>
              </div>

              {/* Floating Element - Hidden on really small screens, visible on sm+ */}
              <div className="absolute bottom-8 -left-6 bg-white/95 backdrop-blur p-4 rounded-lg shadow-xl border-l-4 border-sage-400 max-w-[200px] hidden sm:block">
                <p className="font-serif text-brand-800 text-lg leading-tight">Espaço de Acolhimento</p>
              </div>
            </div>
          </div>

          {/* MOBILE ONLY: Buttons and Badges (Moved below image) */}
          <div className="md:hidden w-full flex flex-col items-center space-y-6 mt-4">
             <div className="w-full max-w-xs">
                <Button icon fullWidth href="#identificacao" className="bg-brand-500 hover:bg-brand-600 text-white border-none shadow-xl">
                  {HERO_CONTENT.cta}
                </Button>
             </div>
             
             <div className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-wider text-brand-700">
                 <span className="text-brand-800">Atendimento Online</span>
                 <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
                 <span className="text-brand-600">1ª Sessão Gratuita</span>
             </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default Hero;