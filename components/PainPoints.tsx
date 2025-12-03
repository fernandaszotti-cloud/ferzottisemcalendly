import React from 'react';
import { PAIN_POINTS } from '../constants';
import { Check } from 'lucide-react';

const PainPoints: React.FC = () => {
  return (
    <section id="identificacao" className="py-20 bg-brand-100/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12 space-y-4">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-900">
            {PAIN_POINTS.title}
          </h2>
          <p className="text-lg text-stone-600 font-light">
            {PAIN_POINTS.subtitle}
          </p>
        </div>

        <div className="grid gap-4">
          {PAIN_POINTS.points.map((point, idx) => (
            <div 
              key={idx} 
              className="bg-white p-6 rounded-xl shadow-sm border border-brand-50 flex items-start gap-4 hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-sage-100 rounded-full flex items-center justify-center mt-1">
                <Check className="w-5 h-5 text-sage-500" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-brand-800 mb-1">{point.label}</h3>
                <p className="text-stone-600 font-light leading-relaxed">{point.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-serif text-2xl text-brand-600 italic">
            "{PAIN_POINTS.transition}"
          </p>
        </div>

      </div>
    </section>
  );
};

export default PainPoints;