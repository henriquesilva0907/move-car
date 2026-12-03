/* ==========================================================================
   MOVE CAR – Configuração central do site
   --------------------------------------------------------------------------
   Edite SOMENTE este arquivo para atualizar dados, serviços, horários,
   WhatsApp, galeria e textos de SEO. Não coloque tokens, senhas ou chaves
   de API aqui: este arquivo é público, pois roda no navegador do visitante.
   ========================================================================== */
window.MOVE_CAR = {

  empresa: {
    nome: "MOVE CAR",
    nomeCompleto: "MOVE CAR – Estética Automotiva",
    // Quando o Instagram for informado, cole a URL completa aqui.
    // Enquanto for null, o link fica oculto no rodapé.
    instagram: null,
    endereco: {
      logradouro: "Rua José Orlando de Macedo, 55",
      bairro: "Grajaú",
      cidade: "São Paulo",
      estado: "SP",
      pais: "Brasil"
    }
  },

  whatsapp: {
    // Formato internacional, somente dígitos: 55 + DDD + número
    numero: "5511941241346",
    exibicao: "+55 11 94124-1346",
    mensagemPadrao: "Olá, MOVE CAR! Gostaria de saber mais sobre os serviços."
  },

  // Preencher com os horários oficiais. Até lá, permanece "A confirmar".
  horarios: [
    { dias: "Funcionamento", horario: "A confirmar" }
  ],

  // Texto usado na busca do Google Maps (mapa e botões "Como chegar").
  mapa: {
    consulta: "Rua José Orlando de Macedo, 55 - Grajaú, São Paulo - SP, Brasil"
  },

  seo: {
    titulo: "MOVE CAR – Estética Automotiva | Grajaú, São Paulo",
    descricao: "Lavagem detalhada, higienização interna, polimento e vitrificação em Grajaú, São Paulo. Solicite seu agendamento pelo WhatsApp."
  },

  // Serviços oferecidos. "foto" aponta para a imagem do serviço.
  // As imagens atuais são fotos ILUSTRATIVAS (não são trabalhos da MOVE CAR) e
  // aparecem com a etiqueta "Imagem ilustrativa" (ilustrativa: true).
  // Ao trocar por uma foto da própria MOVE CAR, apague a linha "ilustrativa: true".
  // "posicao" define o ponto de foco quando a foto é cortada no card (CSS object-position).
  servicos: [
    {
      id: "lavagem",
      nome: "Lavagem detalhada",
      resumo: "Limpeza externa cuidadosa, com atenção a cada superfície, vão e acabamento do veículo.",
      detalhe: "Um serviço pensado para ir além da lavagem rápida: cada área do veículo recebe a atenção necessária para deixar a carroceria limpa e bem cuidada.",
      foto: "assets/img/servico-lavagem.webp",
      posicao: "40% 50%",
      ilustrativa: true,
      alt: "Limpeza detalhada de grade dianteira com pincel e espuma"
    },
    {
      id: "higienizacao",
      nome: "Higienização interna",
      resumo: "Limpeza e cuidado com os componentes internos, do painel aos bancos e revestimentos.",
      detalhe: "Atenção às superfícies do interior do veículo, para devolver a sensação de limpeza e conservação no dia a dia.",
      foto: "assets/img/servico-higienizacao.webp",
      posicao: "50% 45%",
      ilustrativa: true,
      alt: "Limpeza do volante e do painel com pano de microfibra"
    },
    {
      id: "polimento",
      nome: "Polimento",
      resumo: "Valorização do acabamento da pintura, com foco em brilho e uniformidade.",
      detalhe: "Tratamento voltado à melhoria da aparência da pintura, buscando reduzir marcas leves e realçar o brilho do veículo.",
      foto: "assets/img/servico-polimento.webp",
      posicao: "55% 50%",
      ilustrativa: true,
      alt: "Polimento da pintura de um carro azul com politriz"
    },
    {
      id: "vitrificacao",
      nome: "Vitrificação",
      resumo: "Tratamento de proteção e valorização da pintura, com aspecto de brilho profundo.",
      detalhe: "Aplicação de uma camada protetora sobre a pintura, que realça o brilho e facilita a manutenção do acabamento no dia a dia.",
      foto: "assets/img/servico-vitrificacao.webp",
      posicao: "50% 38%",
      ilustrativa: true,
      alt: "Aplicação de proteção na pintura escura de um veículo"
    }
  ],

  // Motivos da seção "Por que escolher a MOVE CAR?"
  // icone: detalhe | cuidado | servicos | qualidade | personalizado
  motivos: [
    {
      icone: "detalhe",
      titulo: "Atenção aos detalhes",
      texto: "Cada área do veículo recebe cuidado, inclusive as partes que costumam passar despercebidas."
    },
    {
      icone: "cuidado",
      titulo: "Cuidado com cada veículo",
      texto: "Cada carro é tratado com a atenção que merece, do início ao fim do serviço."
    },
    {
      icone: "servicos",
      titulo: "Serviços especializados",
      texto: "Lavagem, higienização, polimento e vitrificação, com foco total em estética automotiva."
    },
    {
      icone: "qualidade",
      titulo: "Compromisso com a qualidade",
      texto: "O acabamento é o padrão que orienta cada etapa do trabalho."
    },
    {
      icone: "personalizado",
      titulo: "Atendimento personalizado",
      texto: "Você conta o que precisa, e o atendimento é ajustado ao seu veículo e à sua necessidade."
    }
  ],

  // Galeria de resultados: somente cards de antes e depois.
  // Cada item aceita duas fotos com o MESMO enquadramento. Enquanto os arquivos
  // não existirem, o card mostra "foto em breve". Para incluir outro trabalho,
  // copie o bloco abaixo e troque os caminhos (fotos em assets/img/).
  galeria: [
    {
      titulo: "Antes e depois",
      antes: "assets/img/comparativo-01-antes.jpg",
      depois: "assets/img/comparativo-01-depois.jpg",
      alt: "Roda traseira de moto antes e depois da limpeza detalhada na MOVE CAR"
    }
  ]
};
