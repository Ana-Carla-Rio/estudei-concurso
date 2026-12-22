
window.CONCURSOS_ALVO = [
  {
    id: "sp-aguas",
    orgao: "SP Águas",
    cargo: "Área Administrativa / Operacional",
    banca: "A confirmar no edital",
    janelaProva: "31/01/2027",
    prioridade: "Alta",
    pesos: [
      { disciplina: "Direito Administrativo", peso: 30 },
      { disciplina: "Legislação (LGPD & Licitações)", peso: 25 },
      { disciplina: "Raciocínio Lógico", peso: 20 },
      { disciplina: "Governança de TI & Controles", peso: 25 }
    ],
    focoAtual: "Revisão de atos administrativos, LAI, Lei 14.133/2021 e simulados curtos.",
    aulas: [
      { id: "sp-a1", disciplina: "Direito Administrativo", titulo: "Atos administrativos e autotutela" },
      { id: "sp-a2", disciplina: "Legislação (Licitações)", titulo: "Lei 14.133/2021 — Pregão e modalidades" },
      { id: "sp-a3", disciplina: "Legislação (LGPD)", titulo: "Princípios e papéis (Controlador, Operador, DPO)" },
      { id: "sp-a4", disciplina: "Raciocínio Lógico", titulo: "Equivalências e negações lógicas" }
    ]
  },
  {
    id: "cetesb",
    orgao: "CETESB",
    cargo: "Analista de TI — Sistemas (126836452) / Técnico Administrativo (126880303)",
    banca: "FCC",
    janelaProva: "Acompanhar publicação",
    prioridade: "Alta",
    pesos: [
      { disciplina: "Governança de TI", peso: 30 },
      { disciplina: "Banco de Dados & SQL", peso: 25 },
      { disciplina: "Segurança da Informação", peso: 25 },
      { disciplina: "Direito Constitucional", peso: 20 }
    ],
    focoAtual: "ITIL 4, COBIT 2019, SQL, controles internos e princípios constitucionais.",
    aulas: [
      { id: "cet-a1", disciplina: "Governança de TI", titulo: "ITIL 4 — Incidentes vs. Problemas" },
      { id: "cet-a2", disciplina: "Governança de TI", titulo: "COBIT 2019 — Domínios EDM e APO" },
      { id: "cet-a3", disciplina: "Banco de Dados & SQL", titulo: "GROUP BY, HAVING e propriedades ACID" },
      { id: "cet-a4", disciplina: "Segurança da Informação", titulo: "Integridade, MFA e não repúdio" }
    ]
  },
  {
    id: "trf3",
    orgao: "TRF3",
    cargo: "Analista Judiciário — Suporte em TI (35368020)",
    banca: "VUNESP",
    janelaProva: "Acompanhar edital",
    prioridade: "Alta",
    pesos: [
      { disciplina: "Direito Constitucional", peso: 25 },
      { disciplina: "Direito Administrativo", peso: 25 },
      { disciplina: "Segurança da Informação", peso: 25 },
      { disciplina: "Governança de TI", peso: 25 }
    ],
    focoAtual: "Suporte, governança, segurança, atos administrativos e princípios constitucionais.",
    aulas: [
      { id: "trf3-a1", disciplina: "Direito Constitucional", titulo: "Direitos sociais (art. 6º) e princípios (art. 37)" },
      { id: "trf3-a2", disciplina: "Segurança da Informação", titulo: "Controles de acesso e autenticação" },
      { id: "trf3-a3", disciplina: "Governança de TI", titulo: "Gerenciamento de serviços e suporte" }
    ]
  },
  {
    id: "trt4",
    orgao: "TRT 4ª Região",
    cargo: "Técnico Judiciário — TI (126835205)",
    banca: "FCC",
    janelaProva: "Acompanhar edital",
    prioridade: "Média-Alta",
    pesos: [
      { disciplina: "Governança de TI", peso: 30 },
      { disciplina: "Banco de Dados & SQL", peso: 25 },
      { disciplina: "Direito Administrativo", peso: 25 },
      { disciplina: "Raciocínio Lógico", peso: 20 }
    ],
    focoAtual: "ITIL 4, SQL, organização administrativa e raciocínio lógico.",
    aulas: [
      { id: "trt4-a1", disciplina: "Banco de Dados & SQL", titulo: "Consultas SQL e filtros de agregação" },
      { id: "trt4-a2", disciplina: "Direito Administrativo", titulo: "LAI (Lei 12.527/2011) e publicidade" },
      { id: "trt4-a3", disciplina: "Raciocínio Lógico", titulo: "Condicional e contrapositiva" }
    ]
  },
  {
    id: "saude-fns",
    orgao: "Fundo Nacional de Saúde / MS",
    cargo: "Analista de Dados e Controle de Qualidade (3980046744)",
    banca: "Instituto Avalia",
    janelaProva: "Acompanhar cronograma oficial",
    prioridade: "Média-Alta",
    pesos: [
      { disciplina: "Banco de Dados & SQL", peso: 30 },
      { disciplina: "Gestão de Projetos", peso: 25 },
      { disciplina: "Direito Administrativo", peso: 25 },
      { disciplina: "Legislação (LGPD)", peso: 20 }
    ],
    focoAtual: "Qualidade de dados, consultas SQL, EAP/WBS e transparência pública.",
    aulas: [
      { id: "fns-a1", disciplina: "Banco de Dados & SQL", titulo: "Qualidade e integridade de dados" },
      { id: "fns-a2", disciplina: "Gestão de Projetos", titulo: "EAP / WBS e escopo do projeto" },
      { id: "fns-a3", disciplina: "Legislação (LGPD)", titulo: "Tratamento de dados no Poder Público" }
    ]
  },
  {
    id: "saude-admin",
    orgao: "Ministério da Saúde (Admin)",
    cargo: "Técnico Administrativo (3970036636)",
    banca: "Instituto Avalia",
    janelaProva: "Acompanhar edital",
    prioridade: "Média",
    pesos: [
      { disciplina: "Direito Administrativo", peso: 30 },
      { disciplina: "Legislação (LGPD & Licitações)", peso: 30 },
      { disciplina: "Direito Constitucional", peso: 20 },
      { disciplina: "Gestão de Projetos", peso: 20 }
    ],
    focoAtual: "Lei 14.133/2021, LGPD, LAI e rotinas administrativas no serviço público.",
    aulas: [
      { id: "msa-a1", disciplina: "Legislação (Licitações)", titulo: "Contratações públicas e modalidades" },
      { id: "msa-a2", disciplina: "Direito Administrativo", titulo: "Princípios e atos administrativos" },
      { id: "msa-a3", disciplina: "Gestão de Projetos", titulo: "Organização de entregas e indicadores" }
    ]
  },
  {
    id: "tjsp",
    orgao: "TJSP",
    cargo: "Oficial de Justiça",
    banca: "VUNESP (histórico)",
    janelaProva: "Acompanhar edital",
    prioridade: "Média",
    pesos: [
      { disciplina: "Direito Constitucional", peso: 35 },
      { disciplina: "Direito Administrativo", peso: 30 },
      { disciplina: "Raciocínio Lógico", peso: 20 },
      { disciplina: "Legislação (LGPD)", peso: 15 }
    ],
    focoAtual: "Arts. 5º, 6º e 37, autotutela, equivalências e negações lógicas.",
    aulas: [
      { id: "tjsp-a1", disciplina: "Direito Constitucional", titulo: "Art. 5º, 6º e 37 da CF/88" },
      { id: "tjsp-a2", disciplina: "Direito Administrativo", titulo: "Anulação, revogação e autotutela" },
      { id: "tjsp-a3", disciplina: "Raciocínio Lógico", titulo: "Tabelas-verdade e equivalências" }
    ]
  }
];
