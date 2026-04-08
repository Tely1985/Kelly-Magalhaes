import React from 'react';
import { useQuery, gql } from '@apollo/client';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { FAQ } from '../components/FAQ';
import { Location } from '../components/Location';
import { Brain, Heart, FileText } from 'lucide-react';

const GET_HOME_DATA = gql`
  query GetHomeData {
    nodeByUri(uri: "/") {
      ... on Page {
        id
        title
        homeFields {
          heroBadge
          heroTitulo
          heroTituloItalico
          heroTexto

          sobreTitulo
          sobreNome
          sobreTexto
          sobreFeatures
          sobreSelo

          servicosTitulo
          servicosSubtitulo
          servicosDescricao
          servico1Titulo
          servico1Descricao
          servico1Conteudo
          servico2Titulo
          servico2Descricao
          servico2Conteudo
          servico3Titulo
          servico3Descricao
          servico3Conteudo

          faqTitulo
          faqSubtitulo
          faq1Pergunta
          faq1Resposta
          faq2Pergunta
          faq2Resposta
          faq3Pergunta
          faq3Resposta
          faq4Pergunta
          faq4Resposta
          faq5Pergunta
          faq5Resposta
          faq6Pergunta
          faq6Resposta

          localTitulo
          localSubtitulo
          localEndereco
          localTelefone
          localWhatsappLink
          localEmail
          localInstagram
        }
      }
    }
  }
`;

