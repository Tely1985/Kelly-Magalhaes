const fs = require('fs');

const generateField = (key, label, type, instructions = '', defaultValue = '') => ({
  key: `field_${key}`,
  label,
  name: key,
  type,
  instructions,
  required: 0,
  default_value: defaultValue,
});

const generateTextarea = (key, label, instructions = '', defaultValue = '') => ({
  ...generateField(key, label, 'textarea', instructions, defaultValue),
  rows: 4,
  new_lines: 'br',
});

const generateGroup = () => {
  const fields = [
    // === HERO ===
    { ...generateField('hero_badge', 'Hero - Pequeno texto', 'text', '', 'Psicologia & Neuropsicologia') },
    { ...generateField('hero_titulo', 'Hero - Título Principal', 'text', '', 'Terapia Cognitivo') },
    { ...generateField('hero_titulo_italico', 'Hero - Título em Itálico', 'text', '', 'Comportamental') },
    { ...generateTextarea('hero_texto', 'Hero - Texto de Apoio', '', 'Equilíbrio emocional e desenvolvimento...') },

    // === SOBRE ===
    { ...generateField('sobre_titulo', 'Sobre - Subtítulo', 'text', '', 'Apresentação') },
    { ...generateField('sobre_nome', 'Sobre - Nome Principal', 'text', '', 'Bruna Kelly Magalhães') },
    { ...generateTextarea('sobre_texto', 'Sobre - História (Texto Livre)', 'Pode usar HTML básico como <strong>', 'Sou Psicóloga e Neuropsicóloga com <strong class="font-semibold text-primary">13 anos de atuação clínica</strong>.') },
    { ...generateTextarea('sobre_features', 'Sobre - Tópicos de Destaque', 'Um por linha', 'Especialista em TCC\nNeuropsicóloga Clínica\nAtendimento de 6 a 25 anos\nSuporte às Famílias') },
    { ...generateField('sobre_selo', 'Sobre - Texto do Selo (Estrelas)', 'text', '+17 avaliações 5 estrelas de clientes no Google.') },

    // === SERVIÇOS ===
    { ...generateField('servicos_titulo', 'Serviços - Título Principal', 'text', '', 'Nossas Especialidades') },
    { ...generateField('servicos_subtitulo', 'Serviços - Subtítulo', 'text', '', 'O que oferecemos') },
    { ...generateTextarea('servicos_descricao', 'Serviços - Texto Introdutório', '', 'Oferecemos um atendimento completo e integrado...') },
    // Serviço 1
    { ...generateField('servico_1_titulo', 'Serviço 1 - Título', 'text', '', 'Psicoterapia para crianças e adolescentes') },
    { ...generateTextarea('servico_1_descricao', 'Serviço 1 - Resumo', '', 'Atendimento direcionado ao desenvolvimento emocional...') },
    { ...generateTextarea('servico_1_conteudo', 'Serviço 1 - Texto do Modal', '', 'Atendimento psicológico direcionado a crianças...') },
    // Serviço 2
    { ...generateField('servico_2_titulo', 'Serviço 2 - Título', 'text', '', 'Avaliação Psicológica') },
    { ...generateTextarea('servico_2_descricao', 'Serviço 2 - Resumo', '', 'Processo técnico e científico para compreender...') },
    { ...generateTextarea('servico_2_conteudo', 'Serviço 2 - Texto do Modal', '', 'A avaliação psicológica é aplicada em diferentes contextos...') },
    // Serviço 3
    { ...generateField('servico_3_titulo', 'Serviço 3 - Título', 'text', '', 'Avaliação Neuropsicológica') },
    { ...generateTextarea('servico_3_descricao', 'Serviço 3 - Resumo', '', 'Investigação da relação entre o cérebro e o comportamento...') },
    { ...generateTextarea('servico_3_conteudo', 'Serviço 3 - Texto do Modal', '', 'A avaliação neuropsicológica é aplicada em contextos clínicos...') },

    // === FAQ ===
    { ...generateField('faq_titulo', 'FAQ - Título Principal', 'text', '', 'Perguntas Frequentes') },
    { ...generateField('faq_subtitulo', 'FAQ - Subtítulo', 'text', '', 'Tira-Dúvidas') },
    ...Array.from({ length: 6 }).flatMap((_, i) => [
      { ...generateField(`faq_${i+1}_pergunta`, `FAQ ${i+1} - Pergunta`, 'text', '', i === 0 ? 'O que é a psicoterapia?' : '') },
      { ...generateTextarea(`faq_${i+1}_resposta`, `FAQ ${i+1} - Resposta`, '', i === 0 ? 'Psicoterapia é um processo de cuidado...' : '') }
    ]),

    // === LOCATION ===
    { ...generateField('local_titulo', 'Local - Título Principal', 'text', '', 'Local de Atendimento') },
    { ...generateField('local_subtitulo', 'Local - Subtítulo', 'text', '', 'Onde Estamos') },
    { ...generateField('local_endereco', 'Local - Endereço Completo', 'text', '', 'Rua Achiles Zanaga, 57 - Americana, SP') },
    { ...generateField('local_telefone', 'Local - Telefone Visual', 'text', '', '+55 19 99668-2190') },
    { ...generateField('local_whatsapp_link', 'Local - Link do WhatsApp (API)', 'text', '', 'https://wa.me/5519996682190?text=Ol%C3%A1%2C%20Gostaria%20de%20agendar%20uma%20consulta%20Psic%C3%B3loga%20Particular') },
    { ...generateField('local_email', 'Local - Email', 'text', '', 'brunamagalhaes.psi@gmail.com') },
    { ...generateField('local_instagram', 'Local - Link Instagram', 'text', '', 'https://www.instagram.com/psicobrunamagalhaes') },
  ];

  return [
    {
      key: 'group_home_page',
      title: 'Configurações da Home',
      fields,
      location: [[{ param: 'page_type', operator: '==', value: 'front_page' }]],
      menu_order: 0,
      position: 'normal',
      style: 'seamless',
      label_placement: 'top',
      instruction_placement: 'label',
      hide_on_screen: ['the_content', 'excerpt', 'discussion', 'comments'],
      active: true,
      description: '',
      show_in_rest: 1,
      show_in_graphql: 1,
      graphql_field_name: 'homeFields',
      map_graphql_types_from_location_rules: 0,
      graphql_types: ['Page'],
    }
  ];
};

fs.writeFileSync('campos-home-acf.json', JSON.stringify(generateGroup(), null, 2));
console.log('JSON generated successfully.');
