import React from 'react';
import { Instagram, MessageCircle, MapPin, Phone, Mail, Globe, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary-dark text-white pt-10 pb-10">
      <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand & Sobre */}
          <div className="lg:col-span-1">
            <img src="/logo-triade-footer.webp" alt="Tríade Logo" className="h-20 w-auto mb-6" />
            <h4 className="text-lg font-serif font-bold mb-4 text-accent/90">Sobre Bruna Kelly</h4>
            <p className="text-gray-300 text-sm leading-relaxed font-light">
              Psicóloga e Neuropsicóloga, com atuação em avaliação psicológica e neuropsicológica, clínica e saúde mental no trabalho. Na prática clínica, utiliza a Terapia Cognitivo-Comportamental (TCC), promovendo autoconhecimento, equilíbrio emocional e desenvolvimento pessoal.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="https://www.instagram.com/psicobrunamagalhaes" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-accent transition-all duration-300 border border-white/10">
                <Instagram size={18} />
              </a>
              <a href="https://api.whatsapp.com/send/?phone=5519996682190&text=Ol%C3%A1+vim+do+site%2C+Gostaria+de+agendar+uma+consulta+particular%21&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-full hover:bg-accent transition-all duration-300 border border-white/10">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Navegação */}
          <div className="md:pl-8">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-accent/90">Navegação</h4>
            <nav className="flex flex-col gap-4">
              <Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> Home
              </Link>
              <a href="/#sobre" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> Sobre
              </a>
              <a href="/#especialidades" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> Especialidades
              </a>
              <div className="pl-4 flex flex-col gap-2 border-l border-white/5">
                <span className="text-[11px] text-gray-500 uppercase tracking-tighter">Psicoterapia Infantil</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-tighter">Avaliação Psicológica</span>
                <span className="text-[11px] text-gray-500 uppercase tracking-tighter">Neuropsicologia</span>
              </div>
            </nav>
          </div>

          {/* Contato */}
          <div className="md:pl-8 lg:col-span-1.5 min-w-fit">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-accent/90">Contato</h4>
            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group">
                <Mail size={18} className="text-accent shrink-0" />
                <span className="text-sm md:whitespace-nowrap">brunamagalhaes.psi@gmail.com</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group">
                <Phone size={18} className="text-accent shrink-0" />
                <span className="text-sm">+55 19 99668-2190</span>
              </div>
              <div className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group">
                <MapPin size={18} className="text-accent mt-1 shrink-0" />
                <span className="text-sm leading-relaxed">
                  Rua Achiles Zanaga, 57,<br />Americana, SP
                </span>
              </div>
            </div>
          </div>

          {/* Institucional / Legal */}
          <div className="md:pl-8 lg:col-span-0.5">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-accent/90">Institucional</h4>
            <nav className="flex flex-col gap-4">
              <Link to="/privacidade" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> Políticas de Privacidade
              </Link>
              <Link to="/termos" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" /> Termos de Uso
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-[12px] text-gray-500 font-light">
            © {new Date().getFullYear()} Bruna Kelly Magalhães. Todos os direitos reservados.
          </p>
          <p className="text-[10px] text-gray-600 uppercase tracking-[0.2em]">
            Psicologia & Neuropsicologia
          </p>
        </div>
      </div>
    </footer>
  );
};