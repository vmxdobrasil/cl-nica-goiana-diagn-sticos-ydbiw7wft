export const CLINIC_INFO = {
  name: 'Clínica Goiana Medicina e Diagnósticos',
  shortName: 'Clínica Goiana',
  slogan: 'Medicina de excelência e diagnósticos de alta precisão no coração de Goiás.',
  // Dados conferidos no site oficial clinicagoiana.med.br (27/12/2026).
  // ATENÇÃO: a clínica é em SÃO LUÍS DE MONTES BELOS, não em Goiânia.
  phone: '(64) 3671-1330',
  whatsapp: '(64) 98439-0766',
  whatsappClean: '5564984390766',
  email: 'atendimento@clinicagoiana.med.br',
  instagram: '@clinicagoianaslmb',
  cnes: '2507846',
  fundacao: 1980,
  address: {
    street: 'Rua Aporé, 1155',
    complement: 'Setor Bela Vista',
    neighborhood: 'Setor Bela Vista',
    city: 'São Luís de Montes Belos',
    state: 'GO',
    // O site oficial não informa CEP; manter vazio até confirmação com a clínica.
    zipCode: '',
    reference: 'Estabelecimento SADT isolado',
  },
  openingHours: [
    { days: 'Segunda a Sexta-feira', hours: '07h00 às 18h00' },
    { days: 'Sábados', hours: '07h00 às 12h00' },
    { days: 'Domingos e Feriados', hours: 'Fechado' },
  ],
  // Números que o site da clínica sustenta. Não inventar: a plataforma
  // repete estes valores em várias telas.
  stats: [
    { number: '1980', label: 'Ano de fundação' },
    { number: '15', label: 'Modalidades de exame' },
    { number: '15', label: 'Profissionais de saúde' },
    { number: '26', label: 'Convênios atendidos' },
  ],
}
