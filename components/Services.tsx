import React, { useState, useEffect } from 'react';
import { Section } from './Section';
import { ServiceItem } from '../types';
import { Brain, Heart, FileText, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ServicesProps {
  titulo?: string;
  subtitulo?: string;
  descricao?: string;
  servicosData?: ServiceItem[];
}

export const Services: React.FC<ServicesProps> = ({
  titulo = "Nossas Especialidades",
  subtitulo = "O que oferecemos",
  descricao = "Oferecemos um atendimento completo e integrado, focado nas necessidades específicas de cada fase do desenvolvimento.",
  servicosData = []
}) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const navigate = useNavigate();

  // Se não vier dados do WP, usamos o fallback
  const servicesList = servicosData.length > 0 ? servicosData : [
    {
      id: 'psicoterapia',
      title: 'Psicoterapia para crianças e adolescentes',
      description: 'Atendimento psicológico direcionado ao desenvolvimento emocional de crianças, adolescentes e jovens adultos por meio da TCC.',
      icon: Heart,
      image: '/psicoterapia.webp',
      link: '/terapiainfantil',
      content: {
        mainText: 'A psicoterapia infantil com ênfase em Terapia Cognitivo-Comportamental (TCC) é uma abordagem estruturada, científica e adaptada à linguagem da criança. Por meio de técnicas lúdicas, histórias, jogos e atividades práticas, a TCC ajuda a criança a entender seus pensamentos, emoções e comportamentos — e a desenvolver novas formas de lidar com as situações do dia a dia.',
        sections: [] // Fallback simplificado para o exemplo
      }
    },
    {
      id: 'avaliacao-psicologica',
      title: 'Avaliação Psicológica',
      description: 'Processo técnico e científico para compreender o funcionamento psíquico e emocional através de testes e observações.',
      icon: Brain,
      image: '/avaliacao-psicologica.webp',
      content: {
        mainText: 'A avaliação psicológica é aplicada em diferentes contextos, visando identificar potencialidades e dificuldades do indivíduo para orientar o melhor encaminhamento profissional ou clínico.',
        sections: []
      }
    },
    {
      id: 'avaliacao-neuro',
      title: 'Avaliação Neuropsicológica',
      description: 'Investigação da relação entre o cérebro e o comportamento através de testes padronizados para identificar funções cognitivas.',
      icon: FileText,
      image: '/avaliacao-neuropsicologica.webp',
      content: {
        mainText: 'A avaliação neuropsicológica investiga funções como memória, atenção, linguagem e funções executivas, auxiliando no diagnóstico de transtornos do desenvolvimento e neurodegenerativos.',
        sections: []
      }
    }
  ];


  // Lock scroll when modal is open
  useEffect(() => {
    if (selectedService) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedService]);

  const handleServiceClick = (service: ServiceItem) => {
    if (service.link) {
      navigate(service.link);
    } else {
      setSelectedService(service);
    }
  };

  return (
    <Section id="especialidades" className="bg-white">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">{subtitulo}</h2>
        <h3 className="text-4xl font-serif font-bold text-primary mb-4">{titulo}</h3>
        <p className="text-gray-500">
          {descricao}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {servicesList.map((service : ServiceItem) => (
          <div
            key={service.id}
            className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full cursor-pointer"
            onClick={() => handleServiceClick(service)}
          >
            {/* Image Header */}
            <div className="h-48 overflow-hidden relative">
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors z-10"></div>
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 right-4 z-20 bg-white p-3 rounded-full shadow-md text-primary">
                {service.icon && React.createElement(service.icon, { size: 24 })}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col flex-grow">
              <h4 className="text-2xl font-serif font-bold text-primary mb-4 group-hover:text-accent transition-colors leading-tight">
                {service.title}
              </h4>
              <p className="text-gray-600 leading-relaxed mb-6 flex-grow text-sm">
                {service.description}
              </p>
              <button
                className="inline-flex items-center text-primary font-bold text-sm uppercase tracking-wide group-hover:gap-2 transition-all text-left"
              >
                Saiba Mais <ArrowRight size={16} className="ml-1" />
              </button>
            </div>

            {/* Bottom Accent Line */}
            <div className="h-1 bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 lg:p-8">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-primary/40 backdrop-blur-sm animate-fade-in"
            onClick={() => setSelectedService(null)}
          ></div>

          {/* Modal Content */}
          <div className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col animate-scale-in">
            {/* Header Image */}
            <div className="relative h-48 md:h-64 shrink-0">
              <img src={selectedService.image} alt={selectedService.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent"></div>
              <button
                onClick={(e) => { e.stopPropagation(); setSelectedService(null); }}
                className="absolute top-6 right-6 p-2 bg-white/90 backdrop-blur-md rounded-full text-primary hover:bg-accent hover:text-white transition-all shadow-lg z-20"
              >
                <X size={24} />
              </button>
              <div className="absolute bottom-0 left-0 p-8 md:p-12">
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
                  Especialidade
                </span>
                <h3 className="text-2xl md:text-4xl font-serif font-bold text-primary leading-tight">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="p-8 md:p-12 overflow-y-auto flex-grow custom-scrollbar">
              <div className="max-w-3xl">
                <p className="text-lg md:text-xl text-primary/80 font-light leading-relaxed mb-10 whitespace-pre-wrap">
                  {selectedService.content?.mainText}
                </p>

                <div className="space-y-12">
                  {selectedService.content?.sections.map((section, idx) => (
                    <div key={idx} className="relative pl-8 border-l-2 border-accent/20">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-accent"></div>
                      </div>
                      <h4 className="text-xl font-bold text-primary mb-4">{section.title}</h4>
                      <p className="text-gray-600 leading-relaxed whitespace-pre-wrap font-light">
                        {section.text}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-2 text-accent">
                    <CheckCircle2 size={20} />
                    <span className="text-sm font-bold uppercase tracking-widest">Atendimento Ético & Profissional</span>
                  </div>
                  <button
                    onClick={() => {
                      window.open('https://api.whatsapp.com/send/?phone=5519996682190&text=Ol%C3%A1+vim+do+site%2C+Gostaria+de+agendar+uma+consulta+particular%21&type=phone_number&app_absent=0', '_blank');
                      setSelectedService(null);
                    }}
                    className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#20ba5a] transition-all shadow-lg hover:shadow-[#25D366]/20 whitespace-nowrap"
                  >
                    Agendar Agora
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
};