import React from 'react';
import { Section } from './Section';
import { Star, CheckCircle2 } from 'lucide-react';

interface AboutProps {
  titulo?: string;
  nome?: string;
  texto?: string;
  selo?: string;
  features?: string | string[];
}

export const About: React.FC<AboutProps> = ({
  titulo = "Apresentação",
  nome = "Bruna Kelly Magalhães",
  texto = 'Sou Psicóloga e Neuropsicóloga com <strong className="font-semibold text-primary">13 anos de atuação clínica</strong>. Meu foco é proporcionar um ambiente seguro e ferramentas práticas para o enfrentamento de desafios emocionais e cognitivos.<br/><br/>A <strong className="font-semibold text-primary">Terapia Cognitivo-Comportamental (TCC)</strong> é a base do meu trabalho, permitindo uma intervenção estruturada e eficiente em casos de ansiedade, dificuldades escolares e fases de transição.',
  selo = "+17 avaliações 5 estrelas de clientes no Google.",
  features = "Especialista em TCC\nNeuropsicóloga Clínica\nAtendimento de 6 a 25 anos\nSuporte às Famílias"
}) => {
  // Converte features (que pode ser string ou array) em um array limpo.
  let featuresList: string[] = [];
  
  if (Array.isArray(features)) {
    featuresList = features;
  } else if (typeof features === 'string') {
    featuresList = features.split('\n').filter(f => f.trim() !== '');
  } else {
    // Fallback absoluto
    featuresList = ["Especialista em TCC", "Neuropsicóloga Clínica", "Atendimento Humanizado"];
  }

  return (
    <Section id="sobre" className="bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        {/* Image Side */}
        <div className="relative order-1">
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl bg-gray-50">
            <img
              src="/dra-kelly-magalhaes.webp"
              alt={nome}
              className="w-full h-auto block hover:scale-105 transition-transform duration-700"
            />
          </div>

          {/* Floating Badge (Mantido conforme solicitado) */}
          <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] max-w-[240px] border border-gray-100 animate-fade-in-up">
            <div className="flex items-center gap-1 text-yellow-400 mb-2">
              {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
            </div>
            <p className="text-sm font-medium text-gray-700 leading-snug">
              "{selo}"
            </p>
          </div>
        </div>

        {/* Text Side */}
        <div className="order-2">
          {titulo && (
            <span className="inline-block text-accent font-bold tracking-[0.2em] uppercase text-xs mb-4">
              {titulo}
            </span>
          )}
          
          {nome && (
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">
              {nome}
            </h2>
          )}

          {texto && (
            <div 
              className="space-y-6 text-gray-600 leading-relaxed text-lg font-light mb-10"
              dangerouslySetInnerHTML={{ __html: texto.replace(/\n/g, '<br/>') }}
            />
          )}

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {featuresList.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-[#F9F9FB] rounded-xl border border-transparent hover:border-accent/20 transition-all duration-300"
              >
                <div className="flex-shrink-0 text-accent">
                  <CheckCircle2 size={20} />
                </div>
                <span className="text-sm font-bold text-primary/80">
                  {feature.replace(/<\/?[bc][rR]\s*\/?>/g, '')}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};