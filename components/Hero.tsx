import React from 'react';
import { Button } from './Button';
import { ArrowRight, MessageCircle } from 'lucide-react';

interface HeroProps {
  badge?: string;
  titulo?: string;
  tituloItalico?: string;
  textoApoio?: string;
}

export const Hero: React.FC<HeroProps> = ({ 
  badge = "Psicologia & Neuropsicologia", 
  titulo = "Terapia Cognitivo", 
  tituloItalico = "Comportamental", 
  textoApoio = "Equilíbrio emocional e desenvolvimento para crianças, adolescentes e jovens adultos. Um acompanhamento pautado na ética e na excelência." 
}) => {
  const whatsappLink = "https://api.whatsapp.com/send/?phone=5519996682190&text=Ol%C3%A1+vim+do+site%2C+Gostaria+de+agendar+uma+consulta+particular%21&type=phone_number&app_absent=0";

  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen flex flex-col lg:flex-row lg:items-center overflow-hidden bg-white pt-20 lg:pt-0">

      {/* Background Image (DESKTOP) */}
      <div className="absolute top-0 right-0 w-full lg:w-[60%] h-full z-0 pointer-events-none hidden lg:block">
        <div className="relative w-full h-full">
          <img
            src="/hero-desktop.webp"
            alt="Psicóloga Bruna Kelly Magalhães"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-y-0 left-0 w-2/3 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/40 to-transparent"></div>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/40 to-transparent"></div>
        </div>
      </div>

      {/* Hero Image (MOBILE/TABLET) */}
      <div className="relative w-full h-[50vh] min-h-[400px] lg:hidden">
        <img
          src="/hero-mobile.jpg"
          alt="Clínica Tríade"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradients to improve logo readability and blend with content */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white via-white/40 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent"></div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-6 md:px-12 relative z-10 lg:py-0 pb-20 mt-[-3rem] lg:mt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Content Container */}
          <div className="relative z-10">
            {/* Badge */}
            {badge && (
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white border border-gray-100 shadow-sm mb-6 animate-fade-in text-left">
                <span className="w-2 h-2 rounded-full bg-accent"></span>
                <span className="text-[11px] font-bold tracking-[0.1em] uppercase text-primary/60">
                  {badge}
                </span>
              </div>
            )}

            {/* Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.15] mb-8 text-primary">
              {titulo && <span className="block font-medium">{titulo}</span>}
              {tituloItalico && <span className="block font-medium italic text-primary font-playfair-display">{tituloItalico}</span>}
            </h1>

            {/* Subtext */}
            {textoApoio && (
              <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg font-light" dangerouslySetInnerHTML={{ __html: textoApoio.replace(/\n/g, '<br />') }}></p>
            )}

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="whatsapp" onClick={() => window.open(whatsappLink, '_blank')} className="shadow-accent/20">
                Agendar Atendimento <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button variant="white" onClick={() => document.getElementById('especialidades')?.scrollIntoView({ behavior: 'smooth' })}>
                Conhecer Especialidades
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={() => window.open(whatsappLink, '_blank')}
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-xl hover:bg-[#20ba5a] hover:scale-110 transition-all duration-300"
        >
          <MessageCircle size={28} />
        </button>
      </div>
    </section>
  );
};