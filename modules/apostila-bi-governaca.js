
(function () {
  window.APOSTILAS_BIBLIOTECA = Array.isArray(window.APOSTILAS_BIBLIOTECA)
    ? window.APOSTILAS_BIBLIOTECA
    : [];

  const apostila = {
    id: "sp-aguas-bi-governanca-dados",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Específicos",
    banca: "FGV",
    titulo: "Business Intelligence e Governança de Dados",
    subtitulo: "Visualização, dashboards, ciclo de vida, qualidade, metadados, segurança e privacidade",

    modulos: [
      {
        id: "bi-mod-1",
        titulo: "Fundamentos de Business Intelligence",
        resumoCurto: "Conceitos de BI, dados, informações e apoio à tomada de decisão.",
        secoes: [
          {
            heading: "1. O que é Business Intelligence?",
            texto: "Business Intelligence (BI), ou Inteligência de Negócios, reúne processos, tecnologias e ferramentas utilizados para transformar dados em informações úteis à tomada de decisão. O BI permite organizar, analisar e apresentar informações de maneira compreensível.",
            bullets: [
              "Coleta dados de diferentes fontes.",
              "Organiza e transforma dados em informações.",
              "Permite acompanhar indicadores de desempenho.",
              "Facilita a identificação de tendências e problemas.",
              "Apoia decisões estratégicas, táticas e operacionais."
            ]
          },
          {
            heading: "2. Dados, informação e conhecimento",
            texto: "Dados são registros brutos. Quando são organizados e contextualizados, tornam-se informações. O conhecimento surge da interpretação dessas informações e da experiência aplicada à tomada de decisão.",
            tabela: {
              colunas: ["Conceito", "Significado", "Exemplo hídrico"],
              linhas: [
                ["Dado", "Registro isolado", "Reservatório: 65%"],
                ["Informação", "Dado contextualizado", "Reservatório está com 65% da capacidade"],
                ["Conhecimento", "Interpretação aplicada", "Avaliar necessidade de medidas preventivas"]
              ]
            }
          },
          {
            heading: "3. Processo de BI",
            texto: "Um processo de BI transforma dados de origem em informações acessíveis aos usuários e gestores.",
            bullets: [
              "Fontes de dados: bancos relacionais, planilhas, sistemas operacionais e APIs.",
              "Integração: reúne dados de diferentes origens.",
              "Tratamento: corrige inconsistências e organiza os registros.",
              "Armazenamento: mantém os dados preparados para consulta.",
              "Análise: identifica indicadores, padrões e tendências.",
              "Apresentação: disponibiliza resultados em relatórios e dashboards."
            ]
          },
          {
            heading: "4. BI no contexto da SP Águas",
            texto: "A aplicação de BI pode facilitar o acompanhamento de informações sobre recursos hídricos e processos regulatórios.",
            bullets: [
              "Monitoramento de níveis de reservatórios.",
              "Acompanhamento de outorgas concedidas e vigentes.",
              "Indicadores de fiscalização por região.",
              "Análise de solicitações e prazos de atendimento.",
              "Identificação de situações que exigem atenção dos gestores."
            ],
            alertaFgv: "BI não é apenas a construção de gráficos. Envolve coleta, integração, tratamento, análise e apresentação de dados para apoiar decisões."
          }
        ]
      },
      {
        id: "bi-mod-2",
        titulo: "Visualização de Dados, Gráficos e Dashboards",
        resumoCurto: "Escolha de gráficos, indicadores, painéis interativos e interpretação visual.",
        secoes: [
          {
            heading: "1. O que é visualização de dados?",
            texto: "Visualização de dados é a representação gráfica de informações para facilitar sua compreensão, comparação e interpretação. Uma boa visualização evidencia padrões sem distorcer os dados.",
            bullets: [
              "Facilita a leitura de grandes conjuntos de dados.",
              "Ajuda a identificar tendências e variações.",
              "Permite comparar categorias e períodos.",
              "Pode revelar valores atípicos e inconsistências."
            ]
          },
          {
            heading: "2. Principais tipos de gráficos",
            tabela: {
              colunas: ["Gráfico", "Finalidade", "Exemplo"],
              linhas: [
                ["Colunas ou barras", "Comparar categorias", "Outorgas por município"],
                ["Linhas", "Analisar evolução temporal", "Nível de reservatório por mês"],
                ["Setores (pizza)", "Mostrar composição percentual", "Distribuição de solicitações por situação"],
                ["Dispersão", "Observar relação entre variáveis", "Precipitação e volume armazenado"],
                ["Histograma", "Visualizar distribuição de frequências", "Distribuição de vazões registradas"]
              ]
            }
          },
          {
            heading: "3. Como escolher um gráfico",
            texto: "A escolha depende do tipo de dado e da pergunta que se deseja responder.",
            bullets: [
              "Comparação entre municípios: gráfico de barras.",
              "Evolução de indicadores ao longo do tempo: gráfico de linhas.",
              "Composição de um total: gráfico de setores, quando houver poucas categorias.",
              "Relação entre duas variáveis numéricas: gráfico de dispersão.",
              "Distribuição de valores: histograma."
            ],
            alertaFgv: "Um gráfico inadequado pode dificultar a interpretação. A escolha deve considerar a finalidade da análise, o tipo de variável e a quantidade de categorias."
          },
          {
            heading: "4. Dashboards e painéis interativos",
            texto: "Dashboard é um painel visual que reúne indicadores, gráficos e informações relevantes em uma única interface. Dashboards interativos permitem que o usuário explore os dados por filtros, períodos e categorias.",
            bullets: [
              "Indicadores ou KPIs: métricas utilizadas para acompanhar objetivos e resultados.",
              "Filtros: permitem selecionar períodos, regiões, categorias ou situações.",
              "Segmentações: permitem analisar diferentes recortes dos dados.",
              "Atualização: pode ocorrer em tempo real ou em intervalos programados, conforme a arquitetura.",
              "Interatividade: permite explorar informações sem precisar criar um relatório novo a cada consulta."
            ]
          },
          {
            heading: "5. Indicadores e KPIs",
            texto: "KPI significa Key Performance Indicator, ou Indicador-Chave de Desempenho. É utilizado para acompanhar o desempenho em relação a objetivos definidos.",
            bullets: [
              "Quantidade de outorgas analisadas.",
              "Percentual de solicitações atendidas no prazo.",
              "Número de fiscalizações realizadas.",
              "Tempo médio de análise de processos.",
              "Quantidade de ocorrências pendentes."
            ],
            codigoSql:
              "// Exemplo conceitual de cálculo de indicador\nconst total = 200;\nconst atendidasNoPrazo = 170;\n\nconst percentual = (atendidasNoPrazo / total) * 100;\n\nconsole.log(percentual + '%');"
          },
          {
            heading: "6. Boas práticas de visualização",
            bullets: [
              "Utilizar títulos claros e informativos.",
              "Identificar unidades de medida e períodos.",
              "Evitar excesso de cores e elementos decorativos.",
              "Manter escalas e proporções coerentes.",
              "Não utilizar eixos truncados de forma a distorcer comparações.",
              "Apresentar a fonte e a data de atualização dos dados."
            ]
          }
        ]
      },
      {
        id: "bi-mod-3",
        titulo: "Governança de Dados e Ciclo de Vida",
        resumoCurto: "Gestão dos dados, responsabilidades, armazenamento, uso, retenção e descarte.",
        secoes: [
          {
            heading: "1. O que é Governança de Dados?",
            texto: "Governança de Dados é o conjunto de políticas, responsabilidades, processos e controles utilizados para assegurar que os dados sejam gerenciados de maneira adequada durante todo o seu ciclo de vida.",
            bullets: [
              "Define responsabilidades sobre os dados.",
              "Estabelece padrões e regras de utilização.",
              "Promove qualidade, segurança e disponibilidade.",
              "Organiza o acesso e o compartilhamento.",
              "Apoia a conformidade com normas e políticas institucionais."
            ],
            alertaFgv: "Governança de dados não se limita à tecnologia. Também envolve pessoas, processos, responsabilidades e regras institucionais."
          },
          {
            heading: "2. Ciclo de vida dos dados",
            texto: "O ciclo de vida representa as etapas pelas quais os dados passam, desde sua criação ou coleta até seu descarte ou preservação.",
            tabela: {
              colunas: ["Etapa", "Descrição"],
              linhas: [
                ["Criação ou coleta", "Obtenção dos dados por sistemas, formulários, sensores ou outras fontes."],
                ["Armazenamento", "Registro em bancos de dados, arquivos ou repositórios."],
                ["Processamento", "Organização, limpeza, transformação e integração."],
                ["Utilização", "Consulta, análise, compartilhamento e geração de informações."],
                ["Retenção", "Manutenção durante o período necessário e autorizado."],
                ["Descarte ou preservação", "Eliminação segura ou guarda conforme obrigações aplicáveis."]
              ]
            }
          },
          {
            heading: "3. Papéis e responsabilidades",
            texto: "A governança estabelece quem pode definir regras, administrar, utilizar e responder pela qualidade dos dados.",
            bullets: [
              "Proprietário do dado (Data Owner): responsável institucional pelas decisões sobre o conjunto de dados.",
              "Administrador ou custodiante: atua na manutenção técnica, armazenamento e controles.",
              "Steward de dados: acompanha padrões, definições e qualidade no domínio de dados.",
              "Usuário: utiliza os dados conforme permissões e regras estabelecidas."
            ]
          },
          {
            heading: "4. Políticas e padrões",
            bullets: [
              "Padronização de nomes e formatos.",
              "Definição de responsáveis pelos conjuntos de dados.",
              "Regras de acesso e compartilhamento.",
              "Procedimentos para correção de inconsistências.",
              "Critérios de retenção e descarte.",
              "Registro de alterações e rastreabilidade."
            ]
          },
          {
            heading: "5. Governança aplicada à SP Águas",
            texto: "Uma estrutura de governança pode organizar bases de dados de outorgas, usuários, reservatórios, bacias hidrográficas e fiscalizações.",
            bullets: [
              "Definir responsáveis por cada base.",
              "Padronizar identificadores de municípios e usuários.",
              "Estabelecer regras para atualização dos registros.",
              "Controlar permissões de consulta e alteração.",
              "Registrar a origem e a data de atualização das informações."
            ]
          }
        ]
      },
      {
        id: "bi-mod-4",
        titulo: "Qualidade de Dados e Metadados",
        resumoCurto: "Dimensões de qualidade, inconsistências, linhagem e documentação dos dados.",
        secoes: [
          {
            heading: "1. Qualidade de dados",
            texto: "Qualidade de dados representa o grau em que os dados atendem às necessidades de utilização. Dados incorretos, incompletos ou desatualizados podem comprometer análises e decisões.",
            tabela: {
              colunas: ["Dimensão", "Significado", "Exemplo"],
              linhas: [
                ["Completude", "Presença dos dados necessários", "Outorga sem município informado"],
                ["Exatidão", "Correspondência com a realidade", "Vazão registrada incorretamente"],
                ["Consistência", "Ausência de contradições", "Datas incompatíveis entre sistemas"],
                ["Atualidade", "Informação atualizada", "Cadastro desatualizado"],
                ["Unicidade", "Ausência de duplicações indevidas", "Mesmo registro cadastrado duas vezes"],
                ["Validade", "Conformidade com regras e formatos", "Data em formato inválido"]
              ]
            }
          },
          {
            heading: "2. Limpeza e validação",
            texto: "A limpeza de dados procura identificar e tratar problemas que prejudicam sua utilização.",
            bullets: [
              "Identificar valores ausentes.",
              "Localizar registros duplicados.",
              "Corrigir formatos inconsistentes.",
              "Validar campos obrigatórios.",
              "Verificar limites e regras de negócio.",
              "Documentar alterações realizadas."
            ],
            codigoSql:
              "import pandas as pd\n\n# Exemplo de limpeza de dados\ndados = pd.read_csv('outorgas.csv')\n\n# Remover duplicidades\ndados = dados.drop_duplicates()\n\n# Identificar valores ausentes\nprint(dados.isna().sum())\n\n# Remover registros sem identificador\ndados = dados.dropna(subset=['id_outorga'])"
          },
          {
            heading: "3. O que são metadados?",
            texto: "Metadados são dados que descrevem outros dados. Eles ajudam a compreender a origem, o significado, a estrutura, o formato e as condições de utilização de um conjunto de dados.",
            bullets: [
              "Nome do conjunto de dados.",
              "Descrição e finalidade.",
              "Responsável pela informação.",
              "Origem ou sistema de procedência.",
              "Data de criação e atualização.",
              "Formato, estrutura e unidade de medida.",
              "Classificação de acesso e restrições de uso."
            ]
          },
          {
            heading: "4. Exemplo de metadados",
            tabela: {
              colunas: ["Campo", "Descrição"],
              linhas: [
                ["Nome", "Cadastro de outorgas"],
                ["Responsável", "Unidade responsável pela base"],
                ["Origem", "Sistema de gestão de outorgas"],
                ["Atualização", "Data da última carga"],
                ["Formato", "CSV ou tabela relacional"],
                ["Unidade", "Vazão em m³/s"],
                ["Acesso", "Conforme classificação e autorização"]
              ]
            }
          },
          {
            heading: "5. Linhagem de dados (Data Lineage)",
            texto: "Linhagem de dados representa o caminho percorrido pelos dados desde sua origem, passando por transformações e integrações, até sua utilização final.",
            bullets: [
              "Permite identificar a origem de uma informação.",
              "Ajuda a rastrear transformações realizadas.",
              "Facilita auditorias e investigação de inconsistências.",
              "Contribui para transparência e confiabilidade."
            ],
            alertaFgv: "Metadados descrevem os dados. Linhagem registra sua trajetória e transformações ao longo dos processos."
          }
        ]
      },
      {
        id: "bi-mod-5",
        titulo: "Segurança, Privacidade e Compartilhamento de Dados",
        resumoCurto: "Acesso, proteção, classificação, LGPD e compartilhamento responsável.",
        secoes: [
          {
            heading: "1. Segurança no armazenamento",
            texto: "A segurança de dados reúne medidas técnicas e administrativas destinadas a proteger informações contra acesso, alteração, divulgação ou destruição não autorizados.",
            bullets: [
              "Controle de acesso por usuário e perfil.",
              "Autenticação para verificar a identidade.",
              "Autorização para definir permissões.",
              "Criptografia para proteger informações.",
              "Backup para possibilitar recuperação.",
              "Registro de eventos e atividades para auditoria."
            ]
          },
          {
            heading: "2. Princípio do menor privilégio",
            texto: "O princípio do menor privilégio determina que cada usuário receba somente as permissões necessárias para realizar suas atividades.",
            bullets: [
              "Reduz o risco de acesso indevido.",
              "Limita alterações não autorizadas.",
              "Diminui o impacto de contas comprometidas.",
              "Facilita a administração de permissões."
            ]
          },
          {
            heading: "3. Privacidade e proteção de dados pessoais",
            texto: "A proteção de dados pessoais exige cuidados no tratamento de informações relacionadas a pessoas naturais identificadas ou identificáveis. A Lei Geral de Proteção de Dados Pessoais (LGPD), Lei nº 13.709/2018, estabelece regras para esse tratamento.",
            bullets: [
              "Finalidade: tratamento para propósitos legítimos, específicos e informados.",
              "Adequação: compatibilidade com as finalidades informadas.",
              "Necessidade: limitação ao mínimo necessário.",
              "Transparência: informações claras sobre o tratamento.",
              "Segurança: medidas técnicas e administrativas de proteção.",
              "Prevenção: medidas para evitar danos."
            ],
            alertaFgv: "Dados públicos não significam necessariamente dados pessoais de livre divulgação. O acesso deve observar as regras de proteção de dados e as hipóteses legais aplicáveis."
          },
          {
            heading: "4. Compartilhamento de bases públicas",
            texto: "O compartilhamento de dados entre órgãos e sistemas deve observar finalidade, competência, necessidade, segurança e regras legais de acesso.",
            bullets: [
              "Verificar a finalidade do compartilhamento.",
              "Avaliar a presença de dados pessoais ou informações protegidas.",
              "Definir responsáveis e permissões.",
              "Utilizar canais seguros de transferência.",
              "Registrar operações relevantes.",
              "Manter documentação sobre origem e utilização."
            ]
          },
          {
            heading: "5. Backup e recuperação",
            texto: "Backup é a cópia de segurança de dados que permite restaurar informações após falhas, incidentes ou perdas.",
            bullets: [
              "Definir periodicidade de cópias.",
              "Armazenar cópias em ambiente protegido.",
              "Controlar acesso aos backups.",
              "Testar periodicamente a restauração.",
              "Documentar procedimentos de recuperação."
            ]
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "bi-q1",
        enunciado: "Qual é a principal finalidade do Business Intelligence (BI)?",
        opcoes: [
          "A) Substituir todos os bancos de dados da organização.",
          "B) Transformar dados em informações para apoiar a tomada de decisão.",
          "C) Eliminar a necessidade de análise humana.",
          "D) Armazenar exclusivamente arquivos de imagem."
        ],
        correta: 1,
        comentario: "BI reúne processos e ferramentas para transformar dados em informações úteis à tomada de decisão."
      },
      {
        id: "bi-q2",
        enunciado: "Qual gráfico é mais adequado para demonstrar a evolução mensal do nível de um reservatório?",
        opcoes: [
          "A) Gráfico de linhas.",
          "B) Gráfico de setores.",
          "C) Organograma.",
          "D) Diagrama de classes."
        ],
        correta: 0,
        comentario: "O gráfico de linhas facilita a visualização da evolução de uma variável ao longo do tempo."
      },
      {
        id: "bi-q3",
        enunciado: "O que caracteriza um dashboard interativo?",
        opcoes: [
          "A) Apresenta somente texto estático.",
          "B) Permite explorar informações por filtros e seleções.",
          "C) Impede a comparação entre períodos.",
          "D) Substitui a coleta de dados."
        ],
        correta: 1,
        comentario: "Dashboards interativos permitem explorar os dados por filtros, períodos e categorias."
      },
      {
        id: "bi-q4",
        enunciado: "Qual alternativa descreve corretamente a governança de dados?",
        opcoes: [
          "A) Apenas a instalação de servidores.",
          "B) Exclusivamente a criação de gráficos.",
          "C) Conjunto de políticas, responsabilidades, processos e controles para gerenciar dados.",
          "D) Eliminação de todos os registros antigos."
        ],
        correta: 2,
        comentario: "Governança envolve pessoas, processos, responsabilidades, políticas e controles sobre os dados."
      },
      {
        id: "bi-q5",
        enunciado: "Qual é a finalidade dos metadados?",
        opcoes: [
          "A) Descrever características, origem, estrutura e contexto dos dados.",
          "B) Apagar registros duplicados automaticamente.",
          "C) Substituir os dados originais.",
          "D) Impedir o compartilhamento de informações."
        ],
        correta: 0,
        comentario: "Metadados são dados que descrevem outros dados e facilitam sua compreensão e utilização."
      },
      {
        id: "bi-q6",
        enunciado: "Uma base apresenta registros duplicados, datas inválidas e campos obrigatórios vazios. Qual atividade deve ser realizada?",
        opcoes: [
          "A) Visualização exclusivamente em gráficos.",
          "B) Limpeza e validação de dados.",
          "C) Exclusão de todos os metadados.",
          "D) Ampliação irrestrita das permissões."
        ],
        correta: 1,
        comentario: "Limpeza e validação identificam e tratam duplicidades, valores ausentes e formatos inconsistentes."
      },
      {
        id: "bi-q7",
        enunciado: "O princípio do menor privilégio determina que:",
        opcoes: [
          "A) Todos os usuários devem ser administradores.",
          "B) As permissões devem ser concedidas conforme a necessidade de cada função.",
          "C) Senhas podem ser compartilhadas entre equipes.",
          "D) Os dados devem ser disponibilizados sem controle."
        ],
        correta: 1,
        comentario: "O menor privilégio limita cada usuário às permissões necessárias para suas atividades."
      },
      {
        id: "bi-q8",
        enunciado: "Qual conceito representa o caminho percorrido pelos dados desde a origem até sua utilização?",
        opcoes: [
          "A) Acurácia.",
          "B) Linhagem de dados (Data Lineage).",
          "C) Segmentação de mercado.",
          "D) Criptografia simétrica."
        ],
        correta: 1,
        comentario: "Data Lineage registra a origem, as transformações e o percurso dos dados."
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

