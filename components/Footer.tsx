import React from 'react';
import { BRAND_NAME, FOOTER_CONTACT } from '../constants';
import { Instagram, Mail } from 'lucide-react';
import Button from './Button';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-brand-100 py-16 pb-28 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="max-w-2xl mx-auto mb-12">
          <h3 className="font-serif text-3xl md:text-4xl text-white mb-6">
            Comece a cuidar de você hoje mesmo.
          </h3>
          <div className="flex justify-center">
            <Button variant="white" href="#agendamento" className="text-brand-900 font-semibold">
              Agendar 1ª Sessão Grátis
            </Button>
          </div>
        </div>

        <div className="border-t border-brand-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="font-serif text-xl text-white tracking-wide">
            {BRAND_NAME}
          </div>

          <div className="flex items-center gap-6">
            <a href={`mailto:${FOOTER_CONTACT.email}`} className="hover:text-white transition-colors flex items-center gap-2">
              <Mail size={18} />
              <span className="text-sm">{FOOTER_CONTACT.email}</span>
            </a>
            <a href="#" className="hover:text-white transition-colors flex items-center gap-2">
              <Instagram size={18} />
              <span className="text-sm">{FOOTER_CONTACT.instagram}</span>
            </a>
          </div>

          <div className="text-sm text-brand-400">
            © {currentYear} Fernanda Zotti | Terapeuta Cristã e Psicanalista.
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;