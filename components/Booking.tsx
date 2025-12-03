import React from 'react';
import { WHATSAPP_URL } from '../constants';
import Button from './Button';
import { MessageCircle } from 'lucide-react';

const Booking: React.FC = () => {
  return (
    <section id="agendamento" className="py-20 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-900 mb-6">
            Agende seu horário agora
          </h2>
          <p className="text-stone-600 font-light max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
            Dê o primeiro passo para o seu equilíbrio emocional. Clique no botão abaixo para falar comigo no WhatsApp e agendar sua sessão gratuita.
          </p>
          
          <div className="flex justify-center">
            <Button 
              href={WHATSAPP_URL} 
              variant="primary" 
              className="!px-10 !py-5 text-lg shadow-xl hover:scale-105 transition-transform"
            >
              <MessageCircle className="mr-3 w-6 h-6" />
              Agendar no WhatsApp
            </Button>
          </div>
          
          <p className="mt-6 text-sm text-stone-500 font-light">
            Atendimento 100% online e seguro.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Booking;