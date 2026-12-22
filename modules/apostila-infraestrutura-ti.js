
(function () {
  window.APOSTILAS_BIBLIOTECA = Array.isArray(window.APOSTILAS_BIBLIOTECA)
    ? window.APOSTILAS_BIBLIOTECA
    : [];

  const apostila = {
    id: "sp-aguas-infraestrutura-integracao-seguranca",
    concursoId: "sp-aguas",
    orgao: "SP Águas",
    eixo: "Conhecimentos Específicos",
    banca: "FGV",
    titulo: "Infraestrutura de TI, Integração e Segurança da Informação",
    subtitulo: "APIs RESTful, JSON, XML, computação em nuvem, segurança e governança de TI",

    modulos: [
      {
        id: "infra-cap-1",
        titulo: "Capítulo 1 — Integração de Sistemas e Transferência de Dados",
        resumoCurto: "Integração entre sistemas, APIs, arquitetura RESTful e formatos JSON e XML.",
        secoes: [
          {
            heading: "1. O que é integração de sistemas?",
            texto: "Integração de sistemas é o processo de conectar aplicações, serviços e bancos de dados para permitir a troca de informações e a execução coordenada de operações. O objetivo é evitar o isolamento dos sistemas e reduzir a necessidade de inserir manualmente as mesmas informações em diferentes plataformas.",
            bullets: [
              "Permite que sistemas diferentes compartilhem informações.",
              "Reduz retrabalho e duplicidade de registros.",
              "Facilita a automatização de processos.",
              "Pode ocorrer por APIs, arquivos, mensageria ou outros mecanismos.",
              "Exemplo na SP Águas: integração entre o sistema de outorgas e um painel de indicadores."
            ],
            alertaFgv: "Integração não significa necessariamente que dois sistemas utilizam a mesma tecnologia ou o mesmo banco de dados. Eles podem trocar informações por interfaces e formatos padronizados."
          },
          {
            heading: "2. Transferência de dados",
            texto: "A transferência de dados consiste no envio de informações entre sistemas, aplicações ou dispositivos. Pode ocorrer de forma síncrona, quando o sistema solicitante aguarda uma resposta, ou assíncrona, quando o processamento e a resposta acontecem em momentos distintos.",
            tabela: {
              colunas: ["Modelo", "Características", "Exemplo"],
              linhas: [
                ["Síncrono", "O solicitante aguarda a resposta.", "Consultar uma API e receber os dados imediatamente."],
                ["Assíncrono", "O processamento ocorre sem exigir resposta imediata.", "Enviar uma solicitação para processamento em fila."],
                ["Lote (batch)", "Dados são processados em conjuntos, em horários programados.", "Importação diária de registros de fiscalização."],
                ["Tempo real", "Dados são transmitidos e processados com baixa latência.", "Recebimento contínuo de medições de sensores."]
              ]
            }
          },
          {
            heading: "3. O que é uma API?",
            texto: "API significa Application Programming Interface (Interface de Programação de Aplicações). É um conjunto de regras e operações que permite que diferentes aplicações se comuniquem. Uma API define como solicitar informações ou executar operações em outro sistema.",
            bullets: [
              "Define os pontos de comunicação entre aplicações.",
              "Especifica os parâmetros e formatos aceitos.",
              "Pode exigir autenticação e autorização.",
              "Permite reutilizar funcionalidades de outros sistemas.",
              "Pode ser utilizada por aplicações web, móveis e serviços internos."
            ]
          },
          {
            heading: "4. Arquitetura RESTful",
            texto: "REST (Representational State Transfer) é um estilo arquitetural utilizado na construção de serviços web. APIs RESTful normalmente utilizam o protocolo HTTP e organizam as operações em torno de recursos identificados por URLs.",
            tabela: {
              colunas: ["Método HTTP", "Finalidade comum", "Exemplo"],
              linhas: [
                ["GET", "Consultar ou recuperar dados.", "Consultar uma outorga."],
                ["POST", "Criar um novo recurso.", "Cadastrar uma fiscalização."],
                ["PUT", "Substituir ou atualizar um recurso.", "Atualizar os dados de um cadastro."],
                ["PATCH", "Atualizar parcialmente um recurso.", "Alterar apenas o endereço."],
                ["DELETE", "Excluir um recurso.", "Excluir um registro autorizado."]
              ]
            },
            alertaFgv: "GET é normalmente utilizado para consulta; POST para criação; PUT para atualização ou substituição; PATCH para atualização parcial; DELETE para remoção."
          },
          {
            heading: "5. Códigos de resposta HTTP",
            texto: "As respostas HTTP informam o resultado de uma requisição realizada pelo cliente ao servidor.",
            tabela: {
              colunas: ["Código", "Significado", "Exemplo"],
              linhas: [
                ["200", "OK — solicitação realizada com sucesso.", "Consulta executada."],
                ["201", "Created — recurso criado.", "Novo cadastro realizado."],
                ["204", "No Content — sucesso sem conteúdo de resposta.", "Exclusão concluída."],
                ["400", "Bad Request — solicitação inválida.", "Parâmetro incorreto."],
                ["401", "Unauthorized — autenticação ausente ou inválida.", "Token inválido."],
                ["403", "Forbidden — acesso não permitido.", "Usuário sem autorização."],
                ["404", "Not Found — recurso não encontrado.", "Identificador inexistente."],
                ["500", "Internal Server Error — erro interno do servidor.", "Falha inesperada na aplicação."]
              ]
            }
          },
          {
            heading: "6. Formato JSON",
            texto: "JSON (JavaScript Object Notation) é um formato textual leve para representação e intercâmbio de dados. É amplamente utilizado em APIs por sua estrutura simples, legível e compatível com diversas linguagens de programação.",
            bullets: [
              "Organiza informações em pares de chave e valor.",
              "Utiliza objetos delimitados por chaves.",
              "Utiliza colchetes para representar arrays.",
              "Aceita strings, números, booleanos, null, objetos e arrays.",
              "As chaves e strings utilizam aspas duplas."
            ],
            codigoSql:
              "{\n  \"id_outorga\": 1025,\n  \"municipio\": \"Campinas\",\n  \"vazao\": 35.5,\n  \"ativa\": true,\n  \"responsavel\": {\n    \"nome\": \"Unidade Regional\"\n  }\n}",
            alertaFgv: "JSON é um formato de representação e intercâmbio de dados. Não é uma linguagem de programação nem um banco de dados."
          },
          {
            heading: "7. Formato XML",
            texto: "XML (Extensible Markup Language) é uma linguagem de marcação utilizada para estruturar, armazenar e transportar informações. Os dados são organizados por meio de elementos delimitados por tags.",
            codigoSql:
              "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<outorga>\n  <id>1025</id>\n  <municipio>Campinas</municipio>\n  <vazao>35.5</vazao>\n  <ativa>true</ativa>\n</outorga>",
            bullets: [
              "Utiliza tags de abertura e fechamento.",
              "Permite estruturar dados hierarquicamente.",
              "Pode utilizar atributos nos elementos.",
              "É extensível, permitindo definir elementos próprios.",
              "É utilizado em integrações e intercâmbio de documentos."
            ]
          },
          {
            heading: "8. Comparação entre JSON e XML",
            tabela: {
              colunas: ["Característica", "JSON", "XML"],
              linhas: [
                ["Estrutura", "Objetos e arrays.", "Elementos e atributos."],
                ["Sintaxe", "Chaves, colchetes e pares chave-valor.", "Tags de abertura e fechamento."],
                ["Legibilidade", "Geralmente mais compacto.", "Pode ser mais verboso."],
                ["Utilização", "Muito comum em APIs REST.", "Comum em integrações e documentos estruturados."],
                ["Tipos", "Possui tipos básicos próprios.", "Os valores são representados por texto e podem ser tipados por esquemas."]
              ]
            }
          }
        ]
      },
      {
        id: "infra-cap-2",
        titulo: "Capítulo 2 — Computação em Nuvem",
        resumoCurto: "Conceitos de cloud computing, IaaS, PaaS, SaaS e modelos de implantação.",
        secoes: [
          {
            heading: "1. O que é computação em nuvem?",
            texto: "Computação em nuvem (Cloud Computing) é o fornecimento de recursos computacionais por meio da rede, geralmente pela internet. Esses recursos podem incluir processamento, armazenamento, bancos de dados, redes, plataformas e aplicações.",
            bullets: [
              "Permite utilizar recursos sem manter toda a infraestrutura física local.",
              "Possibilita ampliar ou reduzir recursos conforme a demanda.",
              "Pode oferecer cobrança baseada no consumo.",
              "Facilita o acesso remoto aos serviços.",
              "Exige atenção à segurança, disponibilidade, custos e governança."
            ]
          },
          {
            heading: "2. Características essenciais da nuvem",
            bullets: [
              "Autoatendimento sob demanda: o usuário pode provisionar recursos conforme a necessidade.",
              "Amplo acesso pela rede: os serviços podem ser acessados por diferentes dispositivos.",
              "Agrupamento de recursos: recursos são compartilhados entre diferentes consumidores.",
              "Elasticidade rápida: capacidade pode aumentar ou diminuir conforme a demanda.",
              "Serviço mensurado: o consumo pode ser monitorado e utilizado para cobrança."
            ],
            alertaFgv: "Elasticidade é a capacidade de ajustar recursos à demanda. Não confunda elasticidade com disponibilidade ou segurança."
          },
          {
            heading: "3. Modelos de serviço: IaaS, PaaS e SaaS",
            texto: "Os modelos de serviço definem o nível de responsabilidade do provedor e do cliente sobre a infraestrutura e os recursos utilizados.",
            tabela: {
              colunas: ["Modelo", "Significado", "O que oferece", "Exemplo"],
              linhas: [
                ["IaaS", "Infrastructure as a Service", "Infraestrutura virtualizada, como máquinas virtuais, redes e armazenamento.", "Máquina virtual em nuvem."],
                ["PaaS", "Platform as a Service", "Ambiente gerenciado para desenvolver e executar aplicações.", "Plataforma gerenciada de aplicações."],
                ["SaaS", "Software as a Service", "Aplicação pronta acessada pela rede.", "Sistema de e-mail ou escritório online."]
              ]
            }
          },
          {
            heading: "4. Responsabilidades nos modelos de serviço",
            texto: "A distribuição das responsabilidades varia conforme o modelo contratado. Em geral, quanto mais gerenciado é o serviço, maior é a parcela de infraestrutura e plataforma administrada pelo provedor.",
            bullets: [
              "IaaS: o provedor administra a infraestrutura física e a virtualização; o cliente mantém responsabilidades sobre sistema operacional, aplicações, dados e configurações.",
              "PaaS: o provedor também gerencia a plataforma e o ambiente de execução; o cliente concentra-se principalmente na aplicação e nos dados.",
              "SaaS: o provedor entrega a aplicação pronta; o cliente administra usuários, permissões, configurações e o uso adequado dos dados."
            ],
            alertaFgv: "O uso de SaaS não elimina as responsabilidades do cliente sobre acesso, credenciais, classificação e utilização adequada das informações."
          },
          {
            heading: "5. Modelos de implantação",
            tabela: {
              colunas: ["Modelo", "Descrição", "Exemplo"],
              linhas: [
                ["Nuvem pública", "Infraestrutura oferecida por provedor para diferentes clientes.", "Serviços contratados de um provedor de cloud."],
                ["Nuvem privada", "Ambiente de nuvem dedicado a uma organização.", "Nuvem exclusiva de uma instituição."],
                ["Nuvem híbrida", "Combinação de ambientes de nuvem distintos, como pública e privada.", "Sistema interno integrado a serviços públicos de nuvem."]
              ]
            }
          },
          {
            heading: "6. Escalabilidade e elasticidade",
            texto: "Escalabilidade é a capacidade de suportar o crescimento da demanda por meio do aumento de recursos. Elasticidade é a capacidade de ajustar dinamicamente os recursos de acordo com as variações de demanda.",
            bullets: [
              "Escalabilidade vertical: aumentar a capacidade de um recurso, como memória ou processamento de uma máquina.",
              "Escalabilidade horizontal: adicionar mais instâncias ou servidores.",
              "Elasticidade: aumentar e reduzir recursos conforme a necessidade.",
              "Disponibilidade: manter o serviço acessível e operacional."
            ]
          },
          {
            heading: "7. Vantagens e cuidados na adoção da nuvem",
            bullets: [
              "Redução da necessidade de aquisição e manutenção de hardware próprio.",
              "Maior flexibilidade para provisionar recursos.",
              "Possibilidade de expansão conforme o crescimento da demanda.",
              "Dependência de conectividade e do provedor.",
              "Necessidade de monitorar custos e consumo.",
              "Importância de políticas de segurança, backup e continuidade."
            ]
          }
        ]
      },
      {
        id: "infra-cap-3",
        titulo: "Capítulo 3 — Segurança da Informação",
        resumoCurto: "Tríade CIA, autenticação, autorização, controle de acesso, credenciais e backup.",
        secoes: [
          {
            heading: "1. O que é Segurança da Informação?",
            texto: "Segurança da Informação reúne princípios, políticas, processos e controles destinados a proteger informações contra acesso, uso, divulgação, alteração ou destruição não autorizados.",
            bullets: [
              "Protege informações digitais e físicas.",
              "Envolve pessoas, processos e tecnologias.",
              "Busca reduzir riscos e impactos de incidentes.",
              "Deve considerar confidencialidade, integridade e disponibilidade."
            ]
          },
          {
            heading: "2. Tríade CIA: confidencialidade, integridade e disponibilidade",
            texto: "A tríade CIA reúne três princípios fundamentais da Segurança da Informação.",
            tabela: {
              colunas: ["Princípio", "Significado", "Exemplo"],
              linhas: [
                ["Confidencialidade", "Somente pessoas autorizadas podem acessar a informação.", "Restringir dados pessoais a usuários autorizados."],
                ["Integridade", "A informação deve permanecer correta e protegida contra alterações indevidas.", "Impedir alteração não autorizada de uma outorga."],
                ["Disponibilidade", "A informação e os serviços devem estar acessíveis quando necessários.", "Manter sistemas disponíveis e recuperar dados após falhas."]
              ]
            },
            alertaFgv: "Confidencialidade trata de quem pode acessar; integridade trata da correção e proteção contra alterações indevidas; disponibilidade trata do acesso quando necessário."
          },
          {
            heading: "3. Autenticação e autorização",
            texto: "Autenticação é o processo de verificar a identidade de um usuário ou sistema. Autorização define quais recursos e operações essa identidade pode utilizar.",
            tabela: {
              colunas: ["Conceito", "Pergunta respondida", "Exemplo"],
              linhas: [
                ["Identificação", "Quem você afirma ser?", "Informar o nome de usuário."],
                ["Autenticação", "Você consegue comprovar sua identidade?", "Informar senha e segundo fator."],
                ["Autorização", "O que você pode acessar ou executar?", "Permissão para consultar, mas não alterar registros."]
              ]
            }
          },
          {
            heading: "4. Fatores de autenticação",
            texto: "A autenticação pode utilizar diferentes categorias de fatores. A combinação de fatores de categorias distintas caracteriza a autenticação multifator (MFA).",
            bullets: [
              "Algo que você sabe: senha ou PIN.",
              "Algo que você possui: token físico ou aplicativo autenticador.",
              "Algo que você é: característica biométrica, como impressão digital.",
              "MFA: utilização de dois ou mais fatores de categorias diferentes."
            ],
            alertaFgv: "Duas senhas diferentes continuam sendo fatores da mesma categoria: algo que você sabe. Isso, isoladamente, não caracteriza MFA."
          },
          {
            heading: "5. Controle de acesso",
            texto: "O controle de acesso determina quais usuários ou sistemas podem acessar recursos e realizar operações. Deve seguir regras institucionais e o princípio do menor privilégio.",
            bullets: [
              "RBAC (Role-Based Access Control): permissões associadas a papéis ou funções.",
              "DAC (Discretionary Access Control): o proprietário do recurso pode definir permissões.",
              "MAC (Mandatory Access Control): acesso definido por regras e classificações obrigatórias.",
              "Menor privilégio: conceder apenas as permissões necessárias.",
              "Segregação de funções: distribuir atividades críticas entre diferentes responsáveis."
            ]
          },
          {
            heading: "6. Uso seguro de credenciais",
            bullets: [
              "Utilizar senhas fortes e exclusivas.",
              "Não compartilhar senhas ou tokens.",
              "Não registrar credenciais em locais desprotegidos.",
              "Utilizar autenticação multifator quando disponível.",
              "Revogar acessos que não são mais necessários.",
              "Não inserir credenciais em links ou páginas suspeitas.",
              "Utilizar gerenciadores de senhas confiáveis, conforme a política institucional."
            ]
          },
          {
            heading: "7. Criptografia e proteção das informações",
            texto: "Criptografia é a transformação de dados para uma forma que não possa ser compreendida sem a chave adequada. Pode proteger informações armazenadas ou transmitidas.",
            tabela: {
              colunas: ["Tipo", "Característica", "Utilização"],
              linhas: [
                ["Simétrica", "Utiliza a mesma chave para cifrar e decifrar.", "Proteção de arquivos e volumes."],
                ["Assimétrica", "Utiliza um par de chaves: pública e privada.", "Troca segura de chaves e assinaturas digitais."],
                ["Hash", "Gera um resumo de tamanho definido a partir de uma entrada.", "Verificação de integridade e armazenamento seguro de senhas, com técnicas apropriadas."]
              ]
            },
            alertaFgv: "Hash não é criptografia reversível: não se destina a recuperar o conteúdo original. Para senhas, devem ser utilizados algoritmos próprios de derivação de chave, com salt."
          },
          {
            heading: "8. Backup e recuperação de dados",
            texto: "Backup é a cópia de segurança de dados que permite restaurar informações após falhas, exclusões acidentais, ataques ou outros incidentes. A recuperação depende de procedimentos documentados e testes periódicos.",
            tabela: {
              colunas: ["Tipo", "Características"],
              linhas: [
                ["Completo", "Copia todos os dados selecionados."],
                ["Incremental", "Copia as alterações desde o último backup realizado."],
                ["Diferencial", "Copia as alterações desde o último backup completo."]
              ]
            },
            bullets: [
              "Definir periodicidade de cópias.",
              "Manter cópias protegidas contra acesso indevido.",
              "Considerar cópias em ambientes separados.",
              "Testar a restauração periodicamente.",
              "Documentar responsabilidades e procedimentos.",
              "Definir objetivos de recuperação."
            ]
          },
          {
            heading: "9. RPO e RTO",
            tabela: {
              colunas: ["Conceito", "Significado", "Interpretação"],
              linhas: [
                ["RPO", "Recovery Point Objective", "Quanto de dados a organização aceita perder, medido em tempo."],
                ["RTO", "Recovery Time Objective", "Quanto tempo a organização aceita levar para restaurar o serviço."]
              ]
            },
            alertaFgv: "RPO está relacionado à perda de dados tolerável. RTO está relacionado ao tempo de recuperação do serviço."
          }
        ]
      },
      {
        id: "infra-cap-4",
        titulo: "Capítulo 4 — Governança de TI e Gerenciamento de Serviços",
        resumoCurto: "Governança, gestão, alinhamento estratégico, serviços de TI e controles no setor público.",
        secoes: [
          {
            heading: "1. O que é Governança de TI?",
            texto: "Governança de TI é o conjunto de estruturas, princípios, processos e mecanismos de decisão que orientam e monitoram o uso da tecnologia da informação para apoiar os objetivos institucionais.",
            bullets: [
              "Busca alinhar a TI às estratégias e necessidades da organização.",
              "Define responsabilidades e mecanismos de decisão.",
              "Acompanha riscos e controles.",
              "Monitora resultados e desempenho.",
              "Promove transparência e prestação de contas."
            ],
            alertaFgv: "Governança direciona, avalia e monitora. Gestão planeja, constrói, executa e acompanha as atividades para atingir os objetivos definidos."
          },
          {
            heading: "2. Governança e gestão de TI",
            tabela: {
              colunas: ["Governança", "Gestão"],
              linhas: [
                ["Define direcionamento e prioridades.", "Planeja e executa as atividades."],
                ["Avalia necessidades e alternativas.", "Organiza recursos e equipes."],
                ["Monitora resultados e riscos.", "Implementa processos e controles."],
                ["Acompanha o alinhamento estratégico.", "Entrega e opera serviços de TI."]
              ]
            }
          },
          {
            heading: "3. Gerenciamento de serviços de TI",
            texto: "Gerenciamento de serviços de TI reúne práticas para planejar, entregar, operar e melhorar serviços tecnológicos. O objetivo é garantir que os serviços atendam às necessidades dos usuários e da organização.",
            bullets: [
              "Catálogo de serviços: apresenta os serviços disponibilizados aos usuários.",
              "Incidente: interrupção não planejada ou redução da qualidade de um serviço.",
              "Problema: causa ou possível causa de um ou mais incidentes.",
              "Mudança: adição, modificação ou remoção de algo que possa afetar serviços.",
              "Acordo de nível de serviço (SLA): estabelece metas e compromissos de atendimento."
            ]
          },
          {
            heading: "4. Incidente e problema: não confunda",
            tabela: {
              colunas: ["Conceito", "Foco", "Exemplo"],
              linhas: [
                ["Incidente", "Restaurar o serviço o mais rapidamente possível.", "Sistema de outorgas ficou indisponível."],
                ["Problema", "Investigar e tratar a causa dos incidentes.", "Falha recorrente causada por configuração inadequada."]
              ]
            },
            alertaFgv: "Incidente está relacionado ao impacto no serviço. Problema está relacionado à causa real ou potencial desse impacto."
          },
          {
            heading: "5. Indicadores de serviços de TI",
            bullets: [
              "Disponibilidade: percentual do tempo em que o serviço esteve operacional.",
              "Tempo médio de atendimento: tempo utilizado para atender uma solicitação.",
              "Tempo médio de resolução: tempo necessário para solucionar uma ocorrência.",
              "Taxa de incidentes recorrentes: proporção de ocorrências repetidas.",
              "Cumprimento do SLA: percentual de atendimentos dentro do nível de serviço acordado."
            ]
          },
          {
            heading: "6. Governança de TI no setor público",
            texto: "No setor público, a governança de TI deve apoiar a prestação de serviços à sociedade, a eficiência administrativa, a transparência, a segurança e o uso responsável dos recursos públicos.",
            bullets: [
              "Alinhar projetos tecnológicos às necessidades institucionais.",
              "Priorizar investimentos conforme objetivos e riscos.",
              "Estabelecer controles e responsabilidades.",
              "Acompanhar contratos e serviços de tecnologia.",
              "Proteger informações e garantir continuidade dos serviços.",
              "Monitorar indicadores e resultados."
            ]
          },
          {
            heading: "7. Exemplo aplicado à SP Águas",
            texto: "Considere um sistema utilizado para consultar dados de outorgas, fiscalizações e reservatórios. A governança de TI define prioridades, responsabilidades, critérios de segurança e indicadores. A gestão de TI executa as atividades necessárias para manter o sistema disponível e adequado aos usuários.",
            bullets: [
              "API: permite integrar o sistema de outorgas a um painel de indicadores.",
              "Nuvem: pode fornecer infraestrutura para hospedar aplicações e bases.",
              "Segurança: controla quem consulta ou altera informações.",
              "Backup: permite recuperar dados após falhas.",
              "Gerenciamento de serviços: organiza incidentes, problemas e mudanças."
            ]
          }
        ]
      }
    ],

    exercicios: [
      {
        id: "infra-q1",
        enunciado: "Uma aplicação precisa consultar os dados de uma outorga em outro sistema por meio de uma API RESTful. Qual método HTTP é normalmente utilizado para essa consulta?",
        opcoes: [
          "A) POST",
          "B) GET",
          "C) DELETE",
          "D) PATCH"
        ],
        correta: 1,
        comentario: "GET é o método normalmente utilizado para recuperar ou consultar recursos."
      },
      {
        id: "infra-q2",
        enunciado: "Qual alternativa apresenta corretamente a finalidade do formato JSON?",
        opcoes: [
          "A) Executar comandos diretamente no sistema operacional.",
          "B) Substituir o protocolo HTTP.",
          "C) Representar e intercambiar dados em uma estrutura textual.",
          "D) Criptografar automaticamente todos os dados."
        ],
        correta: 2,
        comentario: "JSON é um formato textual leve utilizado para estruturar e intercambiar informações entre aplicações."
      },
      {
        id: "infra-q3",
        enunciado: "Uma organização contrata uma aplicação pronta, acessada pela internet, sem administrar diretamente servidores ou sistema operacional. Qual modelo de serviço está sendo utilizado?",
        opcoes: [
          "A) IaaS",
          "B) PaaS",
          "C) SaaS",
          "D) Nuvem privada"
        ],
        correta: 2,
        comentario: "SaaS fornece software pronto como serviço. O usuário utiliza a aplicação sem administrar diretamente sua infraestrutura."
      },
      {
        id: "infra-q4",
        enunciado: "Uma instituição deseja combinar uma nuvem privada com serviços de uma nuvem pública. Qual modelo de implantação corresponde a essa combinação?",
        opcoes: [
          "A) Nuvem híbrida",
          "B) Nuvem exclusivamente pública",
          "C) Nuvem exclusivamente privada",
          "D) SaaS"
        ],
        correta: 0,
        comentario: "A nuvem híbrida combina ambientes de nuvem distintos, como nuvem pública e privada."
      },
      {
        id: "infra-q5",
        enunciado: "Um sistema permite que apenas usuários autorizados consultem informações pessoais. Qual princípio da tríade CIA está sendo diretamente protegido?",
        opcoes: [
          "A) Disponibilidade",
          "B) Escalabilidade",
          "C) Confidencialidade",
          "D) Elasticidade"
        ],
        correta: 2,
        comentario: "Confidencialidade garante que informações sejam acessadas apenas por pessoas ou sistemas autorizados."
      },
      {
        id: "infra-q6",
        enunciado: "Um usuário informa sua senha e, em seguida, confirma sua identidade por meio de um aplicativo autenticador. Essa prática caracteriza:",
        opcoes: [
          "A) Compartilhamento de credenciais.",
          "B) Autenticação multifator.",
          "C) Autorização irrestrita.",
          "D) Backup diferencial."
        ],
        correta: 1,
        comentario: "A senha representa algo que o usuário sabe; o aplicativo autenticador representa algo que possui. São fatores de categorias diferentes."
      },
      {
        id: "infra-q7",
        enunciado: "Em um plano de recuperação, a organização define que aceita perder no máximo 30 minutos de dados. Qual indicador está relacionado a esse limite?",
        opcoes: [
          "A) RTO",
          "B) SLA",
          "C) RPO",
          "D) MTTR"
        ],
        correta: 2,
        comentario: "RPO define o limite de perda de dados tolerável, expresso em tempo. RTO define o tempo aceitável para recuperar o serviço."
      },
      {
        id: "infra-q8",
        enunciado: "Um serviço apresenta falhas recorrentes. A equipe atua para identificar a causa dessas ocorrências, em vez de apenas restaurar o serviço a cada falha. Qual prática está sendo aplicada?",
        opcoes: [
          "A) Gerenciamento de problemas.",
          "B) Gerenciamento de capacidade exclusivamente.",
          "C) Gerenciamento de catálogo.",
          "D) Gerenciamento de acesso físico."
        ],
        correta: 0,
        comentario: "O gerenciamento de problemas busca identificar e tratar as causas reais ou potenciais de incidentes."
      },
      {
        id: "infra-q9",
        enunciado: "Na governança de TI, qual atividade está mais diretamente relacionada ao direcionamento estratégico?",
        opcoes: [
          "A) Executar rotinas diárias de suporte.",
          "B) Definir prioridades e monitorar o alinhamento da TI aos objetivos institucionais.",
          "C) Instalar individualmente todos os computadores.",
          "D) Atender exclusivamente chamados de usuários."
        ],
        correta: 1,
        comentario: "A governança direciona, avalia e monitora o uso da TI em alinhamento aos objetivos institucionais."
      },
      {
        id: "infra-q10",
        enunciado: "Um usuário possui permissão para consultar uma base, mas não para alterar seus registros. Qual conceito está sendo aplicado?",
        opcoes: [
          "A) Controle de acesso e autorização.",
          "B) Elasticidade.",
          "C) Transferência assíncrona.",
          "D) Criptografia assimétrica."
        ],
        correta: 0,
        comentario: "A autorização define quais operações o usuário pode realizar. O controle de acesso aplica essas permissões."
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
