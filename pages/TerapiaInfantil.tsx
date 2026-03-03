import React, { useEffect } from 'react';
import { Section } from '../components/Section';
import { Button } from '../components/Button';
import { Location } from '../components/Location';
import {
    Heart,
    CheckCircle2,
    ArrowRight,
    Star,
    ShieldCheck,
    Clock,
    MapPin,
    Sparkles,
    Users,
    ChevronDown,
    ChevronUp
} from 'lucide-react';

const TerapiaInfantil: React.FC = () => {
    const whatsappLink = "https://api.whatsapp.com/send/?phone=5519996682190&text=Ol%C3%A1+vim+do+site%2C+Gostaria+de+agendar+uma+consulta+particular%21&type=phone_number&app_absent=0";

    return (
        <div>
            {/* 1º BLOCO: HERO */}
            <section id="home" className="relative min-h-screen flex items-center bg-[#F9F9FB] pt-20 pb-24 overflow-hidden">
                <div className="w-full max-w-7xl mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
                        {/* Lado Esquerdo: Conteúdo */}
                        <div className="relative z-10 py-12 lg:py-32">
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/5 border border-accent/10 mb-8 animate-fade-in">
                                <span className="w-2 h-2 rounded-full bg-accent"></span>
                                <span className="text-xs font-bold tracking-widest uppercase text-primary/70">
                                    Terapia Infantil & Adolescente
                                </span>
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-serif leading-[1.1] mb-8 text-primary animate-fade-in">
                                <span className="block font-medium">Psicóloga e</span>
                                <span className="block font-medium">Neuropsicóloga</span>
                                <span className="block font-medium italic text-accent font-playfair-display mt-2">Bruna Kelly Magalhães</span>
                            </h1>

                            <p className="text-lg md:text-xl text-primary/70 font-medium mb-4 tracking-wide animate-fade-in" style={{ animationDelay: '0.1s' }}>
                                Atendimento presencial em Americana SP
                            </p>

                            <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg font-light animate-fade-in" style={{ animationDelay: '0.2s' }}>
                                Equilíbrio emocional e desenvolvimento para crianças, adolescentes e jovens adultos. Um acompanhamento pautado na ética e na excelência.
                            </p>

                            <Button
                                variant="whatsapp"
                                className="px-10 py-5 group animate-fade-in"
                                style={{ animationDelay: '0.3s' }}
                                onClick={() => window.open(whatsappLink, '_blank')}
                            >
                                AGENDAR UMA CONSULTA <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </div>

                        {/* Lado Direito: Bloco de Imagem */}
                        <div className="relative group animate-scale-in">
                            <div className="relative z-10 w-full h-[450px] md:h-[600px] xl:h-[700px] rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white ring-1 ring-black/5">
                                <img
                                    src="/dra-kelly-magalhaes.webp"
                                    alt="Psicóloga Bruna Kelly Magalhães"
                                    className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Elementos Decorativos */}
                            <div className="absolute -z-10 -bottom-8 -right-8 w-full h-full bg-accent/5 rounded-[4rem] blur-2xl"></div>
                            <div className="absolute -z-10 -top-10 -left-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl"></div>

                            {/* Floating Card */}
                            <div className="absolute -bottom-6 -left-6 md:left-[-2rem] z-20 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 hidden sm:block animate-fade-in" style={{ animationDelay: '0.5s' }}>
                                <div className="flex items-center gap-4 mb-2">
                                    <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                                        <ShieldCheck size={20} />
                                    </div>
                                    <span className="text-sm font-bold text-primary">Atendimento Ético</span>
                                </div>
                                <p className="text-xs text-gray-500 font-light">Especialista em TCC e Neuropsicologia</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2º BLOCO: COMO A PSICOTERAPIA PODE TE AJUDAR? */}
            <Section id="ajuda" className="bg-white">
                <div className="max-w-4xl mb-16">
                    <span className="text-xs font-bold tracking-widest uppercase text-accent mb-4 block">Como a psicoterapia pode te ajudar?</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">
                        Ajudando crianças a compreender, sentir e agir de forma mais saudável
                    </h2>
                    <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light">
                        <p>
                            A infância é uma fase de descobertas, aprendizados e também de desafios. Mudanças na rotina, dificuldades escolares, medos, ansiedade, irritabilidade ou problemas de comportamento podem ser sinais de que a criança precisa de apoio emocional especializado.
                        </p>
                        <p>
                            A psicoterapia infantil com ênfase em <strong>Terapia Cognitivo-Comportamental (TCC)</strong> é uma abordagem estruturada, científica e adaptada à linguagem da criança. Por meio de técnicas lúdicas, histórias, jogos e atividades práticas, a TCC ajuda a criança a entender seus pensamentos, emoções e comportamentos — e a desenvolver novas formas de lidar com as situações do dia a dia.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="bg-[#F9F9FB] p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                        <h4 className="text-2xl font-serif font-bold text-primary mb-8">Como a TCC pode ajudar seu filho(a)?</h4>
                        <div className="space-y-6">
                            {[
                                'Desenvolver habilidades para lidar com ansiedade e medos',
                                'Melhorar a autoestima e a autoconfiança',
                                'Aprender a regular emoções como raiva e frustração',
                                'Reduzir comportamentos impulsivos ou agressivos',
                                'Melhorar habilidades sociais e relacionamento com colegas',
                                'Auxiliar em dificuldades escolares e de concentração'
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-start gap-4">
                                    <div className="mt-1 bg-[#25D366]/10 p-1 rounded-full">
                                        <CheckCircle2 className="w-5 h-5 text-[#25D366]" />
                                    </div>
                                    <span className="text-gray-700 font-medium">{item}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-12">
                            <Button
                                variant="whatsapp"
                                fullWidth
                                onClick={() => window.open(whatsappLink, '_blank')}
                            >
                                AGENDAR UMA CONSULTA
                            </Button>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="rounded-[2.5rem] overflow-hidden shadow-2xl skew-y-1">
                            <img src="/psicoterapia.webp" alt="Terapia Cognitivo Comportamental" className="w-full h-auto" />
                        </div>
                        <div className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden lg:block border border-gray-100">
                            <p className="text-primary font-serif italic text-xl mb-2">"Ajudando crianças a compreender, sentir e agir de forma mais saudável."</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* 3º BLOCO: ÁREAS DE ATUAÇÃO */}
            <Section id="areas" className="bg-[#F9F9FB]">
                <div className="max-w-3xl mb-16 mx-auto text-center">
                    <span className="text-xs font-bold tracking-widest uppercase text-accent mb-4 block">Áreas de Atuação</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">Psicologia Infantil com Ênfase em TCC</h2>
                    <p className="text-gray-600 leading-relaxed text-lg font-light">
                        A Terapia Cognitivo-Comportamental (TCC) é uma abordagem baseada em evidências científicas, eficaz no tratamento de diversas demandas emocionais e comportamentais da infância.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {[
                        { title: 'Ansiedade Infantil', desc: 'Tratamento de ansiedade de separação, medos excessivos, fobias, preocupações intensas e sintomas físicos relacionados.' },
                        { title: 'Depressão Infantil', desc: 'Apoio em casos de tristeza persistente, isolamento, baixa autoestima, irritabilidade e perda de interesse em atividades.' },
                        { title: 'Dificuldades Comportamentais', desc: 'Manejo de comportamentos opositores, agressividade, birras frequentes, dificuldades em seguir regras e limites.' },
                        { title: 'TDAH', desc: 'Intervenção em casos de Transtorno de Déficit de Atenção e Hiperatividade, auxiliando na organização, foco e autocontrole.' },
                        { title: 'Dificuldades escolares', desc: 'Apoio emocional relacionado a rendimento escolar, insegurança acadêmica, desmotivação e dificuldades de adaptação.' },
                        { title: 'Habilidades Sociais', desc: 'Desenvolvimento de competências como empatia, comunicação assertiva, resolution de conflitos e fortalecimento da autoestima.' },
                        { title: 'Regulação Emocional', desc: 'Ensino estratégias para identificar, compreender e lidar melhor com emoções como raiva, frustração, medo e tristeza.' },
                        { title: 'Orientação Parental', desc: 'Acompanhamento e orientação aos pais para fortalecer práticas educativas positivas e promover um ambiente saudável.' }
                    ].map((area, idx) => (
                        <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow group">
                            <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all">
                                <Sparkles size={24} />
                            </div>
                            <h4 className="text-xl font-bold text-primary mb-3">{area.title}</h4>
                            <p className="text-gray-500 text-sm leading-relaxed">{area.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button
                        variant="whatsapp"
                        className="px-12"
                        onClick={() => window.open(whatsappLink, '_blank')}
                    >
                        AGENDAR UMA CONSULTA
                    </Button>
                </div>
            </Section>

            {/* 4º BLOCO: PRINCIPAIS BENEFÍCIOS */}
            <Section id="beneficios" className="bg-white">
                <div className="max-w-3xl mb-16 mx-auto text-center">
                    <span className="text-xs font-bold tracking-widest uppercase text-accent mb-4 block">Especialidade</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">Principais Benefícios</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    {[
                        {
                            icon: Heart,
                            title: 'Atendimento Personalizado',
                            desc: 'Com escuta qualificada e técnicas eficazes, seu atendimento é feito de forma única, respeitando sua história e suas necessidades.'
                        },
                        {
                            icon: ShieldCheck,
                            title: 'Ambiente Confortável e Seguro',
                            desc: 'Um ambiente acolhedor, onde você pode se expressar com liberdade e encontrar conforto e tranquilidade durante as sessões.'
                        },
                        {
                            icon: Clock,
                            title: 'Agendamento Online de Fácil Acesso',
                            desc: 'Facilite o cuidado com sua saúde mental através do nosso agendamento online. Atendimentos presenciais realizados com horário previamente marcado para sua conveniência.'
                        }
                    ].map((benefit, idx) => (
                        <div key={idx} className="group flex flex-col items-center">
                            <div className="w-20 h-20 bg-[#F9F9FB] rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all mb-8 shadow-inner">
                                <benefit.icon size={40} />
                            </div>
                            <h4 className="text-2xl font-serif font-bold text-primary mb-4">{benefit.title}</h4>
                            <p className="text-gray-500 leading-relaxed font-light">{benefit.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-20 text-center">
                    <Button
                        variant="whatsapp"
                        className="px-12"
                        onClick={() => window.open(whatsappLink, '_blank')}
                    >
                        AGENDAR UMA CONSULTA
                    </Button>
                </div>
            </Section>

            {/* 5º BLOCO: SOBRE */}
            <Section id="sobre" className="bg-[#F9F9FB] pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-20 items-center">
                    <div className="relative">
                        <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/5]">
                            <img src="/bruna-about.webp" alt="Bruna Kelly Magalhães" className="w-full h-full object-cover" />
                        </div>
                        <div className="absolute -bottom-10 right-10 bg-white p-8 rounded-[2rem] shadow-2xl border border-gray-100 max-w-[280px]">
                            <div className="flex items-center gap-1 text-yellow-400 mb-2">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-sm font-bold text-primary leading-tight">
                                "+17 avaliações 5 estrelas de clientes no Google."
                            </p>
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-bold tracking-widest uppercase text-accent mb-4 block">Apresentação</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">
                            Sobre a Psicóloga<br />
                            <span className="text-accent">Bruna Kelly Magalhães</span>
                        </h2>
                        <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light mb-12">
                            <p>
                                Sou Psicóloga e Neuropsicóloga com <strong className="font-semibold text-primary">13 anos de atuação clínica</strong>. Meu foco é proporcionar um ambiente seguro e ferramentas práticas para o enfrentamento de desafios emocionais e cognitivos.
                            </p>
                            <p>
                                A <strong className="font-semibold text-primary">Terapia Cognitivo-Comportamental (TCC)</strong> é a base do meu trabalho, permitindo uma intervenção estruturada e eficiente em casos de ansiedade, dificuldades escolares e fases de transição.
                            </p>
                        </div>
                        <Button
                            variant="whatsapp"
                            className="px-12"
                            onClick={() => window.open(whatsappLink, '_blank')}
                        >
                            AGENDAR UMA CONSULTA
                        </Button>
                    </div>
                </div>
            </Section>

            {/* 6º BLOCO: DEPOIMENTOS */}
            <Section id="depoimentos" className="bg-white">
                <div className="max-w-3xl mb-16 mx-auto text-center">
                    <span className="text-xs font-bold tracking-widest uppercase text-accent mb-4 block">O que dizem os pacientes</span>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">Depoimentos</h2>
                    <p className="text-gray-500 font-light text-lg">
                        Google Meu Negócio - Confira algumas das avaliações de quem já passou pelo processo conosco.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 px-4 md:px-0">
                    {[
                        { name: "Mariana S.", text: "Excelente profissional! Muito atenciosa e dedicada. Meu filho adora as sessões e temos visto uma evolução incrível no comportamento dele." },
                        { name: "Ricardo F.", text: "A Bruna é uma psicóloga fantástica. Nos ajudou muito com a orientação parental e hoje o ambiente na nossa casa é muito mais harmonioso." },
                        { name: "Ana Paula L.", text: "Super recomendo! Atendimento humano, ético e muito técnico. A abordagem TCC fez toda a diferença para minha filha adolescente." }
                    ].map((depo, idx) => (
                        <div key={idx} className="bg-[#F9F9FB] p-8 rounded-3xl border border-gray-100 italic text-gray-600 relative text-left">
                            <div className="flex items-center gap-1 text-yellow-400 mb-4">
                                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                            </div>
                            <p className="mb-6 leading-relaxed">"{depo.text}"</p>
                            <div className="flex items-center gap-3 not-italic">
                                <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center text-accent font-bold">
                                    {depo.name[0]}
                                </div>
                                <span className="font-bold text-primary">{depo.name}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <Button
                        variant="whatsapp"
                        className="px-12"
                        onClick={() => window.open(whatsappLink, '_blank')}
                    >
                        AGENDAR UMA CONSULTA
                    </Button>
                </div>
            </Section>

            {/* 6.1º BLOCO: FAQ (Perguntas Frequentes) */}
            <Section id="faq" className="bg-[#F9F9FB]">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16 mx-auto">
                        <span className="text-xs font-bold tracking-widest uppercase text-accent mb-4 block">Tira-Dúvidas</span>
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-8 leading-tight">Perguntas Frequentes</h2>
                        <p className="text-gray-500 font-light text-lg">
                            Esclareça as principais dúvidas sobre o processo de psicoterapia infantil e adolescente.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {[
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
                        ].map((faq, idx) => {
                            const [isOpen, setIsOpen] = React.useState(false);
                            return (
                                <div key={idx} className={`bg-white rounded-3xl transition-all duration-300 border ${isOpen ? 'shadow-xl border-accent/20 scale-[1.01]' : 'shadow-sm border-gray-100'}`}>
                                    <button
                                        onClick={() => setIsOpen(!isOpen)}
                                        className="w-full px-8 py-6 text-left flex justify-between items-center gap-4 group"
                                    >
                                        <span className={`text-lg font-bold ${isOpen ? 'text-accent' : 'text-primary'}`}>
                                            {faq.question}
                                        </span>
                                        <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-accent text-white' : 'bg-gray-50 text-primary/40 group-hover:bg-gray-100'}`}>
                                            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </div>
                                    </button>
                                    <div className={`px-8 overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-[500px] pb-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                                        <p className="text-gray-600 leading-relaxed font-light">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Section>

            {/* 7º BLOCO: LOCALIZAÇÃO - UNIDO AO RODAPÉ */}
            <Section id="local" className="bg-primary-dark text-white pb-0">
                <Location variant="transparent" />
            </Section>
        </div>
    );
};

export default TerapiaInfantil;
