import React, { useState } from 'react';
import { Section } from './Section';
import { FaqItem } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqData: FaqItem[] = [
  {
    question: "O que é a psicoterapia?",
    answer: "Psicoterapia é um processo de cuidado emocional conduzido por um psicólogo, onde a pessoa pode falar livremente sobre seus sentimentos, pensamentos e dificuldades. Por meio do diálogo, escuta acolhedora e técnicas específicas, a terapia ajuda no autoconhecimento, na superação de conflitos e no desenvolvimento de uma vida mais equilibrada e saudável."
  },
  {
    question: "Como a psicoterapia me ajuda?",
    answer: "A psicoterapia pode te ajudar a entender melhor seus sentimentos, lidar com ansiedade, estresse ou tristeza, melhorar seus relacionamentos, fortalecer sua autoestima e encontrar novas formas de enfrentar os desafios da vida. É um espaço de escuta, acolhimento e transformação pessoal."
  },
  {
    question: "Preciso fazer terapia?",
    answer: "Você pode precisar de terapia se estiver se sentindo sobrecarregado, ansioso, triste com frequência, com dificuldades nos relacionamentos, enfrentando mudanças importantes ou simplesmente buscando se conhecer melhor. Se algo está afetando seu bem-estar, a terapia pode ajudar."
  },
  {
    question: "A terapia é confidencial?",
    answer: "Sim, a terapia é um processo totalmente confidencial. Tudo o que você compartilha nas sessões é protegido por sigilo profissional, garantindo um espaço seguro e respeitoso para você se expressar livremente."
  },
  {
    question: "Quanto tempo dura o tratamento psicológico?",
    answer: "O número de sessões varia de acordo com a necessidade de cada pessoa; geralmente, as primeiras consultas servem para compreender a demanda, alinhar objetivos e definir o plano terapêutico, e a continuidade do tratamento depende da evolução e das necessidades individuais."
  },
  {
    question: "Quanto tempo dura cada sessão?",
    answer: "Cada sessão de terapia dura 50 minutos. Esse tempo é ideal para que você possa falar com calma, refletir e trabalhar as questões com o psicólogo de forma cuidadosa e produtiva."
  }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section id="faq" className="bg-[#F9F9FB]">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest uppercase text-accent mb-3 block">Tira-Dúvidas</span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">Perguntas Frequentes</h2>
        </div>

        <div className="space-y-5">
          {faqData.map((item, index) => {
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