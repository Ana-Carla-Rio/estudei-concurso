
(function () {
  "use strict";

  const concursos = [
    {
      id: "saude-fns",
      orgao: "Ministério da Saúde / Fundo Nacional de Saúde",
      sigla: "MS / FNS",
      processo: "PSS 001/2026",
      cargo: "Cargo 402 — Analista de Dados e Controle de Qualidade",
      janelaProva: "17/01/2027",
      prioridade: "Alta",

      atribuicoes: [
        "Analisar e interpretar dados da execução de instrumentos de transferência de recursos do Ministério da Saúde.",
        "Desenvolver metas e procedimentos para monitoramento da gestão e execução dos instrumentos.",
        "Elaborar relatórios de desempenho quantitativo e qualitativo da análise de prestações de contas, devolução de recursos e tomadas de contas especiais."
      ],

      disciplinas: [
        "Língua Portuguesa",
        "Raciocínio Lógico",
        "Direito Administrativo",
        "Direito Constitucional",
        "Legislação do SUS"
      ],

      detalhamentoDisciplinas: {
        "Direito Administrativo": [
          "Lei nº 14.133/2021",
          "Lei nº 13.460/2017",
          "Decreto nº 9.094/2017",
          "Lei nº 8.745/1993, arts. 8º a 12",
          "Agentes públicos e Lei nº 8.112/1990"
        ],

        "Direito Constitucional": [
          "Princípios fundamentais",
          "Direitos e garantias fundamentais",
          "Organização do Estado",
          "Administração Pública na Constituição Federal",
          "Artigos 196 a 200 da Constituição Federal"
        ],

        "Legislação do SUS": [
          "Lei nº 8.080/1990",
          "Lei nº 8.142/1990",
          "Decreto nº 7.508/2011",
          "Decreto nº 1.232/1994",
          "Lei Complementar nº 141/2012"
        ]
      },

      agrupamentosEstudo: [
        "Prática do Cargo 402: monitoramento, indicadores, qualidade de dados e prestação de contas"
      ]
    },

    {
      id: "sp-aguas",
      orgao: "SP Águas",
      sigla: "SP Águas",
      cargo: "Área Administrativa / Técnica",
      janelaProva: "31/01/2027",
      prioridade: "Alta",

      disciplinas: [
        "Língua Portuguesa",
        "Raciocínio Lógico",
        "Direito Administrativo",
        "Direito Constitucional",
        "Legislação (LGPD)",
        "Legislação (Licitações)",
        "Governança de TI",
        "Banco de Dados & SQL",
        "Segurança da Informação",
        "Gestão de Projetos"
      ]
    },

    {
      id: "trt4",
      orgao: "TRT-4",
      sigla: "TRT-4",
      cargo: "Área Administrativa / Apoio",
      janelaProva: "31/01/2027",
      prioridade: "Média-Alta",

      disciplinas: [
        "Língua Portuguesa",
        "Raciocínio Lógico",
        "Direito Administrativo",
        "Direito Constitucional",
        "Legislação (LGPD)",
        "Legislação (Previdenciária)",
        "Informática",
        "Gestão de Pessoas",
        "Redação Oficial"
      ]
    },

    {
      id: "cetesb",
      orgao: "CETESB",
      sigla: "CETESB",
      cargo: "Área Técnica / TI",
      janelaProva: "07/03/2027",
      prioridade: "Alta",

      disciplinas: [
        "Direito Administrativo",
        "Direito Constitucional",
        "Legislação (LGPD)",
        "Governança de TI",
        "Banco de Dados & SQL",
        "Segurança da Informação",
        "Inteligência Artificial"
      ]
    },

    {
      id: "trf3",
      orgao: "TRF-3",
      sigla: "TRF-3",
      cargo: "Área Administrativa / Apoio",
      janelaProva: "A confirmar",
      prioridade: "Média-Alta",

      disciplinas: [
        "Língua Portuguesa",
        "Raciocínio Lógico",
        "Direito Administrativo",
        "Direito Constitucional",
        "Legislação (LGPD)",
        "Legislação (Previdenciária)",
        "Informática",
        "Gestão de Pessoas",
        "Redação Oficial"
      ]
    }
  ];

  window.CONCURSOS_ALVO = concursos;

  window.DadosConcursos = {
    listar: () => concursos.slice(),
    obterPorId: (id) => concursos.find((c) => c.id === id) || null
  };
})();
