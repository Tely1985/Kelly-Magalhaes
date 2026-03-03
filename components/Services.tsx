import React, { useState, useEffect } from 'react';
import { Section } from './Section';
import { ServiceItem } from '../types';
import { Brain, Heart, FileText, ArrowRight, X, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const services: ServiceItem[] = [
  {
    id: 'psicoterapia',
    title: 'Psicoterapia para crianças e adolescentes',
    description: 'Atendimento direcionado ao desenvolvimento emocional e fortalecimento de vínculos em cada fase do desenvolvimento.',
    icon: Heart,
    image: '/psicoterapia.webp',
    link: '/terapiainfantil',
    content: {
      mainText: 'Atendimento psicológico direcionado a crianças e adolescentes, com foco no desenvolvimento emocional, fortalecimento de vínculos, manejo de comportamentos, apoio em dificuldades escolares e promoção de saúde mental em cada fase do desenvolvimento.\n\nO processo terapêutico considera o contexto familiar, social e escolar, respeitando a individualidade de cada criança ou adolescente, utilizando estratégias adequadas à idade para favorecer a expressão emocional, o autoconhecimento e o enfrentamento dos desafios do dia a dia.',
      sections: [
        {
          title: 'Como funciona a terapia infantil?',
          text: 'A terapia com crianças acontece de forma lúdica e adequada à faixa etária, utilizando brincadeiras, jogos, desenhos e histórias como meios de expressão emocional e comunicação. Esses recursos permitem que a criança expresse sentimentos, medos e dificuldades de maneira natural, respeitando seu ritmo e seu desenvolvimento.\n\nO processo terapêutico busca compreender o comportamento da criança em seus diferentes contextos, como família, escola e convivência social. Quando necessário, os responsáveis participam de orientações pontuais, contribuindo para o fortalecimento do vínculo.'
        },
        {
          title: 'A importância da terapia na infância',
          text: 'A terapia na infância contribui para o desenvolvimento emocional saudável, auxiliando a criança a reconhecer, expressar e compreender seus sentimentos de forma adequada à sua idade. Esse acompanhamento favorece a construção da autoestima, o fortalecimento de habilidades sociais e a prevenção de dificuldades emocionais que podem se intensificar.'
        }
      ]
    }
  },
  {
    id: 'avaliacao-psicologica',
    title: 'Avaliação Psicológica',
    description: 'Processo técnico e científico para compreender o funcionamento emocional e cognitivo em diferentes contextos.',
    icon: Brain,
    image: '/avaliacao-psicologica.webp',
    content: {
      mainText: 'A avaliação psicológica é aplicada em diferentes contextos, como clínico, escolar, profissional e no trânsito, contribuindo para decisões mais seguras e fundamentadas.\n\nEla auxilia na identificação de dificuldades emocionais, cognitivas e comportamentais, apoia escolhas de carreira, processos de habilitação, acompanhamento do desenvolvimento e o direcionamento de intervenções, além de orientar famílias e outros profissionais envolvidos.',
      sections: [
        {
          title: 'O que é avaliação psicológica?',
          text: 'A avaliação psicológica é um processo técnico e científico utilizado para compreender o funcionamento emocional, cognitivo e comportamental de uma pessoa. Ela envolve a coleta de informações por meio de entrevistas, observações e aplicação de testes psicológicos validados.\n\nO objetivo é auxiliar na compreensão das demandas apresentadas, no diagnóstico e no direcionamento de intervenções. Esse processo é conduzido de forma ética, respeitando a individualidade e o contexto de cada pessoa avaliada.'
        }
      ]
    }
  },
  {
    id: 'avaliacao-neuro',
    title: 'Avaliação Neuropsicológica',
    description: 'Investigação da relação entre o cérebro e o comportamento através de testes padronizados.',
    icon: FileText,
    image: '/avaliacao-neuropsicologica.webp',
    content: {
      mainText: 'A avaliação neuropsicológica é aplicada em contextos clínicos, educacionais e de reabilitação, contribuindo para a compreensão do funcionamento cognitivo ao longo do desenvolvimento e da vida adulta.\n\nEla auxilia na investigação de atenção, memória, linguagem, funções executivas e aprendizagem, apoia diagnósticos, planejamento de intervenções, processos de reabilitação e orientações para família, escola e outros profissionais.',
      sections: [
        {
          title: 'O que é Avaliação Neuropsicológica',
          text: 'A avaliação neuropsicológica é um processo clínico que investiga a relação entre o funcionamento do cérebro e o comportamento. Ela utiliza entrevistas e testes padronizados para analisar habilidades como atenção, memória, linguagem e funções executivas.'
        },
        {
          title: 'Quando realizar avaliação neuropsicológica',
          text: 'É indicada quando há dificuldades de atenção, memória, aprendizagem, mudanças de comportamento ou suspeitas de alterações cognitivas. Traz benefícios ao possibilitar uma compreensão detalhada das habilidades e dificuldades, contribuindo para diagnósticos mais precisos e planejamento de intervenções.'
        }
      ]
    }
  }
];

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const navigate = useNavigate();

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
        <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">O que oferecemos</h2>
        <h3 className="text-4xl font-serif font-bold text-primary mb-4">Nossas Especialidades</h3>
        <p className="text-gray-500">
          Oferecemos um atendimento completo e integrado, focado nas necessidades específicas de cada fase do desenvolvimento.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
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
                <service.icon size={24} />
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