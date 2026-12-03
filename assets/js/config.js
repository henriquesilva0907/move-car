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
    fundacao: 2025,
    atendimentos: 100,
    // Use "+" somente se a empresa confirmar que já atendeu mais de 100 veículos.
    sufixoAtendimentos: "",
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

  // Serviços oferecidos. "foto" aponta para a imagem real do serviço.
  // Enquanto o arquivo não existir, aparece um quadro neutro com a legenda
  // "Foto em breve", sem imagem ilustrativa passando por trabalho real.
  servicos: [
    {
      id: "lavagem",
      nome: "Lavagem detalhada",
      resumo: "Limpeza externa cuidadosa, com atenção a cada superfície, vão e acabamento do veículo.",
      detalhe: "Um serviço pensado para ir além da lavagem rápida: cada área do veículo recebe a atenção necessária para deixar a carroceria limpa e bem cuidada.",
      foto: "assets/img/servico-lavagem.jpg",
      alt: "Lavagem detalhada de veículo na MOVE CAR"
    },
    {
      id: "higienizacao",
      nome: "Higienização interna",
      resumo: "Limpeza e cuidado com os componentes internos, do painel aos bancos e revestimentos.",
      detalhe: "Atenção às superfícies do interior do veículo, para devolver a sensação de limpeza e conservação no dia a dia.",
      foto: "assets/img/servico-higienizacao.jpg",
      alt: "Higienização interna de veículo na MOVE CAR"
    },
    {
      id: "polimento",
      nome: "Polimento",
      resumo: "Valorização do acabamento da pintura, com foco em brilho e uniformidade.",
      detalhe: "Tratamento voltado à melhoria da aparência da pintura, buscando reduzir marcas leves e realçar o brilho do veículo.",
      foto: "assets/img/servico-polimento.jpg",
      alt: "Polimento de pintura automotiva na MOVE CAR"
    },
    {
      id: "vitrificacao",
      nome: "Vitrificação",
      resumo: "Tratamento de proteção e valorização da pintura, com aspecto de brilho profundo.",
      detalhe: "Aplicação de uma camada protetora sobre a pintura, que realça o brilho e facilita a manutenção do acabamento no dia a dia.",
      foto: "assets/img/servico-vitrificacao.jpg",
      alt: "Vitrificação de pintura automotiva na MOVE CAR"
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

  // Categorias de filtro da galeria
  categorias: [
    { id: "veiculos", nome: "Veículos" },
    { id: "antes-depois", nome: "Antes e depois" },
    { id: "pintura", nome: "Detalhes de pintura" },
    { id: "interior", nome: "Interior" },
    { id: "polimento", nome: "Polimento" },
    { id: "vitrificacao", nome: "Vitrificação" }
  ],

  // Galeria de resultados.
  // tipo "foto": uma imagem, abre ampliada ao clicar.
  // tipo "comparativo": antes e depois com controle deslizante.
  // Para incluir novos trabalhos, copie um item e troque os caminhos.
  // Os arquivos devem ficar em assets/img/ (ver assets/img/LEIA-ME.md).
  galeria: [
    {
      categoria: "veiculos",
      tipo: "foto",
      titulo: "Veículo atendido",
      src: "assets/img/galeria-01.jpg",
      alt: "Veículo atendido pela MOVE CAR"
    },
    {
      categoria: "antes-depois",
      tipo: "comparativo",
      titulo: "Antes e depois",
      antes: "assets/img/comparativo-01-antes.jpg",
      depois: "assets/img/comparativo-01-depois.jpg",
      alt: "Comparativo de pintura antes e depois na MOVE CAR"
    },
    {
      categoria: "pintura",
      tipo: "foto",
      titulo: "Detalhe de pintura",
      src: "assets/img/galeria-03.jpg",
      alt: "Detalhe de pintura após serviço na MOVE CAR"
    },
    {
      categoria: "interior",
      tipo: "foto",
      titulo: "Interior do veículo",
      src: "assets/img/galeria-04.jpg",
      alt: "Interior de veículo após higienização na MOVE CAR"
    },
    {
      categoria: "polimento",
      tipo: "foto",
      titulo: "Resultado de polimento",
      src: "assets/img/galeria-05.jpg",
      alt: "Resultado de polimento na MOVE CAR"
    },
    {
      categoria: "vitrificacao",
      tipo: "foto",
      titulo: "Resultado de vitrificação",
      src: "assets/img/galeria-06.jpg",
      alt: "Resultado de vitrificação na MOVE CAR"
    }
  ]
};
