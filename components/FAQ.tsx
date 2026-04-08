import React, { useState } from 'react';
import { Section } from './Section';
import { FaqItem } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQProps {
  titulo?: string;
  subtitulo?: string;
  faqData?: FaqItem[];
}

export const FAQ: React.FC<FAQProps> = ({ 
  titulo = "Perguntas Frequentes", 
  subtitulo = "Tira-Dúvidas", 
  faqData = [] 
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Fallback caso não venham dados
  const faqs = faqData.length > 0 ? faqData : [
    {
      question: "Como saber se meu filho precisa de terapia?",
      answer: "Mudanças bruscas de comportamento, isolamento, queda no rendimento escolar, irritabilidade excessiva, medos intensos ou sinais de ansiedade são indicativos importantes. Se você percebe que o sofrimento emocional está interferindo na rotina ou no desenvolvimento da criança, a avaliação de um profissional é recomendada."
    },
    {
      question: "Como funciona a primeira sessão?",
      answer: "Geralmente, a primeira sessão é realizada apenas com os pais ou responsáveis (anamnese). É o momento de entender a história da criança, as dificuldades percebidas e as expectativas da família, para que possamos traçar o melhor plano terapêutico."
    },
    {
      question: "Os pais participam das sessões?",
      answer: "Sim, de forma periódica. No atendimento infantil, os pais são fundamentais. Além das sessões individuais com a criança, realizamos sessões de orientação parental para alinhar estratégias e fortalecer os vínculos familiares."
    },
    {
      question: "Como a TCC ajuda crianças e adolescentes?",
      answer: "A Terapia Cognitivo-Comportamental utiliza técnicas lúdicas e práticas para ajudar a criança a identificar emoções, transformar pensamentos que causam sofrimento e desenvolver novos comportamentos e habilidades para lidar com desafios."
    },
    {
      question: "Quanto tempo dura o tratamento?",
      answer: "Não há um tempo pré-definido, pois cada criança tem seu ritmo de desenvolvimento e cada demanda possui uma complexidade. O acompanhamento é revisado periodicamente junto aos responsáveis."
    },
    {
      question: "A partir de qual idade é feito o atendimento?",
      answer: "Atendo crianças a partir dos 6 anos de idade, adolescentes e jovens adultos até os 25 anos, adaptando a linguagem e as técnicas para cada fase do desenvolvimento."
    }
  ];


  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" className="bg-[#F9F9FB]">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-accent mb-3 block">{subtitulo}</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">{titulo}</h2>
        </div>

        <div className="space-y-5">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-3xl transition-all duration-300 border ${isOpen
                  ? 'shadow-xl border-primary/5 scale-[1.02]'
                  : 'shadow-sm hover:shadow-md border-gray-100 hover:border-primary/10'
                  }`}
              >
                <button
                  className="w-full px-8 py-6 text-left flex justify-between items-center focus:outline-none gap-4 group"
                  onClick={() => toggleFaq(index)}
                >
                  <span className={`text-lg font-bold ${isOpen ? 'text-accent' : 'text-primary group-hover:text-primary/80'}`}>
                    {item.question}
                  </span>

                  <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${isOpen ? 'bg-accent text-white' : 'bg-gray-50 text-primary/60 group-hover:bg-gray-100'
                    }`}>
                    {isOpen ? (
                      <ChevronUp size={20} />
                    ) : (
                      <ChevronDown size={20} />
                    )}
                  </div>
                </button>
                <div
                  className={`px-8 transition-all duration-500 ease-in-out overflow-hidden ${isOpen ? 'max-h-[500px] opacity-100 pb-8' : 'max-h-0 opacity-0'
                    }`}
                >
                  <p className="text-gray-600 leading-relaxed text-base md:text-lg font-light">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};