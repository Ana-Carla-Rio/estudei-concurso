
(function () {
  "use strict";

  window.APOSTILAS_BIBLIOTECA = Array.isArray(window.APOSTILAS_BIBLIOTECA)
    ? window.APOSTILAS_BIBLIOTECA
    : [];

  const apostila = {
    id: "sp-aguas-transformacao-mentalidade-digital",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Gerais",
    banca: "FGV",
    titulo: "Transformação e Mentalidade Digital",
    subtitulo: "Governo Digital, Segurança da Informação e Proteção de Dados",

    modulos: [
      {
        id: "td-cap-1",
        titulo: "Capítulo 1 — Governo Digital",
        resumoCurto: "Transformação tecnológica, inovação, desmaterialização de processos e plataformas digitais de atendimento.",

        secoes: [
          {
            heading: "1.1 O que é Governo Digital?",
            texto: "Governo Digital é o uso de tecnologias digitais para melhorar a prestação de serviços públicos, simplificar processos administrativos e facilitar a relação entre o Estado, os cidadãos e os usuários de serviços regulados. A tecnologia deve apoiar a eficiência, a transparência, a acessibilidade e a qualidade do atendimento.",
            bullets: [
              "Transformação tecnológica: incorporação de ferramentas digitais aos processos e serviços públicos.",
              "Inovação: adoção de soluções que melhoram a forma de executar atividades e atender às necessidades da sociedade.",
              "Atuação profissional do servidor: adaptação aos sistemas digitais, uso responsável das informações e melhoria contínua dos processos.",
              "O objetivo não é apenas substituir papel por computador, mas repensar os processos para torná-los mais simples e eficientes."
            ],
            alertaFgv: "Não confunda digitalização com transformação digital. Digitalizar pode significar converter um documento físico em arquivo eletrônico. Transformar digitalmente envolve também revisar processos, fluxos de trabalho e formas de atendimento."
          },
          {
            heading: "1.2 Impactos da transformação tecnológica no serviço público",
            texto: "A transformação tecnológica modifica a maneira como os órgãos públicos organizam suas atividades, prestam serviços e se relacionam com os usuários.",
            bullets: [
              "Agilidade: redução do tempo necessário para executar tarefas e analisar solicitações.",
              "Eficiência: melhor aproveitamento de recursos humanos, financeiros e tecnológicos.",
              "Transparência: possibilidade de acompanhar solicitações e consultar informações públicas.",
              "Rastreabilidade: registro das etapas, responsáveis e movimentações de um processo.",
              "Integração: compartilhamento controlado de informações entre sistemas e setores.",
              "Acessibilidade: disponibilização de serviços por canais digitais, considerando as necessidades dos usuários."
            ],
            alertaFgv: "A adoção de tecnologia não elimina automaticamente falhas administrativas. Processos mal planejados podem continuar ineficientes mesmo quando informatizados."
          },
          {
            heading: "1.3 Desmaterialização de processos",
            texto: "Desmaterializar processos significa reduzir ou eliminar a dependência de documentos e procedimentos físicos, substituindo-os por fluxos digitais. Isso pode envolver protocolo eletrônico, documentos digitais, assinaturas eletrônicas, tramitação online e armazenamento eletrônico.",
            tabela: {
              colunas: ["Processo físico", "Processo digital"],
              linhas: [
                ["Documento impresso", "Documento eletrônico"],
                ["Protocolo presencial", "Protocolo eletrônico"],
                ["Circulação de pastas", "Tramitação em sistema"],
                ["Arquivo físico", "Repositório digital"],
                ["Consulta presencial", "Consulta por plataforma"]
              ]
            }
          },
          {
            heading: "1.4 Plataformas digitais de atendimento",
            texto: "Plataformas digitais permitem que cidadãos e usuários regulados realizem solicitações, enviem documentos, acompanhem processos e consultem informações por meios eletrônicos.",
            bullets: [
              "Portal de serviços: reúne serviços e informações em um ambiente digital.",
              "Protocolo eletrônico: registra formalmente o recebimento de documentos e solicitações.",
              "Sistema de acompanhamento: permite consultar o andamento de uma demanda.",
              "Ouvidoria digital: recebe manifestações, reclamações, denúncias, sugestões e elogios.",
              "Plataformas para usuários regulados: podem permitir o envio de informações técnicas, solicitações e documentos relacionados às atividades reguladas."
            ]
          },
          {
            heading: "1.5 Exemplo aplicado à SP Águas",
            texto: "Imagine que um usuário regulado precise encaminhar documentos relacionados a uma solicitação administrativa. Em um fluxo digital, ele acessa a plataforma, preenche os dados, anexa os documentos e recebe um número de protocolo. A equipe responsável consulta a demanda, registra as análises e atualiza o andamento do processo.",
            bullets: [
              "O protocolo permite identificar a solicitação.",
              "A tramitação digital facilita o acompanhamento.",
              "Os registros permitem verificar as etapas realizadas.",
              "O acesso às informações deve respeitar as permissões e as regras de proteção de dados."
            ],
            alertaFgv: "A plataforma digital é um meio para melhorar o serviço. Ela não elimina a necessidade de competência administrativa, análise técnica, segurança e respeito à legislação."
          }
        ]
      },

      {
        id: "td-cap-2",
        titulo: "Capítulo 2 — Segurança da Informação",
        resumoCurto: "Confidencialidade, integridade, disponibilidade, boas práticas, prevenção de incidentes e phishing.",

        secoes: [
          {
            heading: "2.1 O que é Segurança da Informação?",
            texto: "Segurança da Informação reúne medidas administrativas, técnicas e organizacionais destinadas a proteger informações contra acesso, alteração, destruição, divulgação ou indisponibilidade não autorizados.",
            bullets: [
              "Protege informações institucionais e dados pessoais.",
              "Reduz riscos de vazamento, fraude, perda e interrupção de serviços.",
              "Depende de tecnologia, processos e comportamento das pessoas.",
              "Deve ser aplicada durante todo o ciclo de vida da informação."
            ]
          },
          {
            heading: "2.2 Tríade CIA: confidencialidade, integridade e disponibilidade",
            texto: "A tríade CIA representa três princípios fundamentais da Segurança da Informação.",
            tabela: {
              colunas: ["Princípio", "Significado", "Exemplo"],
              linhas: [
                ["Confidencialidade", "A informação só pode ser acessada por pessoas autorizadas.", "Restringir o acesso a dados pessoais de usuários."],
                ["Integridade", "A informação deve permanecer correta e protegida contra alterações indevidas.", "Impedir que um registro técnico seja modificado sem autorização."],
                ["Disponibilidade", "A informação e os sistemas devem estar acessíveis quando necessários.", "Manter sistemas de atendimento funcionando."]
              ]
            },
            alertaFgv: "Memorize: confidencialidade = acesso autorizado; integridade = informação correta; disponibilidade = acesso quando necessário."
          },
          {
            heading: "2.3 Boas práticas de segurança digital corporativa",
            texto: "A segurança corporativa depende de hábitos e controles que reduzem a possibilidade de incidentes.",
            bullets: [
              "Utilizar senhas fortes, únicas e não compartilhadas.",
              "Ativar autenticação multifator quando disponível.",
              "Bloquear a estação de trabalho ao se afastar.",
              "Manter sistemas e aplicativos atualizados.",
              "Não instalar programas sem autorização.",
              "Evitar conectar dispositivos desconhecidos.",
              "Utilizar somente canais institucionais autorizados.",
              "Conceder acesso conforme a necessidade de trabalho.",
              "Realizar cópias de segurança conforme as políticas institucionais.",
              "Não compartilhar informações internas em canais pessoais ou não autorizados."
            ]
          },
          {
            heading: "2.4 Engenharia social",
            texto: "Engenharia social é o uso de manipulação psicológica para induzir pessoas a revelar informações, executar ações ou conceder acesso a sistemas. O atacante explora confiança, urgência, medo, curiosidade ou autoridade aparente.",
            bullets: [
              "Pode ocorrer por e-mail, telefone, mensagens, redes sociais ou contato presencial.",
              "Pode utilizar nomes e identidades de pessoas ou instituições conhecidas.",
              "Procura explorar o comportamento humano, e não apenas falhas técnicas.",
              "A prevenção exige atenção, verificação da identidade e cumprimento dos procedimentos de segurança."
            ]
          },
          {
            heading: "2.5 Phishing",
            texto: "Phishing é uma modalidade de engenharia social na qual o atacante utiliza mensagens ou páginas falsas para induzir a vítima a fornecer informações, clicar em links maliciosos ou executar arquivos.",
            bullets: [
              "Mensagens que simulam comunicados oficiais.",
              "Links que direcionam para páginas falsas de acesso.",
              "Solicitações inesperadas de senha ou dados pessoais.",
              "Anexos suspeitos ou mensagens com senso exagerado de urgência.",
              "Remetentes com endereços semelhantes, mas diferentes dos oficiais."
            ],
            alertaFgv: "Phishing é um tipo de ataque de engenharia social. Nem toda mensagem suspeita é necessariamente phishing, mas mensagens que tentam obter credenciais ou induzir ações fraudulentas são sinais importantes."
          },
          {
            heading: "2.6 Prevenção e resposta a incidentes",
            texto: "Incidente de segurança é um evento que compromete ou pode comprometer a confidencialidade, integridade ou disponibilidade das informações e dos sistemas.",
            bullets: [
              "Não clicar em links ou abrir anexos suspeitos.",
              "Não fornecer senhas ou códigos de autenticação.",
              "Comunicar imediatamente a equipe ou canal institucional responsável.",
              "Preservar evidências, como mensagens e registros, conforme orientação institucional.",
              "Não tentar esconder o incidente ou resolver por meios não autorizados."
            ],
            alertaFgv: "Ao identificar um possível incidente, a conduta adequada é comunicar o canal responsável e seguir o procedimento institucional. Apagar evidências ou ignorar o ocorrido pode dificultar a resposta."
          }
        ]
      },

      {
        id: "td-cap-3",
        titulo: "Capítulo 3 — Proteção de Dados e LGPD",
        resumoCurto: "Lei nº 13.709/2018, tratamento de dados pessoais no setor público, armazenamento e compartilhamento.",

        secoes: [
          {
            heading: "3.1 O que é a LGPD?",
            texto: "A Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018) estabelece regras para o tratamento de dados pessoais, inclusive em meios digitais, por pessoas naturais e por pessoas jurídicas de direito público ou privado.",
            bullets: [
              "Protege os direitos fundamentais de liberdade, privacidade e o livre desenvolvimento da personalidade.",
              "Estabelece regras para coleta, utilização, armazenamento, compartilhamento e eliminação de dados pessoais.",
              "Aplica-se ao tratamento de dados realizado pelo poder público, observadas as regras específicas da lei."
            ]
          },
          {
            heading: "3.2 Conceitos fundamentais",
            tabela: {
              colunas: ["Conceito", "Significado"],
              linhas: [
                ["Dado pessoal", "Informação relacionada a pessoa natural identificada ou identificável."],
                ["Dado pessoal sensível", "Dado sobre origem racial ou étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, dado genético ou biométrico vinculado a pessoa natural."],
                ["Titular", "Pessoa natural a quem os dados pessoais se referem."],
                ["Tratamento", "Operação realizada com dados pessoais, como coleta, acesso, classificação, utilização, armazenamento, compartilhamento ou eliminação."],
                ["Controlador", "Pessoa ou entidade responsável pelas decisões referentes ao tratamento."],
                ["Operador", "Pessoa ou entidade que realiza o tratamento em nome do controlador."],
                ["Encarregado", "Pessoa indicada para atuar como canal de comunicação entre controlador, titulares e Autoridade Nacional de Proteção de Dados."]
              ]
            },
            alertaFgv: "Dado pessoal não é somente informação sigilosa. Um nome, e-mail ou número de identificação pode ser dado pessoal mesmo quando não é considerado sensível."
          },
          {
            heading: "3.3 Princípios da LGPD",
            texto: "O tratamento de dados pessoais deve observar os princípios previstos no artigo 6º da LGPD.",
            tabela: {
              colunas: ["Princípio", "Ideia central"],
              linhas: [
                ["Finalidade", "Propósito legítimo, específico, explícito e informado."],
                ["Adequação", "Compatibilidade do tratamento com a finalidade informada."],
                ["Necessidade", "Limitação ao mínimo necessário para a finalidade."],
                ["Livre acesso", "Consulta facilitada e gratuita sobre o tratamento e sua duração."],
                ["Qualidade dos dados", "Exatidão, clareza, relevância e atualização."],
                ["Transparência", "Informações claras, precisas e acessíveis."],
                ["Segurança", "Medidas técnicas e administrativas de proteção."],
                ["Prevenção", "Adoção de medidas para evitar danos."],
                ["Não discriminação", "Impossibilidade de tratamento para fins discriminatórios ilícitos ou abusivos."],
                ["Responsabilização e prestação de contas", "Demonstração da adoção de medidas eficazes de cumprimento da lei."]
              ]
            }
          },
          {
            heading: "3.4 Tratamento de dados pelo poder público",
            texto: "O poder público pode tratar dados pessoais para atender a finalidades públicas, executar competências legais e cumprir atribuições do serviço público. Esse tratamento deve observar a LGPD, a finalidade pública, o interesse público e as competências legais do órgão.",
            bullets: [
              "O tratamento deve estar vinculado a uma finalidade legítima e compatível com a atuação institucional.",
              "O órgão deve observar as hipóteses legais aplicáveis ao tratamento.",
              "O compartilhamento de dados deve respeitar as condições e limitações previstas na legislação.",
              "A administração deve adotar medidas de segurança e transparência.",
              "O consentimento não é a única hipótese legal que autoriza o tratamento de dados."
            ],
            alertaFgv: "Atenção: no setor público, o tratamento de dados não depende necessariamente de consentimento. Podem existir outras bases legais, como cumprimento de obrigação legal ou regulatória e execução de políticas públicas, conforme os requisitos da LGPD."
          },
          {
            heading: "3.5 Armazenamento e compartilhamento de dados",
            texto: "O armazenamento deve preservar a segurança, a disponibilidade e a integridade das informações. O compartilhamento deve ocorrer de forma controlada e compatível com a finalidade que justificou o tratamento.",
            bullets: [
              "Limitar o acesso aos profissionais que necessitam da informação.",
              "Utilizar sistemas e repositórios institucionais autorizados.",
              "Evitar cópias desnecessárias de documentos com dados pessoais.",
              "Proteger arquivos contra acesso, alteração ou divulgação indevida.",
              "Registrar e controlar operações de acesso e compartilhamento quando aplicável.",
              "Observar prazos de retenção e regras de eliminação ou conservação."
            ]
          },
          {
            heading: "3.6 Uso ético dos dados na SP Águas",
            texto: "Em uma agência pública de águas, informações de cidadãos, representantes de empresas e usuários regulados podem conter dados pessoais. O uso dessas informações deve estar relacionado às atribuições institucionais e respeitar as regras de proteção de dados.",
            bullets: [
              "Não consultar cadastros por curiosidade ou interesse particular.",
              "Não compartilhar dados de usuários com pessoas sem autorização.",
              "Não utilizar informações institucionais para benefício próprio ou de terceiros.",
              "Não divulgar planilhas ou documentos com dados pessoais em ambientes públicos sem avaliação e autorização.",
              "Comunicar suspeitas de acesso indevido ou vazamento pelos canais institucionais."
            ],
            alertaFgv: "A existência de acesso técnico a uma base de dados não significa autorização para consultar ou utilizar qualquer informação nela contida."
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "td-q1",
        enunciado: "Uma entidade pública substitui formulários em papel por formulários eletrônicos, mas mantém todas as etapas burocráticas e redundantes do procedimento. Essa iniciativa representa principalmente:",
        opcoes: [
          "Transformação digital completa, pois todo uso de tecnologia transforma o processo.",
          "Digitalização, sem necessariamente representar transformação do processo.",
          "Eliminação automática da burocracia administrativa.",
          "Descentralização administrativa.",
          "Compartilhamento irrestrito de dados."
        ],
        correta: 1,
        comentario: "A simples substituição do suporte físico pelo eletrônico caracteriza digitalização. A transformação digital também envolve revisão dos processos e melhoria dos serviços."
      },
      {
        id: "td-q2",
        enunciado: "Um sistema público permite que o usuário protocole solicitações pela internet e acompanhe as etapas de análise. Essa solução está diretamente relacionada:",
        opcoes: [
          "À desmaterialização de processos e ao atendimento digital.",
          "À eliminação dos controles administrativos.",
          "À dispensa de identificação do usuário.",
          "À divulgação irrestrita de todos os documentos.",
          "À substituição da legislação por sistemas informatizados."
        ],
        correta: 0,
        comentario: "O protocolo eletrônico e o acompanhamento online são exemplos de desmaterialização de processos e plataformas digitais de atendimento."
      },
      {
        id: "td-q3",
        enunciado: "Um servidor acessa um sistema, mas não consegue consultar informações porque o serviço está indisponível. Qual princípio da tríade CIA foi diretamente comprometido?",
        opcoes: [
          "Confidencialidade.",
          "Integridade.",
          "Disponibilidade.",
          "Autenticidade.",
          "Publicidade."
        ],
        correta: 2,
        comentario: "Disponibilidade significa que a informação e os sistemas devem estar acessíveis aos usuários autorizados quando necessários."
      },
      {
        id: "td-q4",
        enunciado: "Um funcionário sem autorização altera os dados de um relatório técnico. Qual princípio de Segurança da Informação foi violado diretamente?",
        opcoes: [
          "Disponibilidade.",
          "Integridade.",
          "Confidencialidade.",
          "Publicidade.",
          "Finalidade."
        ],
        correta: 1,
        comentario: "Integridade protege a exatidão e a consistência da informação contra alterações indevidas."
      },
      {
        id: "td-q5",
        enunciado: "Um servidor recebe um e-mail que simula uma comunicação oficial e solicita sua senha por meio de um link. Essa tentativa caracteriza:",
        opcoes: [
          "Backup incremental.",
          "Autenticação multifator.",
          "Phishing, modalidade de engenharia social.",
          "Criptografia de dados.",
          "Atualização de sistema."
        ],
        correta: 2,
        comentario: "Phishing utiliza mensagens ou páginas fraudulentas para induzir a vítima a revelar informações ou executar ações. É uma modalidade de engenharia social."
      },
      {
        id: "td-q6",
        enunciado: "Na LGPD, informação relacionada a pessoa natural identificada ou identificável é classificada como:",
        opcoes: [
          "Dado exclusivamente público.",
          "Dado pessoal.",
          "Dado necessariamente sensível.",
          "Dado anonimizado em qualquer situação.",
          "Informação sem proteção legal."
        ],
        correta: 1,
        comentario: "Dado pessoal é a informação relacionada a pessoa natural identificada ou identificável. Não precisa ser sigilosa nem sensível."
      },
      {
        id: "td-q7",
        enunciado: "Uma equipe coleta somente os dados estritamente necessários para executar uma finalidade administrativa legítima. Qual princípio da LGPD está sendo observado?",
        opcoes: [
          "Necessidade.",
          "Publicidade.",
          "Indisponibilidade.",
          "Hierarquia.",
          "Competitividade."
        ],
        correta: 0,
        comentario: "O princípio da necessidade determina a limitação do tratamento ao mínimo necessário para a realização de suas finalidades."
      },
      {
        id: "td-q8",
        enunciado: "No tratamento de dados pessoais pelo poder público, assinale a afirmativa correta.",
        opcoes: [
          "Todo tratamento exige consentimento do titular.",
          "Órgãos públicos não podem tratar dados pessoais.",
          "O tratamento pode ocorrer com outras bases legais previstas na LGPD, observadas as condições legais.",
          "Dados pessoais podem ser compartilhados livremente entre quaisquer órgãos.",
          "A finalidade do tratamento não precisa ser identificada."
        ],
        correta: 2,
        comentario: "O consentimento não é a única base legal. O poder público pode tratar dados com fundamento em outras hipóteses previstas na LGPD, como obrigação legal e execução de políticas públicas, conforme os requisitos legais."
      },
      {
        id: "td-q9",
        enunciado: "Um servidor possui permissão técnica para acessar uma base com dados pessoais, mas consulta registros sem relação com suas atribuições. Essa conduta:",
        opcoes: [
          "É permitida porque o sistema concedeu acesso.",
          "É adequada quando não há divulgação dos dados.",
          "Pode violar as regras de finalidade, necessidade e segurança no tratamento.",
          "É obrigatória para ampliar o conhecimento institucional.",
          "É permitida quando os dados estão armazenados digitalmente."
        ],
        correta: 2,
        comentario: "A permissão técnica não autoriza qualquer utilização. O acesso deve estar relacionado às atribuições e à finalidade legítima do tratamento."
      },
      {
        id: "td-q10",
        enunciado: "Ao identificar uma possível mensagem de phishing recebida no ambiente corporativo, a conduta mais adequada é:",
        opcoes: [
          "Clicar no link para verificar se a página é verdadeira.",
          "Encaminhar a mensagem a colegas para que testem o endereço.",
          "Responder ao remetente solicitando confirmação da senha institucional.",
          "Não interagir com o conteúdo suspeito e comunicar o canal institucional responsável.",
          "Excluir imediatamente todos os registros, sem comunicar o ocorrido."
        ],
        correta: 3,
        comentario: "A prevenção exige evitar a interação com links e anexos suspeitos e comunicar o possível incidente pelo canal institucional responsável."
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
