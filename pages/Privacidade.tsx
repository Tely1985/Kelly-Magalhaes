import React from 'react';
import { Section } from '../components/Section';
import { Mail, Phone, MapPin, Shield } from 'lucide-react';

const Privacidade: React.FC = () => {
    return (
        <div className="pt-24 lg:pt-32 pb-20">
            <Section className="bg-white">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-16 px-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-accent/10 rounded-2xl text-accent mb-6">
                            <Shield size={32} />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4 leading-tight">
                            Política de Privacidade
                        </h1>
                        <p className="text-gray-500 font-light italic">
                            Última atualização: 16 de fevereiro de 2026
                        </p>
                    </div>

                    {/* Intro */}
                    <div className="bg-[#F9F9FB] p-8 md:p-12 rounded-[2.5rem] border border-gray-100 mb-12 shadow-sm">
                        <p className="text-gray-600 leading-relaxed text-lg font-light">
                            A presente Política de Privacidade descreve como os dados pessoais são coletados, utilizados, armazenados e protegidos no site da **Psicóloga Bruna Kelly Magalhães**, em conformidade com a Lei Geral de Proteção de Dados (LGPD).
                        </p>
                    </div>

                    {/* Content Sections */}
                    <div className="space-y-12">
                        {/* 1. Quem é o controlador */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">1</span>
                                Quem é o controlador dos dados
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-11">
                                <div className="space-y-4">
                                    <div>
                                        <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-1">Controladora</span>
                                        <p className="text-primary font-medium">Bruna Kelly Magalhães</p>
                                    </div>
                                    <div>
                                        <span className="text-xs font-bold uppercase tracking-widest text-accent block mb-1">Atividade</span>
                                        <p className="text-gray-600">Psicologia Clínica e Neuropsicologia</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="flex items-start gap-3">
                                        <MapPin size={18} className="text-accent shrink-0 mt-1" />
                                        <p className="text-sm text-gray-600">Rua Achilles Zanaga, 57 – Americana/SP</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Mail size={18} className="text-accent shrink-0 mt-1" />
                                        <p className="text-sm text-gray-600">brunamagalhaes.psi@gmail.com</p>
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <Phone size={18} className="text-accent shrink-0 mt-1" />
                                        <p className="text-sm text-gray-600">+55 19 99668-2190</p>
                                    </div>
                                </div>
                            </div>
                            <p className="mt-6 text-gray-600 font-light pl-11">
                                A profissional é responsável pelas decisões referentes ao tratamento de dados pessoais coletados por meio deste site.
                            </p>
                        </section>

                        {/* 2. Dados pessoais coletados */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">2</span>
                                Dados pessoais coletados
                            </h2>
                            <div className="pl-11 space-y-6">
                                <p className="text-gray-600 font-light">Os dados podem ser coletados nas seguintes situações:</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="bg-[#F9F9FB] p-6 rounded-2xl border border-gray-100">
                                        <h3 className="font-bold text-primary mb-3 text-sm">2.1. Formulário de contato ou agendamento</h3>
                                        <ul className="text-sm text-gray-600 space-y-2">
                                            <li className="flex items-center gap-2">• Nome completo</li>
                                            <li className="flex items-center gap-2">• Telefone</li>
                                            <li className="flex items-center gap-2">• E-mail</li>
                                            <li className="flex items-center gap-2">• Nome da criança/adolescente</li>
                                            <li className="flex items-center gap-2">• Mensagem voluntária</li>
                                        </ul>
                                    </div>
                                    <div className="bg-[#F9F9FB] p-6 rounded-2xl border border-gray-100">
                                        <h3 className="font-bold text-primary mb-3 text-sm">2.2. Dados de navegação (automáticos)</h3>
                                        <ul className="text-sm text-gray-600 space-y-2">
                                            <li className="flex items-center gap-2">• Endereço IP</li>
                                            <li className="flex items-center gap-2">• Tipo de navegador</li>
                                            <li className="flex items-center gap-2">• Páginas acessadas</li>
                                            <li className="flex items-center gap-2">• Tempo de navegação</li>
                                            <li className="flex items-center gap-2">• Cookies</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 3. Finalidade */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">3</span>
                                Finalidade do tratamento de dados
                            </h2>
                            <div className="pl-11">
                                <p className="text-gray-600 font-light mb-4">Os dados pessoais são utilizados para:</p>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                                    {['Realizar contato e retorno de solicitações', 'Agendar consultas', 'Fornecer informações sobre serviços', 'Cumprir obrigações legais e regulatórias', 'Melhorar a experiência de navegação no site'].map((item, i) => (
                                        <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                            <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 basis-1.5 shrink-0"></div>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                                <div className="p-4 bg-accent/5 border border-accent/10 rounded-xl text-xs font-bold text-accent uppercase tracking-widest text-center">
                                    Não há comercialização ou compartilhamento de dados para fins publicitários.
                                </div>
                            </div>
                        </section>

                        {/* 4. Base legal */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">4</span>
                                Base legal para o tratamento
                            </h2>
                            <div className="pl-11">
                                <p className="text-gray-600 font-light mb-6">O tratamento de dados é realizado com fundamento nas seguintes bases legais previstas na LGPD:</p>
                                <div className="flex flex-wrap gap-3">
                                    {['Consentimento do titular', 'Execução de contrato', 'Obrigação legal ou regulatória', 'Legítimo interesse'].map((item, i) => (
                                        <span key={i} className="px-4 py-2 bg-white border border-gray-100 rounded-full text-xs font-medium text-primary shadow-sm">
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* 5. Dados sensíveis */}
                        <section>
                            <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">5</span>
                                Dados sensíveis
                            </h2>
                            <div className="pl-11 space-y-6">
                                <p className="text-gray-600 font-light">Informações relacionadas à saúde são consideradas dados pessoais sensíveis.</p>
                                <div className="bg-primary/5 p-8 rounded-[2rem] border border-primary/10">
                                    <p className="text-primary font-medium mb-6">O tratamento desses dados ocorre exclusivamente para fins de prestação de serviços psicológicos, respeitando:</p>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {['Sigilo profissional', 'Código de Ética do Psicólogo', 'Normas do CFP', 'LGPD'].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm text-sm text-primary font-bold">
                                                <div className="w-2 h-2 rounded-full bg-accent"></div>
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </section>

                        {/* 6 to 10 - Standard Text Sections */}
                        {[
                            {
                                num: 6, title: 'Compartilhamento de dados',
                                text: 'Os dados poderão ser compartilhados apenas quando necessário com: plataformas de hospedagem do site; ferramentas de agendamento; serviços de e-mail; e autoridades públicas, mediante obrigação legal. Sempre observando requisitos de segurança e confidencialidade.'
                            },
                            {
                                num: 7, title: 'Armazenamento e segurança',
                                text: 'São adotadas medidas técnicas e administrativas adequadas para proteger os dados contra acesso não autorizado, vazamento, alteração indevida ou destruição acidental. Os dados são armazenados pelo tempo necessário para cumprir as finalidades descritas ou conforme exigido por lei.'
                            },
                            {
                                num: 8, title: 'Direitos do titular dos dados',
                                text: 'Nos termos da LGPD, o titular pode solicitar: confirmação da existência de tratamento; acesso aos dados; correção de dados incompletos ou desatualizados; anonimização ou exclusão; revogação do consentimento; e informação sobre compartilhamento. Solicitações devem ser enviadas para: brunamagalhaes.psi@gmail.com'
                            },
                            {
                                num: 9, title: 'Uso de Cookies',
                                text: 'O site pode utilizar cookies para melhorar a navegação, analisar métricas de acesso e otimizar a experiência do usuário. O usuário pode desativar cookies nas configurações do navegador.'
                            },
                            {
                                num: 10, title: 'Alterações desta Política',
                                text: 'Esta Política poderá ser atualizada periodicamente. Recomenda-se a consulta regular desta página.'
                            }
                        ].map((section) => (
                            <section key={section.num}>
                                <h2 className="text-2xl font-serif font-bold text-primary mb-6 flex items-center gap-3">
                                    <span className="flex-shrink-0 w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center text-accent text-sm">{section.num}</span>
                                    {section.title}
                                </h2>
                                <div className="pl-11">
                                    <p className="text-gray-600 leading-relaxed font-light">
                                        {section.text}
                                    </p>
                                </div>
                            </section>
                        ))}
                    </div>

                    {/* Contact CTA */}
                    <div className="mt-20 p-10 bg-[#F9F9FB] rounded-[3rem] text-center border border-gray-100">
                        <h3 className="text-xl font-serif font-bold text-primary mb-4">Ficou com alguma dúvida?</h3>
                        <p className="text-gray-500 font-light mb-8">Estamos aqui para garantir a segurança e transparência dos seus dados.</p>
                        <a
                            href="mailto:brunamagalhaes.psi@gmail.com"
                            className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent text-white rounded-full font-bold text-xs uppercase tracking-widest hover:bg-accent-hover transition-all shadow-lg shadow-accent/20"
                        >
                            Entre em Contato por E-mail
                        </a>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default Privacidade;
