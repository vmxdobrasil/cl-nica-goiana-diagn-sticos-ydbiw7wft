migrate(
  (app) => {
    const servicesCol = app.findCollectionByNameOrId('services')

    const services = [
      // Consultas
      {
        name: 'Cardiologia',
        description:
          'Avaliação preventiva, diagnóstico e tratamento de doenças do coração, hipertensão arterial e arritmias cardíacas com equipe especializada.',
        type: 'consulta',
        duration: '40 min',
        preparation: 'Trazer exames anteriores e lista de medicamentos de uso contínuo.',
      },
      {
        name: 'Dermatologia',
        description:
          'Diagnóstico e tratamento de patologias da pele, cabelos e unhas, além de prevenção e rastreamento de câncer de pele.',
        type: 'consulta',
        duration: '30 min',
        preparation:
          'Evitar maquiagem ou esmaltes escuros no dia da consulta se houver queixa ungueal.',
      },
      {
        name: 'Oftalmologia',
        description:
          'Exame de acuidade visual, refração para óculos, tonometria para pressão ocular e mapeamento preventivo de retina.',
        type: 'consulta',
        duration: '40 min',
        preparation:
          'Se usar lentes de contato, retirar 24h antes. Recomendado trazer acompanhante caso haja dilatação pupilar.',
      },
      {
        name: 'Ginecologia e Obstetrícia',
        description:
          'Cuidado integral da saúde da mulher em todas as fases da vida, acompanhamento pré-natal, rastreio preventivo e planejamento familiar.',
        type: 'consulta',
        duration: '40 min',
        preparation:
          'Evitar duchas ou relações íntimas nas 48h anteriores caso vá realizar preventivo (Papanicolau).',
      },
      {
        name: 'Ortopedia e Traumatologia',
        description:
          'Atendimento especializado em lesões osteoarticulares, dores na coluna, artroses, tendinites e fraturas musculares e ósseas.',
        type: 'consulta',
        duration: '30 min',
        preparation:
          'Trazer exames de imagem anteriores (raio-x, ressonâncias) pertinentes à queixa.',
      },
      {
        name: 'Pediatria',
        description:
          'Acompanhamento do crescimento, desenvolvimento, puericultura e vacinação de recém-nascidos, crianças e adolescentes.',
        type: 'consulta',
        duration: '40 min',
        preparation: 'Trazer a caderneta de vacinação e anotações do desenvolvimento da criança.',
      },
      {
        name: 'Clínica Geral',
        description:
          'Avaliação global de saúde, check-ups preventivos anuais e manejo inicial de queixas agudas e crônicas.',
        type: 'consulta',
        duration: '30 min',
        preparation: 'Trazer exames recentes e receitas de medicamentos em uso.',
      },
      {
        name: 'Endocrinologia',
        description:
          'Tratamento de diabetes, distúrbios da tireoide, obesidade, osteoporose e desequilíbrios hormonais em geral.',
        type: 'consulta',
        duration: '40 min',
        preparation: 'Trazer exames laboratoriais recentes com dosagens hormonais e glicemia.',
      },

      // Exames
      {
        name: 'Ultrassonografia Geral e Doppler',
        description:
          'Exame de imagem não invasivo em tempo real para abdome, pelve, tireoide, mamas e circulação arterial e venosa.',
        type: 'exame',
        duration: '30 min',
        preparation:
          'Para abdome: jejum de 6 a 8 horas. Para vias urinárias e pelve: bexiga confortavelmente cheia.',
      },
      {
        name: 'Raio-X Digital',
        description:
          'Radiografias de alta resolução para investigação de ossos, tórax, articulações e coluna vertebral.',
        type: 'exame',
        duration: '20 min',
        preparation:
          'Retirar adornos metálicos (joias, brincos, zíperes) na região a ser examinada.',
      },
      {
        name: 'Ressonância Magnética',
        description:
          'Diagnóstico por imagem de alta definição sem radiação ionizante para sistema nervoso, articulações e tecidos moles.',
        type: 'exame',
        duration: '45 min',
        preparation:
          'Jejum de 4 horas caso utilize contraste. Informar se possui marca-passo ou próteses metálicas.',
      },
      {
        name: 'Tomografia Computadorizada Multislice',
        description:
          'Cortes tomográficos detalhados para crânio, tórax, abdome e sistema musculoesquelético com rápida aquisição.',
        type: 'exame',
        duration: '30 min',
        preparation:
          'Jejum de 4 horas. Apresentar exame de ureia e creatinina recentes caso utilize contraste iodado.',
      },
      {
        name: 'Eletrocardiograma (ECG)',
        description:
          'Registro gráfico da atividade elétrica cardíaca em repouso para detecção de arritmias, isquemias e sobrecargas.',
        type: 'exame',
        duration: '20 min',
        preparation: 'Não usar cremes ou hidratantes corporais no tórax no dia do exame.',
      },
      {
        name: 'Ecocardiograma Transtorácico com Doppler',
        description:
          'Avaliação ultrassonográfica funcional e anatômica das câmaras cardíacas, válvulas e fluxo sanguíneo.',
        type: 'exame',
        duration: '30 min',
        preparation:
          'Nenhum preparo especial necessário. Trazer eletrocardiograma anterior caso possua.',
      },
      {
        name: 'Exames Laboratoriais (Análises Clínicas)',
        description:
          'Hemograma completo, perfil lipídico, glicemia, coagulograma, dosagens hormonais, exames de urina e fezes.',
        type: 'exame',
        duration: '15 min',
        preparation:
          'Jejum habitual de 8 a 12 horas conforme a solicitação médica; evitar bebidas alcoólicas nas 72h anteriores.',
      },
      {
        name: 'Mamografia Digital',
        description:
          'Rastreio e diagnóstico precoce de alterações nas mamas com tecnologia digital de baixa dose de radiação.',
        type: 'exame',
        duration: '25 min',
        preparation:
          'Não usar desodorante, talco ou cremes na região das axilas e mamas no dia do exame.',
      },
    ]

    for (let i = 0; i < services.length; i++) {
      const s = services[i]
      try {
        app.findFirstRecordByData('services', 'name', s.name)
        // Already exists
      } catch (_) {
        const record = new Record(servicesCol)
        record.set('name', s.name)
        record.set('description', s.description)
        record.set('type', s.type)
        record.set('duration', s.duration)
        record.set('preparation', s.preparation)
        app.save(record)
      }
    }

    // Seed sample user if not exists
    try {
      app.findAuthRecordByEmail('_pb_users_auth_', 'valterpmendonca@gmail.com')
    } catch (_) {
      const usersCol = app.findCollectionByNameOrId('_pb_users_auth_')
      const adminUser = new Record(usersCol)
      adminUser.setEmail('valterpmendonca@gmail.com')
      adminUser.setPassword($security.randomString(32))
      adminUser.setVerified(true)
      adminUser.set('name', 'Valter Mendonça')
      app.save(adminUser)
    }
  },
  (app) => {
    // down migration
  },
)
