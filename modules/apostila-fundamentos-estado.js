
(function () {
  window.APOSTILAS_BIBLIOTECA = Array.isArray(window.APOSTILAS_BIBLIOTECA)
    ? window.APOSTILAS_BIBLIOTECA
    : [];

  const apostila = {
    id: "sp-aguas-fundamentos-estado-direito-etica",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Gerais",
    banca: "FGV",
    titulo: "Fundamentos do Estado, Direito Administrativo e Ética",
    subtitulo: "Organização do Estado, Administração Pública, integridade, transparência e accountability",

    modulos: [
      {
        id: "estado-cap-1",
        titulo: "Capítulo 1 — Organização do Estado e da Administração Pública",
        resumoCurto: "Estado, Administração Pública, princípios constitucionais e organização administrativa.",
        secoes: [
          {
            heading: "1. Estado, Governo e Administração Pública",
            texto: "Estado é a organização político-jurídica de uma sociedade em determinado território, dotada de soberania. Governo é o conjunto de órgãos e autoridades responsáveis pela direção política do Estado. Administração Pública é a estrutura e a atividade destinadas à execução das funções administrativas e à realização do interesse público.",
            tabela: {
              colunas: ["Conceito", "Significado", "Exemplo"],
              linhas: [
                ["Estado", "Organização política e jurídica soberana.", "República Federativa do Brasil."],
                ["Governo", "Direção política e definição de prioridades.", "Formulação de políticas públicas."],
                ["Administração Pública", "Execução das atividades administrativas.", "Prestação de serviços e fiscalização."]
              ]
            }
          },
          {
            heading: "2. Administração Pública: sentido amplo e estrito",
            texto: "Em sentido amplo, a Administração Pública abrange os órgãos de governo que exercem função política e os órgãos administrativos que executam atividades. Em sentido estrito, compreende os órgãos, entidades e agentes que exercem função administrativa.",
            bullets: [
              "Sentido amplo: inclui funções políticas e administrativas.",
              "Sentido estrito: concentra-se na função administrativa.",
              "A Administração deve atuar conforme a Constituição e as leis."
            ]
          },
          {
            heading: "3. Princípios constitucionais — LIMPE",
            texto: "O artigo 37 da Constituição Federal estabelece os princípios expressos que devem ser observados pela Administração Pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios.",
            tabela: {
              colunas: ["Princípio", "Significado", "Exemplo"],
              linhas: [
                ["Legalidade", "A Administração atua conforme a lei e o ordenamento jurídico.", "Agente público não pode criar obrigação sem fundamento legal."],
                ["Impessoalidade", "Atuação orientada ao interesse público, sem favorecimentos pessoais.", "Não utilizar publicidade oficial para promoção pessoal."],
                ["Moralidade", "Conduta administrativa ética, honesta e proba.", "Não utilizar o cargo para obter vantagem indevida."],
                ["Publicidade", "Transparência e divulgação dos atos, ressalvadas hipóteses legais de sigilo.", "Publicação de informações administrativas."],
                ["Eficiência", "Busca de bons resultados com qualidade e uso adequado dos recursos.", "Simplificar procedimentos e reduzir desperdícios."]
              ]
            },
            alertaFgv: "A sigla LIMPE representa Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência. A eficiência foi incluída expressamente pela Emenda Constitucional nº 19/1998."
          },
          {
            heading: "4. Legalidade: Administração e particular",
            texto: "O princípio da legalidade possui aplicação específica na Administração Pública. Enquanto o particular pode fazer tudo aquilo que a lei não proíbe, o agente público deve atuar com fundamento no ordenamento jurídico e dentro de suas competências.",
            bullets: [
              "Particular: autonomia dentro dos limites legais.",
              "Administração: atuação vinculada à competência e à finalidade pública.",
              "O agente não pode agir fora dos limites de sua atribuição."
            ]
          },
          {
            heading: "5. Administração Direta",
            texto: "A Administração Direta é formada pelos órgãos integrantes das pessoas políticas: União, Estados, Distrito Federal e Municípios. Os órgãos não possuem personalidade jurídica própria; integram a estrutura da respectiva pessoa política.",
            bullets: [
              "Ministérios e secretarias são exemplos de órgãos.",
              "A atuação ocorre dentro da estrutura da pessoa política.",
              "A criação e a organização de órgãos obedecem às normas constitucionais e legais."
            ]
          },
          {
            heading: "6. Administração Indireta",
            texto: "A Administração Indireta é formada por entidades dotadas de personalidade jurídica própria, criadas ou autorizadas por lei para desempenhar atividades administrativas específicas.",
            tabela: {
              colunas: ["Entidade", "Características gerais"],
              linhas: [
                ["Autarquia", "Pessoa jurídica de direito público, criada diretamente por lei, para desempenhar atividades típicas da Administração."],
                ["Fundação pública", "Entidade destinada a atividades de interesse público, com regime jurídico definido conforme sua instituição."],
                ["Empresa pública", "Pessoa jurídica de direito privado, com capital integralmente público."],
                ["Sociedade de economia mista", "Pessoa jurídica de direito privado, constituída como sociedade anônima, com maioria das ações com direito a voto pertencente ao Poder Público."]
              ]
            }
          },
          {
            heading: "7. Agências reguladoras e autarquias",
            texto: "Agências reguladoras são entidades da Administração Indireta, constituídas como autarquias sob regime especial, com atribuições de regulação e fiscalização em setores definidos pela legislação.",
            bullets: [
              "Exercem competências regulatórias previstas em lei.",
              "Podem editar normas técnicas dentro de suas competências legais.",
              "Fiscalizam atividades e serviços regulados.",
              "Possuem autonomia reforçada nos limites legais.",
              "Estão sujeitas aos mecanismos de controle previstos no ordenamento."
            ],
            alertaFgv: "Autonomia de uma agência reguladora não significa soberania ou ausência de controle. Sua atuação permanece subordinada à Constituição e à legislação."
          },
          {
            heading: "8. Centralização, descentralização e desconcentração",
            tabela: {
              colunas: ["Conceito", "Descrição", "Exemplo"],
              linhas: [
                ["Centralização", "O próprio ente político executa a atividade por seus órgãos.", "Secretaria estadual executando uma atividade administrativa."],
                ["Descentralização", "A atividade é atribuída a outra pessoa jurídica.", "Criação de uma autarquia para executar atividade específica."],
                ["Desconcentração", "Distribuição interna de competências entre órgãos da mesma pessoa jurídica.", "Criação de departamentos dentro de uma secretaria."]
              ]
            },
            alertaFgv: "Descentralização envolve pessoas jurídicas distintas. Desconcentração distribui competências dentro da mesma pessoa jurídica."
          },
          {
            heading: "9. Aplicação ao contexto da SP Águas",
            texto: "A SP Águas é uma agência estadual com competências institucionais próprias. Sua estrutura e atuação devem observar os princípios constitucionais, as normas que organizam a Administração Indireta e os mecanismos de controle público.",
            bullets: [
              "Legalidade: decisões regulatórias devem ter fundamento jurídico.",
              "Impessoalidade: fiscalização sem favorecimento de usuários.",
              "Moralidade: prevenção de conflitos de interesses.",
              "Publicidade: divulgação de informações públicas.",
              "Eficiência: melhoria dos processos e serviços regulatórios."
            ]
          }
        ]
      },
      {
        id: "estado-cap-2",
        titulo: "Capítulo 2 — Ética no Serviço Público e Integridade",
        resumoCurto: "Conduta ética, conflito de interesses, compliance e controles internos.",
        secoes: [
          {
            heading: "1. Ética e moral",
            texto: "Ética é a reflexão sobre valores, princípios e critérios que orientam a conduta humana. Moral corresponde ao conjunto de normas e valores adotados por uma sociedade ou grupo em determinado contexto.",
            bullets: [
              "Ética orienta a reflexão sobre o que é correto e justo.",
              "Moral reúne valores e regras de comportamento social.",
              "A conduta do agente público deve respeitar o interesse coletivo."
            ]
          },
          {
            heading: "2. Ética no serviço público",
            texto: "A ética no serviço público exige que o agente atue com honestidade, responsabilidade, respeito, imparcialidade e compromisso com o interesse público. O exercício da função não deve ser utilizado para obtenção de vantagens particulares.",
            bullets: [
              "Tratar os cidadãos com respeito e igualdade.",
              "Utilizar recursos públicos de maneira responsável.",
              "Proteger informações conforme as regras de acesso e sigilo.",
              "Evitar favorecimentos e discriminações.",
              "Comunicar irregularidades pelos canais adequados.",
              "Cumprir deveres e responsabilidades do cargo ou função."
            ]
          },
          {
            heading: "3. Conflito de interesses",
            texto: "Conflito de interesses ocorre quando interesses privados podem comprometer ou influenciar indevidamente o exercício imparcial das atribuições públicas. A situação deve ser identificada e tratada conforme a legislação e as regras institucionais aplicáveis.",
            bullets: [
              "Favorecer empresa de familiar em procedimento administrativo.",
              "Utilizar informação privilegiada para obter vantagem particular.",
              "Atuar em decisão pública na qual exista interesse privado conflitante.",
              "Receber benefício indevido de pessoa ou organização interessada em decisão do agente."
            ],
            alertaFgv: "A existência de conflito de interesses deve ser avaliada conforme as circunstâncias e as regras aplicáveis. Não é necessário que a vantagem indevida já tenha sido concretizada para que uma situação de risco mereça tratamento."
          },
          {
            heading: "4. Integridade pública",
            texto: "Integridade pública envolve a adoção de mecanismos destinados a prevenir, detectar e corrigir desvios de conduta, fraudes, corrupção e outras irregularidades no exercício das atividades públicas.",
            bullets: [
              "Comprometimento da alta administração.",
              "Definição de padrões de conduta.",
              "Identificação e avaliação de riscos.",
              "Canais de denúncia e proteção contra retaliação, conforme as regras aplicáveis.",
              "Capacitação e comunicação institucional.",
              "Monitoramento e aperfeiçoamento dos controles."
            ]
          },
          {
            heading: "5. Compliance no setor público",
            texto: "Compliance corresponde à atuação em conformidade com leis, regulamentos, normas internas e padrões éticos. Na Administração Pública, programas de integridade buscam fortalecer a prevenção, a identificação e a resposta a irregularidades.",
            tabela: {
              colunas: ["Elemento", "Finalidade"],
              linhas: [
                ["Prevenção", "Reduzir a possibilidade de irregularidades."],
                ["Detecção", "Identificar indícios de desvios e falhas."],
                ["Resposta", "Apurar fatos e adotar providências cabíveis."],
                ["Monitoramento", "Avaliar a efetividade dos controles e melhorias."]
              ]
            }
          },
          {
            heading: "6. Controle interno",
            texto: "Controle interno é o conjunto de procedimentos, estruturas e mecanismos instituídos para apoiar o cumprimento dos objetivos organizacionais, proteger recursos, assegurar confiabilidade das informações e reduzir riscos.",
            bullets: [
              "Verificar a conformidade de procedimentos.",
              "Acompanhar a execução de atividades.",
              "Identificar riscos e fragilidades.",
              "Prevenir erros, fraudes e desperdícios.",
              "Apoiar a prestação de contas e a tomada de decisão."
            ]
          },
          {
            heading: "7. Controle interno, externo e social",
            tabela: {
              colunas: ["Tipo", "Características"],
              linhas: [
                ["Interno", "Exercido no âmbito da própria estrutura de cada Poder ou entidade, conforme suas competências."],
                ["Externo", "Exercido por órgãos constitucionalmente competentes, como o Poder Legislativo com auxílio dos Tribunais de Contas."],
                ["Social", "Realizado pela sociedade por meio de participação, acompanhamento e fiscalização da gestão pública."]
              ]
            }
          },
          {
            heading: "8. Exemplo aplicado à SP Águas",
            texto: "Imagine que um servidor participe da análise de um processo de fiscalização envolvendo uma empresa com a qual possui relação particular relevante. A situação deve ser comunicada e tratada conforme as regras de conflito de interesses, impedimento e integridade aplicáveis.",
            bullets: [
              "Identificar a situação de risco.",
              "Comunicar a autoridade ou instância competente.",
              "Evitar atuação incompatível com a imparcialidade exigida.",
              "Registrar as providências adotadas.",
              "Preservar a transparência e a rastreabilidade do procedimento."
            ]
          }
        ]
      },
      {
        id: "estado-cap-3",
        titulo: "Capítulo 3 — Transparência e Lei de Acesso à Informação",
        resumoCurto: "Lei nº 12.527/2011, transparência ativa e passiva e controle social.",
        secoes: [
          {
            heading: "1. O que é a Lei de Acesso à Informação?",
            texto: "A Lei nº 12.527/2011 regulamenta o direito constitucional de acesso à informação pública. Estabelece procedimentos para que pessoas físicas e jurídicas obtenham informações produzidas ou custodiadas por órgãos e entidades públicas, observadas as hipóteses legais de restrição.",
            bullets: [
              "Fortalece a transparência da Administração Pública.",
              "Permite o controle social da gestão.",
              "Abrange órgãos públicos e entidades sujeitas à lei.",
              "O acesso é a regra e o sigilo é a exceção, nos termos legais."
            ]
          },
          {
            heading: "2. Transparência ativa",
            texto: "Transparência ativa é a divulgação de informações de interesse coletivo ou geral por iniciativa do próprio órgão ou entidade, independentemente de solicitação individual.",
            bullets: [
              "Publicação de despesas e receitas.",
              "Divulgação de estrutura organizacional e competências.",
              "Disponibilização de informações sobre programas e ações.",
              "Publicação de licitações, contratos e resultados.",
              "Divulgação de canais de atendimento e informações institucionais."
            ],
            alertaFgv: "Na transparência ativa, o órgão divulga as informações espontaneamente, sem esperar um pedido do cidadão."
          },
          {
            heading: "3. Transparência passiva",
            texto: "Transparência passiva ocorre quando o órgão ou entidade responde a pedidos de acesso à informação apresentados por interessados, observando os procedimentos e prazos previstos na legislação.",
            bullets: [
              "O interessado apresenta um pedido de informação.",
              "O órgão analisa se a informação está disponível e se há restrição legal.",
              "A resposta deve observar os prazos e procedimentos aplicáveis.",
              "Se o acesso for negado, devem ser informadas as razões e as possibilidades de recurso."
            ],
            alertaFgv: "Transparência passiva depende de solicitação do interessado. Não deve ser confundida com a publicação espontânea de informações."
          },
          {
            heading: "4. Pedido de acesso à informação",
            texto: "O pedido deve conter a identificação do requerente e a especificação da informação solicitada, sem exigência de justificativa dos motivos determinantes da solicitação.",
            bullets: [
              "O pedido pode ser apresentado pelos meios disponibilizados pelo órgão.",
              "A identificação do requerente deve observar os requisitos legais.",
              "O órgão não pode exigir que o cidadão explique por que deseja a informação.",
              "A informação disponível deve ser fornecida imediatamente, quando possível.",
              "Quando não for possível o acesso imediato, aplicam-se os prazos legais."
            ]
          },
          {
            heading: "5. Prazos previstos na LAI",
            texto: "Quando não for possível conceder acesso imediato, o órgão ou entidade deve responder no prazo legal, observadas as hipóteses de prorrogação.",
            tabela: {
              colunas: ["Situação", "Prazo"],
              linhas: [
                ["Acesso imediato", "Sempre que a informação estiver disponível."],
                ["Resposta ao pedido", "Até 20 dias."],
                ["Prorrogação", "Mais 10 dias, mediante justificativa expressa e comunicação ao requerente."]
              ]
            },
            alertaFgv: "Memorize: 20 dias para resposta, prorrogáveis por mais 10 dias mediante justificativa expressa."
          },
          {
            heading: "6. Hipóteses de restrição de acesso",
            texto: "O direito de acesso não é absoluto. A legislação estabelece hipóteses de proteção de informações pessoais e de classificação de informações cujo sigilo seja necessário à segurança da sociedade e do Estado.",
            bullets: [
              "Informações pessoais relacionadas à intimidade, vida privada, honra e imagem possuem proteção legal.",
              "Informações classificadas podem ter acesso restrito conforme os requisitos legais.",
              "A negativa de acesso deve apresentar fundamento legal.",
              "Quando apenas parte do documento estiver protegida, deve ser avaliada a possibilidade de fornecer a parte não sigilosa, com ocultação do trecho restrito."
            ]
          },
          {
            heading: "7. Classificação de informações sigilosas",
            tabela: {
              colunas: ["Grau", "Prazo máximo de restrição"],
              linhas: [
                ["Reservada", "5 anos"],
                ["Secreta", "15 anos"],
                ["Ultrassecreta", "25 anos"]
              ]
            },
            alertaFgv: "A LAI prevê três graus de classificação: reservada, secreta e ultrassecreta. Os prazos máximos são, respectivamente, 5, 15 e 25 anos."
          },
          {
            heading: "8. Controle social e accountability",
            texto: "Controle social é a participação da sociedade no acompanhamento e fiscalização da atuação estatal. Accountability envolve o dever de prestar contas, explicar decisões e assumir responsabilidades pelos atos praticados.",
            bullets: [
              "Disponibilização de dados públicos.",
              "Participação em consultas e audiências públicas.",
              "Acompanhamento de despesas e contratos.",
              "Atuação de conselhos e canais de participação.",
              "Prestação de contas sobre resultados e decisões administrativas."
            ]
          },
          {
            heading: "9. Transparência nas entidades reguladoras",
            texto: "A transparência das entidades reguladoras permite que a sociedade acompanhe decisões, fiscalizações, indicadores e resultados institucionais, respeitadas as restrições legais de acesso.",
            bullets: [
              "Publicação de informações sobre atividades regulatórias.",
              "Divulgação de relatórios e indicadores institucionais.",
              "Disponibilização de canais de atendimento e participação.",
              "Registro e fundamentação de decisões.",
              "Proteção de dados pessoais e informações legalmente sigilosas."
            ]
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "estado-q1",
        enunciado: "O princípio constitucional que determina que a Administração Pública atue conforme a lei e o ordenamento jurídico é o da:",
        opcoes: [
          "A) Publicidade.",
          "B) Legalidade.",
          "C) Eficiência.",
          "D) Impessoalidade."
        ],
        correta: 1,
        comentario: "A legalidade exige que a atuação administrativa tenha fundamento jurídico e respeite as competências e os limites estabelecidos pelo ordenamento."
      },
      {
        id: "estado-q2",
        enunciado: "A criação de departamentos dentro da estrutura de uma mesma secretaria, com distribuição interna de competências, caracteriza:",
        opcoes: [
          "A) Descentralização.",
          "B) Privatização.",
          "C) Desconcentração.",
          "D) Delegação legislativa."
        ],
        correta: 2,
        comentario: "Desconcentração é a distribuição interna de competências entre órgãos de uma mesma pessoa jurídica."
      },
      {
        id: "estado-q3",
        enunciado: "Uma entidade da Administração Indireta, com personalidade jurídica de direito público, criada diretamente por lei para desempenhar atividade administrativa típica, é uma:",
        opcoes: [
          "A) Autarquia.",
          "B) Empresa pública.",
          "C) Sociedade de economia mista.",
          "D) Organização privada."
        ],
        correta: 0,
        comentario: "Autarquias são pessoas jurídicas de direito público criadas diretamente por lei para exercer atividades administrativas típicas."
      },
      {
        id: "estado-q4",
        enunciado: "Um servidor participa de uma decisão administrativa na qual possui interesse privado que pode comprometer sua imparcialidade. A situação está relacionada a:",
        opcoes: [
          "A) Eficiência operacional.",
          "B) Conflito de interesses.",
          "C) Transparência ativa.",
          "D) Desconcentração."
        ],
        correta: 1,
        comentario: "O conflito de interesses envolve a possibilidade de interesses privados influenciarem indevidamente o exercício da função pública."
      },
      {
        id: "estado-q5",
        enunciado: "Um órgão publica espontaneamente em seu portal informações sobre despesas, contratos e estrutura organizacional. Essa prática representa:",
        opcoes: [
          "A) Transparência passiva.",
          "B) Sigilo administrativo.",
          "C) Transparência ativa.",
          "D) Controle exclusivamente externo."
        ],
        correta: 2,
        comentario: "Transparência ativa é a divulgação espontânea de informações de interesse coletivo ou geral pelo próprio órgão."
      },
      {
        id: "estado-q6",
        enunciado: "Conforme a Lei de Acesso à Informação, quando não for possível conceder acesso imediato, o prazo de resposta é de:",
        opcoes: [
          "A) 5 dias, sem prorrogação.",
          "B) 10 dias, prorrogáveis por mais 10.",
          "C) 20 dias, prorrogáveis por mais 10 mediante justificativa expressa.",
          "D) 30 dias, prorrogáveis automaticamente por mais 30."
        ],
        correta: 2,
        comentario: "A LAI estabelece prazo de até 20 dias, prorrogável por mais 10 dias mediante justificativa expressa e comunicação ao requerente."
      },
      {
        id: "estado-q7",
        enunciado: "A utilização de recursos públicos para promoção pessoal de um agente viola diretamente qual princípio constitucional?",
        opcoes: [
          "A) Impessoalidade.",
          "B) Eficiência.",
          "C) Continuidade.",
          "D) Especialidade."
        ],
        correta: 0,
        comentario: "A impessoalidade impede favorecimentos e promoção pessoal por meio da atuação administrativa."
      },
      {
        id: "estado-q8",
        enunciado: "Qual alternativa descreve melhor a finalidade de um programa de integridade pública?",
        opcoes: [
          "A) Eliminar os mecanismos de fiscalização.",
          "B) Prevenir, detectar e corrigir irregularidades e desvios de conduta.",
          "C) Substituir todas as normas administrativas.",
          "D) Permitir decisões sem registro formal."
        ],
        correta: 1,
        comentario: "Programas de integridade estruturam mecanismos de prevenção, detecção, resposta e monitoramento de riscos e irregularidades."
      },
      {
        id: "estado-q9",
        enunciado: "O dever de explicar decisões, prestar contas e assumir responsabilidade pela atuação administrativa está associado ao conceito de:",
        opcoes: [
          "A) Desconcentração.",
          "B) Accountability.",
          "C) Centralização.",
          "D) Autotutela exclusivamente."
        ],
        correta: 1,
        comentario: "Accountability envolve prestação de contas, transparência, explicação das decisões e responsabilização."
      },
      {
        id: "estado-q10",
        enunciado: "A divulgação de informações públicas mediante solicitação apresentada por um cidadão caracteriza:",
        opcoes: [
          "A) Transparência ativa.",
          "B) Transparência passiva.",
          "C) Publicidade promocional.",
          "D) Sigilo obrigatório."
        ],
        correta: 1,
        comentario: "Transparência passiva ocorre quando o órgão responde a um pedido de acesso à informação."
      }
    ]
  };

  const indice = window.APOSTILAS_BIBLIOTECA.findIndex(
    item => item.id === apostila.id
  );

  if (indice >= 0) {
    window.APOSTILAS_BIBLIOTECA[indice] = apostila;
  } else {
    window.APOSTILAS_BIBLIOTECA.push(apostila);
  }
})();