const Home: React.FC = () => {
    const { loading, error, data } = useQuery(GET_HOME_DATA);

    if (loading) return <p className="text-center p-10">Carregando dados do WordPress...</p>;
    
    // Se houver erro, apenas logamos e permitimos que o componente use os fallbacks (RECOVERED)
    if (error) {
      console.error("Erro de Rede/Conexão com o WordPress:", error.message);
      if (error.networkError) {
        console.error("Detalhes do erro de rede:", error.networkError);
      }
    }

    // Extraindo os campos do ACF (homeFields) do node retornado, com fallback para objeto vazio
    const homeFields = data?.nodeByUri?.homeFields || {};
    
    // Log para debug manual (ajuda o usuário a ver se o dado chegou)
    if (data && !data.nodeByUri) {
      console.warn("Conexão estabelecida, mas o WordPress não retornou uma página para a URI '/'. Verifique se a página inicial está configurada corretamente em Configurações > Leitura.");
    }

    // Função auxiliar para resolver textos truncados ou vazios
    const resolveText = (text: string | undefined, fallback: string) => {
      const trimmed = text?.trim() || '';
      // Se estiver vazio, terminar em reticências (vários formatos) ou ser muito curto
      if (
        !trimmed || 
        trimmed === '' || 
        trimmed.endsWith('...') || 
        trimmed.endsWith('…') || 
        trimmed.endsWith('..') ||
        (trimmed.length < 50 && (trimmed.includes('...') || trimmed.includes('…')))
      ) {
        return fallback;
      }
      return text!;
    };

    // Objeto consolidado de valores de recuperação (Fallbacks)
    const RECOVERED = {
      hero: {
        badge: "Psicologia & Neuropsicologia",
        titulo: "Cuidando da sua",
        tituloItalico: "saúde mental",
        texto: "Equilíbrio emocional e desenvolvimento para crianças, adolescentes e jovens adultos. Um acompanhamento pautado na ética e na excelência."
      },
      sobre: {
        titulo: "Sobre Mim",
        nome: "Bruna Kelly Magalhães",
        texto: 'Sou Psicóloga e Neuropsicóloga com <strong class="font-semibold text-primary">13 anos de atuação clínica</strong>. Meu foco é proporcionar um ambiente seguro e ferramentas práticas para o enfrentamento de desafios emocionais e cognitivos.<br/><br/>A <strong class="font-semibold text-primary">Terapia Cognitivo-Comportamental (TCC)</strong> é a base do meu trabalho, permitindo uma intervenção estruturada e eficiente em casos de ansiedade, dificuldades escolares e fases de transição.',
        selo: "+17 avaliações 5 estrelas de clientes no Google.",
        features: ["Especialista em TCC", "Neuropsicologia Clínica", "Atendimento Humanizado"]
      },
      servicos: {
        titulo: "Minhas Especialidades",
        subtitulo: "Serviços",
        descricao: "Oferecemos um atendimento completo e integrado para o desenvolvimento emocional e cognitivo.",
        item1: {
          titulo: "Psicoterapia para crianças e adolescentes",
          descricao: "Atendimento psicológico direcionado ao desenvolvimento emocional de crianças, adolescentes e jovens adultos por meio da TCC.",
          conteudo: "A psicoterapia infantil com ênfase em Terapia Cognitivo-Comportamental (TCC) é uma abordagem estruturada, científica e adaptada à linguagem da criança. Por meio de técnicas lúdicas, histórias, jogos e atividades práticas, a TCC ajuda a criança a entender seus pensamentos, emoções e comportamentos — e a desenvolver novas formas de lidar com as situações do dia a dia."
        },
        item2: {
          titulo: "Avaliação Psicológica",
          descricao: "Processo técnico e científico para compreender o funcionamento psíquico e emocional através de testes e observações.",
          conteudo: "A avaliação psicológica é aplicada em diferentes contextos, visando identificar potencialidades e dificuldades do indivíduo para orientar o melhor encaminhamento profissional ou clínico."
        },
        item3: {
          titulo: "Avaliação Neuropsicológica",
          descricao: "Investigação da relação entre o cérebro e o comportamento através de testes padronizados para identificar funções cognitivas.",
          conteudo: "A avaliação neuropsicológica investiga funções como memória, atenção, linguagem e funções executivas, auxiliando no diagnóstico de transtornos do desenvolvimento e neurodegenerativos."
        }
      },
      faq: {
        titulo: "Perguntas Frequentes",
        subtitulo: "Dúvidas",
        items: [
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
        ]
      },
      local: {
        titulo: "Onde Estamos",
        subtitulo: "Localização",
        endereco: "Rua Achiles Zanaga, 57, Americana, SP",
        telefone: "+55 19 99668-2190",
        whatsapp: "https://wa.me/5519996682190?text=Ol%C3%A1%2C%20Gostaria%20de%20agendar%20uma%20consulta%20Psic%C3%B3loga%20Particular",
        email: "brunamagalhaes.psi@gmail.com",
        instagram: "@brunakelly_psi"
      }
    };

    // Lógica para o FAQ: Detectar se os dados do WP estão "quebrados" ou incompletos
    const wpFaqRaw = [
      { question: homeFields.faq1Pergunta, answer: homeFields.faq1Resposta },
      { question: homeFields.faq2Pergunta, answer: homeFields.faq2Resposta },
      { question: homeFields.faq3Pergunta, answer: homeFields.faq3Resposta },
      { question: homeFields.faq4Pergunta, answer: homeFields.faq4Resposta },
      { question: homeFields.faq5Pergunta, answer: homeFields.faq5Resposta },
      { question: homeFields.faq6Pergunta, answer: homeFields.faq6Resposta }
    ];

    // Se mais da metade estiver faltando ou se o primeiro item estiver truncado, usamos o fallback total
    const isWpFaqBroken = wpFaqRaw.filter(f => !f.question || f.question.trim() === '').length > 3 || 
                          (wpFaqRaw[0].answer && wpFaqRaw[0].answer.endsWith('...'));

    const finalFaqData = isWpFaqBroken ? RECOVERED.faq.items : wpFaqRaw.filter(f => f.question && f.question.trim() !== '');

    return (
        <>
            <Hero 
              badge={resolveText(homeFields.heroBadge, RECOVERED.hero.badge)}
              titulo={resolveText(homeFields.heroTitulo, RECOVERED.hero.titulo)}
              tituloItalico={resolveText(homeFields.heroTituloItalico, RECOVERED.hero.tituloItalico)}
              textoApoio={resolveText(homeFields.heroTexto, RECOVERED.hero.texto)}
            />
            <About 
              titulo={resolveText(homeFields.sobreTitulo, RECOVERED.sobre.titulo)}
              nome={resolveText(homeFields.sobreNome, RECOVERED.sobre.nome)}
              texto={resolveText(homeFields.sobreTexto, RECOVERED.sobre.texto)}
              selo={resolveText(homeFields.sobreSelo, RECOVERED.sobre.selo)}
              features={homeFields.sobreFeatures && homeFields.sobreFeatures.length > 0 ? homeFields.sobreFeatures : RECOVERED.sobre.features}
            />
            <Services 
              titulo={resolveText(homeFields.servicosTitulo, RECOVERED.servicos.titulo)}
              subtitulo={resolveText(homeFields.servicosSubtitulo, RECOVERED.servicos.subtitulo)}
              descricao={resolveText(homeFields.servicosDescricao, RECOVERED.servicos.descricao)}
              servicosData={[
                {
                  id: 'psicoterapia',
                  title: resolveText(homeFields.servico1Titulo, RECOVERED.servicos.item1.titulo),
                  description: resolveText(homeFields.servico1Descricao, RECOVERED.servicos.item1.descricao),
                  content: { 
                    mainText: resolveText(homeFields.servico1Conteudo, RECOVERED.servicos.item1.conteudo),
                    sections: [] 
                  },
                  icon: Heart,
                  image: '/psicoterapia.webp',
                  link: '/terapiainfantil',
                },
                {
                  id: 'avaliacao-psicologica',
                  title: resolveText(homeFields.servico2Titulo, RECOVERED.servicos.item2.titulo),
                  description: resolveText(homeFields.servico2Descricao, RECOVERED.servicos.item2.descricao),
                  content: { 
                    mainText: resolveText(homeFields.servico2Conteudo, RECOVERED.servicos.item2.conteudo),
                    sections: [] 
                  },
                  icon: Brain,
                  image: '/avaliacao-psicologica.webp',
                },
                {
                  id: 'avaliacao-neuro',
                  title: resolveText(homeFields.servico3Titulo, RECOVERED.servicos.item3.titulo),
                  description: resolveText(homeFields.servico3Descricao, RECOVERED.servicos.item3.descricao),
                  content: { 
                    mainText: resolveText(homeFields.servico3Conteudo, RECOVERED.servicos.item3.conteudo),
                    sections: [] 
                  },
                  icon: FileText,
                  image: '/avaliacao-neuropsicologica.webp',
                }
              ]}
            />
            <FAQ 
              titulo={resolveText(homeFields.faqTitulo, RECOVERED.faq.titulo)}
              subtitulo={resolveText(homeFields.faqSubtitulo, RECOVERED.faq.subtitulo)}
              faqData={finalFaqData}
            />

            <Location 
              titulo={resolveText(homeFields.localTitulo, RECOVERED.local.titulo)}
              subtitulo={resolveText(homeFields.localSubtitulo, RECOVERED.local.subtitulo)}
              endereco={resolveText(homeFields.localEndereco, RECOVERED.local.endereco)}
              telefone={resolveText(homeFields.localTelefone, RECOVERED.local.telefone)}
              whatsappLink={resolveText(homeFields.localWhatsappLink, RECOVERED.local.whatsapp)}
              email={resolveText(homeFields.localEmail, RECOVERED.local.email)}
              instagram={resolveText(homeFields.localInstagram, RECOVERED.local.instagram)}
            />
        </>
    );

};

export default Home;
