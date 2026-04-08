import React from 'react';
import { Section } from './Section';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { Button } from './Button';

interface LocationProps {
  variant?: 'default' | 'transparent';
  titulo?: string;
  subtitulo?: string;
  endereco?: string;
  telefone?: string;
  whatsappLink?: string;
  email?: string;
  instagram?: string;
}

export const Location: React.FC<LocationProps> = ({ 
  variant = 'default',
  titulo = "Local de Atendimento",
  subtitulo = "Onde Estamos",
  endereco = "Rua Achiles Zanaga, 57<br />Americana, SP",
  telefone = "+55 19 99668-2190",
  whatsappLink = "https://wa.me/5519996682190?text=Ol%C3%A1%2C%20Gostaria%20de%20agendar%20uma%20consulta%20Psic%C3%B3loga%20Particular",
  email = "brunamagalhaes.psi@gmail.com",
  instagram = "https://www.instagram.com/psicobrunamagalhaes"
}) => {
  const content = (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
      {/* Info */}
      <div className="flex flex-col justify-center">
        <h2 className="text-accent font-bold tracking-widest uppercase mb-2 text-sm">{subtitulo}</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-bold mb-8">{titulo}</h3>

        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="bg-white/10 p-3 rounded-full">
              <MapPin className="text-accent" size={24} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">Endereço Presencial</h4>
              <p className="text-gray-300" dangerouslySetInnerHTML={{ __html: endereco.replace(/\n/g, '<br />') }}></p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-white/10 p-3 rounded-full">
              <Phone className="text-accent" size={24} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">Contato</h4>
              <p className="text-gray-300">{telefone}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-white/10 p-3 rounded-full">
              <Mail className="text-accent" size={24} />
            </div>
            <div>
              <h4 className="text-xl font-bold mb-1">Email</h4>
              <p className="text-gray-300">{email}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-4">
          <Button
            variant="whatsapp"
            className="w-full sm:w-auto"
            onClick={() => window.open(whatsappLink, '_blank')}
          >
            Agendar consulta
          </Button>
          <Button
            variant="instagram"
            className="w-full sm:w-auto"
            onClick={() => window.open(instagram, '_blank')}
          >
            <Instagram className="mr-2" size={18} />
            Siga no Instagram
          </Button>
        </div>
      </div>

      {/* Gallery/Map */}
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <img
            src="/consultorio1.webp"
            alt="Recepção da Clínica"
            className="rounded-2xl h-48 w-full object-cover shadow-lg opacity-90 hover:opacity-100 transition-opacity"
          />
          <img
            src="/consultorio2.webp"
            alt="Sala de Atendimento"
            className="rounded-2xl h-48 w-full object-cover shadow-lg opacity-90 hover:opacity-100 transition-opacity"
          />
        </div>
        {/* Mock Map */}
        <div className="w-full h-64 bg-gray-200 rounded-2xl overflow-hidden shadow-lg relative group">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.356789123456!2d-47.330000!3d-22.740000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDQ0JzI0LjAiUyA0N8KwMTknNDguMCJX!5e0!3m2!1spt-BR!2sbr!4v1600000000000!5m2!1spt-BR!2sbr"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            className="filter grayscale group-hover:grayscale-0 transition-all duration-500"
          ></iframe>
        </div>
      </div>
    </div>
  );

  if (variant === 'transparent') {
    return content;
  }

  return (
    <Section id="local" className="bg-primary text-white">
      {content}
    </Section>
  );
};