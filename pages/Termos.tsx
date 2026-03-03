import React from 'react';
import { Section } from '../components/Section';
import { FileText, CheckCircle2, AlertCircle, Scale, ShieldCheck, Info } from 'lucide-react';

const Termos: React.FC = () => {
    return (
        <div className="pt-24 lg:pt-32 pb-20">
            <Section className="bg-white">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16 px-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl text-accent mb-6">
                            <FileText size={32} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 leading-tight">
                            Termos de Uso
                        </h1>
                        <p className="text-gray-500 font-light italic">
                            Última atualização: 16 de fevereiro de 2026
                        </p>
                    </div>

                    {/* Intro */}
                    <div className="bg-[#F9F9FB] p-8 md:p-12 rounded-[2.5rem] border border-gray-100 mb-12 shadow-sm">
                        <p className="text-gray-600 leading-relaxed text-lg font-light text-center">
                            Estes Termos regulam o uso do site da **Psicóloga Bruna Kelly Magalhães**. Ao acessar esta plataforma, você concorda com as diretrizes aqui estabelecidas.
                        </p>
                    </div>

                    {/* Content Sections */}
                    <div className="space-y-12">

                        {/* 1. Finalidade do site */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">1</span>
                                Finalidade do site
                            </h2>
                            <div className="pl-11 space-y-6">
                                <p className="text-gray-600 font-light">
                                    O site tem caráter informativo e institucional, apresentando:
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    {[
                                        { icon: ShieldCheck, text: "Serviços de Psicologia e Neuropsicologia" },
                                        { icon: Info, text: "Informações sobre Terapia Cognitivo-Comportamental" },
                                        { icon: CheckCircle2, text: "Formas de contato e agendamento" }
                                    ].map((item, i) => (
                                        <div key={i} className="p-5 bg-[#F9F9FB] rounded-2xl border border-gray-100 flex flex-col items-center text-center gap-3">
                                            <div className="text-accent">
                                                <item.icon size={24} />
                                            </div>
                                            <p className="text-xs font-bold text-primary leading-tight">{item.text}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10">
                                    <AlertCircle size={20} className="text-primary mt-0.5 shrink-0" />
                                    <p className="text-sm text-primary font-medium italic">
                                        O conteúdo apresentado não substitui uma avaliação psicológica individualizada realizada por profissional qualificado.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 2. Uso adequado */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">2</span>
                                Uso adequado
                            </h2>
                            <div className="pl-11">
                                <p className="text-gray-600 font-light mb-6">O usuário compromete-se a:</p>
                                <div className="space-y-4">
                                    {[
                                        "Fornecer informações verdadeiras e atualizadas",
                                        "Não utilizar o site para fins ilícitos ou abusivos",
                                        "Não praticar atos que prejudiquem o funcionamento ou a segurança da plataforma"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded-xl shadow-sm">
                                            <div className="w-2 h-2 bg-accent rounded-full shrink-0"></div>
                                            <p className="text-sm font-medium text-gray-700">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* 3. Propriedade intelectual */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">3</span>
                                Propriedade intelectual
                            </h2>
                            <div className="pl-11">
                                <p className="text-gray-600 leading-relaxed font-light">
                                    Todo o conteúdo do site, incluindo **textos, identidade visual, estrutura, marca e materiais informativos**, é protegido por direitos autorais e de propriedade intelectual. A reprodução, total ou parcial, sem autorização prévia por escrito é estritamente proibida.
                                </p>
                            </div>
                        </section>

                        {/* 4. Limitação de responsabilidade */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">4</span>
                                Limitação de responsabilidade
                            </h2>
                            <div className="pl-11">
                                <p className="text-gray-600 leading-relaxed font-light">
                                    Embora busquemos manter a plataforma sempre funcional, este site não garante disponibilidade contínua e ininterrupta, podendo sofrer atualizações automáticas ou interrupções para manutenções técnicas sem aviso prévio.
                                </p>
                            </div>
                        </section>

                        {/* 5. Atendimento psicológico */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">5</span>
                                Atendimento psicológico
                            </h2>
                            <div className="pl-11 space-y-4">
                                <div className="bg-accent/5 p-6 rounded-2xl border border-accent/10">
                                    <p className="text-primary font-medium leading-relaxed">
                                        É importante ressaltar que o envio de formulários ou mensagens de contato **não caracteriza** o início de um vínculo terapêutico.
                                    </p>
                                    <p className="text-gray-600 text-sm mt-4 font-light">
                                        O vínculo profissional e ético é estabelecido exclusivamente após o agendamento formal e a realização da primeira sessão de atendimento.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* 6. Foro */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">6</span>
                                Foro
                            </h2>
                            <div className="pl-11">
                                <div className="flex items-center gap-3 text-gray-600 bg-[#F9F9FB] p-5 rounded-xl border border-gray-100">
                                    <Scale size={20} className="text-accent" />
                                    <p className="text-sm font-medium">
                                        Para dirimir eventuais conflitos decorrentes destes Termos, fica eleito o foro da comarca de **Americana/SP**.
                                    </p>
                                </div>
                            </div>
                        </section>

                    </div>

                    {/* Contact CTA */}
                    <div className="mt-20 p-10 bg-primary rounded-[3rem] text-center shadow-xl">
                        <h3 className="text-xl font-serif font-bold text-white mb-4">Dúvidas sobre os Termos?</h3>
                        <p className="text-white/70 font-light mb-8 max-w-md mx-auto">Para qualquer esclarecimento adicional sobre como operamos nossa plataforma, sinta-se à vontade para entrar em contato.</p>
                        <a
                            href="mailto:brunamagalhaes.psi@gmail.com"
                            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-accent-hover transition-all shadow-lg"
                        >
                            Falar com o Suporte
                        </a>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Termos;
