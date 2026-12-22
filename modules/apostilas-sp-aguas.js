(function () {
  window.APOSTILAS_BIBLIOTECA = Array.isArray(window.APOSTILAS_BIBLIOTECA)
    ? window.APOSTILAS_BIBLIOTECA
    : [];

  // =====================================================
  // APOSTILA 1 — BANCO DE DADOS RELACIONAIS E SQL
  // =====================================================

  const apostilaBancoDados = {
    id: "sp-aguas-bd-relacional",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Específicos",
    banca: "FGV",
    titulo: "Apostila — Banco de Dados Relacionais e SQL",
    subtitulo: "Modelagem, SQL, JOINs, Normalização e ACID",

    modulos: [
      {
        id: "mod-1",
        titulo: "Módulo 1 — Banco de Dados Relacionais",
        resumoCurto: "Conceitos, SGBD, PK/FK, relacionamentos, MER e integridade.",
        secoes: [
          {
            heading: "1. O que é um banco de dados?",
            texto: "Conjunto organizado de informações armazenadas de forma estruturada para consultar, inserir, atualizar e excluir dados.",
            bullets: [
              "Exemplos na SP Águas: municípios de SP, bacias hidrográficas, reservatórios, níveis de água, outorgas, captação e fiscalizações.",
              "Centraliza informações e evita dados espalhados em planilhas soltas."
            ]
          },
          {
            heading: "2. O que é um SGBD?",
            texto: "Sistema Gerenciador de Banco de Dados: software que administra o banco, usuários, permissões, transações e integridade.",
            bullets: [
              "Exemplos: MySQL, PostgreSQL, Oracle Database, Microsoft SQL Server e MariaDB.",
              "Atenção: SQL não é um SGBD; é a linguagem usada para trabalhar com bancos relacionais."
            ]
          },
          {
            heading: "3. Banco de dados relacional, PK e FK",
            texto: "Organiza dados em tabelas com colunas (atributos) e linhas (registros). Primary Key identifica unicamente cada linha; Foreign Key liga tabelas.",
            tabela: {
              colunas: ["id_municipio", "nome", "estado"],
              linhas: [
                ["1", "São Paulo", "SP"],
                ["2", "Campinas", "SP"],
                ["3", "Santos", "SP"]
              ]
            }
          },
          {
            heading: "6. Relacionamentos, MER e Integridade",
            bullets: [
              "Cardinalidades: 1:1 (um para um), 1:N (um para muitos) e N:N (muitos para muitos — exige tabela associativa).",
              "MER: entidades, atributos, relacionamentos e cardinalidades.",
              "Integridades: entidade (identificação única), referencial (FK válida) e domínio (tipos e regras do campo)."
            ]
          }
        ]
      },
      {
        id: "mod-2",
        titulo: "Módulo 2 — SQL: Linguagem de Consulta",
        resumoCurto: "DDL, DML, DQL, DCL, TCL, SELECT, WHERE e GROUP BY / HAVING.",
        secoes: [
          {
            heading: "Categorias de comandos SQL",
            tabela: {
              colunas: ["Categoria", "Finalidade", "Comandos"],
              linhas: [
                ["DDL", "Definição de estruturas", "CREATE, ALTER, DROP"],
                ["DML", "Manipulação de dados", "INSERT, UPDATE, DELETE"],
                ["DQL", "Consulta de dados", "SELECT"],
                ["DCL", "Controle de permissões", "GRANT, REVOKE"],
                ["TCL", "Controle de transações", "COMMIT, ROLLBACK"]
              ]
            }
          },
          {
            heading: "SELECT e WHERE",
            codigoSql:
              "SELECT nome, capacidade\nFROM Reservatorios\nWHERE capacidade > 1000;"
          }
        ]
      },
      {
        id: "mod-3",
        titulo: "Módulo 3 — JOIN: Relacionando Tabelas",
        resumoCurto: "INNER, LEFT, RIGHT e FULL OUTER JOIN.",
        secoes: [
          {
            heading: "Combinação entre tabelas",
            bullets: [
              "INNER JOIN: retorna apenas correspondências nas duas tabelas.",
              "LEFT JOIN: mantém todos os registros da tabela à esquerda.",
              "RIGHT JOIN: mantém todos os registros da tabela à direita.",
              "FULL OUTER JOIN: reúne correspondentes e não correspondentes (quando suportado pelo SGBD)."
            ],
            codigoSql:
              "SELECT R.nome, M.municipio\nFROM Reservatorios R\nINNER JOIN Municipios M\n  ON R.id_municipio = M.id;"
          }
        ]
      },
      {
        id: "mod-4",
        titulo: "Módulo 4 — Normalização",
        resumoCurto: "1FN, 2FN e 3FN para reduzir redundância e anomalias.",
        secoes: [
          {
            heading: "Formas normais essenciais",
            bullets: [
              "1FN: valores atômicos e identificação única.",
              "2FN: 1FN + atributos não chave dependentes da chave primária completa.",
              "3FN: 2FN + sem dependência transitiva entre atributos não chave."
            ]
          }
        ]
      },
      {
        id: "mod-5",
        titulo: "Módulo 5 — Propriedades ACID",
        resumoCurto: "Atomicidade, Consistência, Isolamento e Durabilidade.",
        secoes: [
          {
            heading: "Confiabilidade transacional",
            bullets: [
              "Atomicidade: tudo ou nada.",
              "Consistência: preserva regras de integridade.",
              "Isolamento: transações concorrentes não interferem indevidamente.",
              "Durabilidade: alterações confirmadas persistem após falha."
            ]
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "bd-q1",
        enunciado: "1. Qual comando SQL é utilizado para consultar registros?",
        opcoes: ["INSERT", "SELECT", "UPDATE", "DELETE"],
        correta: 1,
        comentario: "SELECT pertence ao DQL e recupera dados de tabelas."
      },
      {
        id: "bd-q2",
        enunciado: "2. Qual restrição identifica exclusivamente cada registro?",
        opcoes: ["FOREIGN KEY", "CHECK", "PRIMARY KEY", "DEFAULT"],
        correta: 2,
        comentario: "PRIMARY KEY não admite duplicidade nem valor nulo."
      },
      {
        id: "bd-q3",
        enunciado: "3. Qual cláusula filtra grupos após o GROUP BY?",
        opcoes: ["WHERE", "ORDER BY", "HAVING", "SELECT"],
        correta: 2,
        comentario: "WHERE filtra linhas antes do agrupamento; HAVING filtra grupos agregados."
      },
      {
        id: "bd-q4",
        enunciado: "4. Qual propriedade ACID garante que uma transação seja integral ou não aconteça?",
        opcoes: ["Consistência", "Durabilidade", "Isolamento", "Atomicidade"],
        correta: 3,
        comentario: "Atomicidade assegura execução indivisível da transação."
      }
    ]
  };

  // =====================================================
  // APOSTILA 2 — PENSAMENTO ANALÍTICO E CIÊNCIA DE DADOS
  // =====================================================

  const apostilaPensamentoAnalitico = {
    id: "sp-aguas-pensamento-analitico",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Gerais",
    banca: "FGV",
    titulo: "Apostila 1 — Pensamento Analítico, Quantitativo e Ciência de Dados",
    subtitulo: "Diagnóstico, hipóteses, evidências, estatística descritiva e lógica argumentativa",

    modulos: [
      {
        id: "pa-cap-1",
        titulo: "Capítulo 1 — Diagnóstico Organizacional e Causa-Raiz",
        resumoCurto: "Diferença entre sintoma e causa-raiz, Ishikawa e 5 Porquês na regulação.",
        secoes: [
          {
            heading: "Sintoma vs. Causa-Raiz",
            texto: "Diagnóstico organizacional exige separar o efeito visível (sintoma) do mecanismo que o sustenta (causa-raiz). Agir apenas no sintoma reduz o custo no curto prazo, mas não impede a reincidência.",
            bullets: [
              "Exemplo SP Águas: atraso recorrente na análise de outorgas é sintoma; gargalo em validação cadastral sem regra automatizada pode ser causa-raiz.",
              "Ferramentas clássicas: Diagrama de Ishikawa (Espinha de Peixe) para mapear vetores e 5 Porquês para aprofundar encadeamentos."
            ],
            alertaFgv: "A FGV costuma cobrar alternativas que confundem correlação temporal ou etapa do processo com causa-raiz verificável."
          }
        ]
      },
      {
        id: "pa-cap-2",
        titulo: "Capítulo 2 — Formulação de Hipóteses e Cenários",
        resumoCurto: "Hipóteses testáveis, variáveis de controle e análise de cenários.",
        secoes: [
          {
            heading: "Hipóteses e Cenários Regulatórios",
            texto: "Uma hipótese analítica precisa ser refutável por dados. Cenários organizam incertezas externas (hidrologia, demanda, orçamento) para testar resiliência de políticas e automações.",
            bullets: [
              "Exemplo SP Águas: simular cenários de estiagem severa, moderada e normal para priorizar fiscalização de captação.",
              "Evite hipóteses circulares ('o sistema falhou porque estava com falha')."
            ],
            alertaFgv: "Cenário não é previsão pontual de certeza; é um conjunto coerente de premissas para comparar decisões."
          }
        ]
      },
      {
        id: "pa-cap-3",
        titulo: "Capítulo 3 — Decisão Baseada em Evidências",
        resumoCurto: "Critérios objetivos, qualidade da fonte, viés de confirmação e trade-offs.",
        secoes: [
          {
            heading: "Evidência em Políticas e Regulação",
            texto: "Decisão baseada em evidências combina dados válidos, contexto institucional e avaliação de trade-offs — não substitui julgamento ético nem base legal.",
            bullets: [
              "Exemplo SP Águas: cruzar séries históricas de telemetria com autos de infração antes de alterar metas de vistoria.",
              "Amostras enviesadas ou desatualizadas produzem falsa sensação de precisão."
            ],
            alertaFgv: "Desconfie de assertivas absolutas que tratam dados quantitativos como isentos de viés de coleta."
          }
        ]
      },
      {
        id: "pa-cap-4",
        titulo: "Capítulo 4 — Gráficos, Tabelas, Médias, Medianas e Percentuais",
        resumoCurto: "Sensibilidade da média a outliers, mediana, percentuais relativos e leitura de eixos.",
        secoes: [
          {
            heading: "Métricas Descritivas e Armadilhas Visuais",
            texto: "A média aritmética é sensível a valores extremos (outliers); a mediana representa melhor o centro quando há assimetria. Em percentuais, sempre verifique a base de referência.",
            bullets: [
              "Exemplo SP Águas: volumes outorgados por grandes usuários puxam a média para cima; a mediana reflete melhor o perfil típico.",
              "Em gráficos, eixo truncado ou escalas diferentes ampliam artificialmente variações."
            ],
            alertaFgv: "Diferença entre variação em pontos percentuais (p.p.) e variação percentual relativa (%) é clássico de prova."
          },
          {
            heading: "Exemplo Prático em Python",
            codigoSql:
              "import statistics as st\n\noutorgas_m3_h = [12, 15, 18, 20, 450]\nprint('Media:', st.mean(outorgas_m3_h))\nprint('Mediana:', st.median(outorgas_m3_h))"
          }
        ]
      },
      {
        id: "pa-cap-5",
        titulo: "Capítulo 5 — Dedução, Indução, Falácias e Vieses",
        resumoCurto: "Validade dedutiva, generalização indutiva, falácias lógicas e vieses cognitivos.",
        secoes: [
          {
            heading: "Estrutura Argumentativa",
            texto: "Na dedução válida, se as premissas são verdadeiras, a conclusão é necessariamente verdadeira. Na indução, a conclusão é provável, nunca garantida por observações finitas.",
            bullets: [
              "Falácias frequentes: post hoc ergo propter hoc, espantalho, falso dilema e apelo à autoridade.",
              "Vieses cognitivos: confirmação, ancoragem, sobrevivência e disponibilidade."
            ],
            alertaFgv: "Argumento dedutivamente válido pode ter premissa falsa; argumento com premissas verdadeiras ainda pode ser inválido se faltar nexo lógico."
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "pa-q1",
        enunciado: "Em uma série de volumes captados com forte assimetria à direita devido a poucos grandes usuários, qual medida resume melhor o perfil típico sem distorção severa?",
        opcoes: [
          "A) Média aritmética simples",
          "B) Mediana",
          "C) Amplitude total",
          "D) Soma acumulada"
        ],
        correta: 1,
        comentario: "A mediana é robusta a outliers; a média é puxada pelos valores extremos."
      },
      {
        id: "pa-q2",
        enunciado: "Concluir que um programa de fiscalização causou queda de infrações apenas porque ambos ocorreram no mesmo trimestre caracteriza qual problema?",
        opcoes: [
          "A) Viés de confirmação por amostragem estratificada",
          "B) Inferência causal precipitada / falácia post hoc",
          "C) Validade dedutiva por contrapositiva",
          "D) Redundância referencial"
        ],
        correta: 1,
        comentario: "Coocorrência ou sequência temporal não prova causalidade sem controle de variáveis."
      },
      {
        id: "pa-q3",
        enunciado: "Qual afirmação descreve corretamente o papel de uma hipótese em um diagnóstico analítico?",
        opcoes: [
          "A) É uma verdade definitiva já comprovada pelo edital",
          "B) É uma proposição testável que pode ser refutada por evidências",
          "C) Substitui a necessidade de definir variáveis",
          "D) Dispensa a análise de cenários alternativos"
        ],
        correta: 1,
        comentario: "Hipóteses orientam testes empíricos e devem admitir refutação diante dos dados."
      }
    ]
  };

  // =====================================================
  // APOSTILA 3 — GESTÃO E REGULAÇÃO DE RECURSOS HÍDRICOS
  // =====================================================

  const apostilaRecursosHidricos = {
    id: "sp-aguas-gestao-recursos-hidricos",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Gerais",
    banca: "FGV",
    titulo: "Apostila 2 — Gestão e Regulação de Recursos Hídricos",
    subtitulo: "Lei 9.433/1997, SINGREH, Comitês de Bacia, outorga, enquadramento, cobrança e fiscalização",

    modulos: [
      {
        id: "rh-cap-1",
        titulo: "Capítulo 1 — Fundamentos da Lei nº 9.433/1997 (PNRH)",
        resumoCurto: "Domínio público, valor econômico, prioridade em escassez, uso múltiplo e bacia hidrográfica.",
        secoes: [
          {
            heading: "Princípios estruturantes da Política Nacional",
            texto: "A Lei nº 9.433/1997 institui a Política Nacional de Recursos Hídricos e cria o sistema de gerenciamento, estabelecendo diretrizes que orientam a atuação regulatória e o planejamento setorial.",
            bullets: [
              "A água é bem de domínio público e recurso natural limitado, dotado de valor econômico.",
              "Em situações de escassez, o uso prioritário é o consumo humano e a dessedentação de animais.",
              "A gestão deve proporcionar o uso múltiplo das águas, tendo a bacia hidrográfica como unidade territorial e abordagem descentralizada e participativa."
            ],
            alertaFgv: "A FGV costuma testar exceções e trocas de conceitos nos fundamentos do art. 1º — especialmente a hierarquia em escassez (consumo humano e dessedentação de animais) e a ideia de que a água não é propriedade privada."
          }
        ]
      },
      {
        id: "rh-cap-2",
        titulo: "Capítulo 2 — SINGREH e Comitês de Bacia Hidrográfica",
        resumoCurto: "Governança federativa, deliberação participativa, agências e integração de dados.",
        secoes: [
          {
            heading: "Arquitetura institucional e arenas participativas",
            texto: "O SINGREH coordena a gestão integrada das águas, arbitra administrativamente conflitos e estrutura o planejamento, a regulação e o controle de usos.",
            bullets: [
              "Comitês de Bacia Hidrográfica atuam como espaços colegiados de discussão e deliberação na escala da bacia (com Poder Público, usuários e sociedade).",
              "Agências de Água / de Bacia apoiam técnica e administrativamente os comitês, condicionadas à existência prévia do comitê e à viabilidade financeira pela cobrança.",
              "Sistemas de informações hídricas apoiam consistência, atualização e acesso público aos dados de disponibilidade, demanda e fiscalização."
            ],
            alertaFgv: "Para o perfil de TI e Ciência de Dados, observe o princípio de descentralização na coleta com coordenação unificada e acesso público nos sistemas de informação."
          }
        ]
      },
      {
        id: "rh-cap-3",
        titulo: "Capítulo 3 — Outorga, Enquadramento e Cobrança",
        resumoCurto: "Instrumentos econômicos e de controle quantitativo e qualitativo.",
        secoes: [
          {
            heading: "Três instrumentos centrais na operação regulatória",
            texto: "Os instrumentos da política traduzem metas de conservação e alocação em regras verificáveis para usuários e órgãos gestores.",
            bullets: [
              "Enquadramento: classifica corpos de água segundo usos preponderantes para assegurar qualidade compatível e orientar prevenção.",
              "Outorga de direitos de uso: controla aspectos quantitativos e qualitativos (ex.: derivação ou captação para abastecimento ou processos produtivos).",
              "Cobrança pelo uso: reconhece o valor econômico, incentiva racionalização e financia planos, programas e obras prioritariamente na bacia de origem."
            ],
            codigoSql:
              "-- Exemplo conceitual de cruzamento para auditoria regulatória\nSELECT o.id_outorga, o.id_usuario, b.nome_bacia, o.vazao_m3_h\nFROM outorgas o\nJOIN bacias b ON b.id_bacia = o.id_bacia\nWHERE o.status = 'ATIVA';"
          }
        ]
      },
      {
        id: "rh-cap-4",
        titulo: "Capítulo 4 — Regulação, Fiscalização e Política Estadual",
        resumoCurto: "Conformidade, monitoramento, prevenção a eventos extremos e aplicação em SP.",
        secoes: [
          {
            heading: "Da norma ao campo",
            texto: "Na esfera estadual (como a atuação da SP Águas em São Paulo), a regulação depende de cadastros confiáveis, balanço hídrico atualizado e fiscalização de usos sem outorga ou em desacordo com condicionantes.",
            bullets: [
              "Exemplo SP Águas: cruzar bases de outorga, telemetria e autos de infração reduz pontos cegos na fiscalização de captações.",
              "A defesa contra eventos hidrológicos críticos exige integração entre planejamento, alertas e dados operacionais."
            ],
            alertaFgv: "Não confunda outorga (autorização de uso nos termos legais) com transferência de propriedade do recurso hídrico."
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "rh-q1",
        enunciado: "Segundo os fundamentos da Lei nº 9.433/1997, em situação de escassez, qual é o uso prioritário dos recursos hídricos?",
        opcoes: [
          "A) Geração hidrelétrica e navegação",
          "B) Irrigação de grandes culturas exportadoras",
          "C) Consumo humano e dessedentação de animais",
          "D) Diluição de efluentes industriais"
        ],
        correta: 2,
        comentario: "O art. 1º, inciso III, estabelece o consumo humano e a dessedentação de animais como prioridade em escassez."
      },
      {
        id: "rh-q2",
        enunciado: "Qual é a destinação prioritária dos recursos arrecadados com a cobrança pelo uso de recursos hídricos?",
        opcoes: [
          "A) Caixa único do Tesouro sem vínculo territorial",
          "B) Aplicação prioritária na bacia hidrográfica em que foram gerados",
          "C) Distribuição igualitária entre todos os municípios do país",
          "D) Pagamento exclusivo de multas ambientais"
        ],
        correta: 1,
        comentario: "A cobrança financia estudos, programas, projetos e obras previstos nos planos de recursos hídricos, priorizando a bacia de origem."
      },
      {
        id: "rh-q3",
        enunciado: "Qual condição é exigida para a criação de uma Agência de Água nos termos da Lei nº 9.433/1997?",
        opcoes: [
          "A) Dispensa de comitê de bacia quando houver outorga estadual",
          "B) Prévia existência de Comitê de Bacia e viabilidade financeira pela cobrança",
          "C) Autorização exclusiva por decreto municipal",
          "D) Substituição do plano de bacia por relatório anual"
        ],
        correta: 1,
        comentario: "A criação da agência pressupõe comitê prévio e sustentabilidade financeira associada à cobrança na área de atuação."
      }
    ]
  };

  // =====================================================
  // REGISTRO DAS TRÊS APOSTILAS NA BIBLIOTECA
  // =====================================================

  [
    apostilaBancoDados,
    apostilaPensamentoAnalitico,
    apostilaRecursosHidricos
  ].forEach((apostila) => {
    const idx = window.APOSTILAS_BIBLIOTECA.findIndex(
      (item) => item.id === apostila.id
    );

    if (idx >= 0) {
      window.APOSTILAS_BIBLIOTECA[idx] = apostila;
    } else {
      window.APOSTILAS_BIBLIOTECA.push(apostila);
    }
  });

})();
