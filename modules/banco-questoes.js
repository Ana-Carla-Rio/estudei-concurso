
(function () {
  const banco = [
    {
      id: "q1", disciplina: "Direito Constitucional", banca: "FGV", ano: 2025,
      enunciado: "Segundo a Constituição Federal de 1988, são direitos sociais expressamente previstos no art. 6º, EXCETO:",
      opcoes: ["Educação, saúde e alimentação", "Moradia, transporte e lazer", "Propriedade privada ilimitada e herança compulsória", "Trabalho, previdência social e proteção à maternidade"],
      correta: 2,
      comentario: "A propriedade privada é princípio da ordem econômica e direito individual, não integrando o rol do art. 6º."
    },
    {
      id: "q2", disciplina: "Direito Administrativo", banca: "CEBRASPE", ano: 2025,
      enunciado: "A autotutela administrativa permite que a Administração Pública anule seus próprios atos ilegais e revogue aqueles por motivo de conveniência ou oportunidade.",
      opcoes: ["Correto, respeitados os direitos adquiridos e o prazo decadencial quando cabível", "Incorreto, pois apenas o Poder Judiciário pode anular atos administrativos"],
      correta: 0,
      comentario: "As Súmulas 346 e 473 do STF consagram o princípio da autotutela administrativa."
    },
    {
      id: "q3", disciplina: "Governança de TI", banca: "FCC", ano: 2025,
      enunciado: "No ITIL 4, qual prática é responsável por gerenciar incidentes para restaurar a operação normal do serviço o mais rápido possível?",
      opcoes: ["Gerenciamento de Mudanças", "Gerenciamento de Incidentes", "Gerenciamento de Capacidade", "Gerenciamento de Portfólio"],
      correta: 1,
      comentario: "O Gerenciamento de Incidentes busca minimizar o impacto negativo e restaurar o serviço."
    },
    {
      id: "q4", disciplina: "Raciocínio Lógico", banca: "VUNESP", ano: 2024,
      enunciado: "A negação lógica da proposição 'Se estudo todos os dias, então passo no concurso' é equivalente a:",
      opcoes: ["Não estudo todos os dias e não passo no concurso", "Estudo todos os dias e não passo no concurso", "Se não estudo todos os dias, então não passo no concurso", "Estudo todos os dias ou passo no concurso"],
      correta: 1,
      comentario: "A negação de p → q é p ∧ ¬q."
    },
    {
      id: "q5", disciplina: "Governança de TI", banca: "FGV", ano: 2025,
      enunciado: "No COBIT 2019, qual domínio concentra os processos voltados ao alinhamento estratégico, planejamento e organização da TI?",
      opcoes: ["EDM (Avaliar, Dirigir e Monitorar)", "APO (Alinhar, Planejar e Organizar)", "BAI (Construir, Adquirir e Implementar)", "DSS (Entregar, Servir e Suportar)"],
      correta: 1,
      comentario: "O domínio APO trata de estratégia, organização, arquitetura, riscos e portfólio de TI."
    },
    {
      id: "q6", disciplina: "Banco de Dados & SQL", banca: "CEBRASPE", ano: 2025,
      enunciado: "Em SQL, qual cláusula é utilizada para filtrar grupos retornados por uma operação GROUP BY?",
      opcoes: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
      correta: 1,
      comentario: "WHERE filtra linhas antes da agregação; HAVING filtra grupos após o GROUP BY."
    },
    {
      id: "q7", disciplina: "Engenharia de Software", banca: "FCC", ano: 2025,
      enunciado: "No Scrum, qual evento inspeciona o incremento e permite adaptar o Product Backlog junto às partes interessadas?",
      opcoes: ["Daily Scrum", "Sprint Planning", "Sprint Review", "Sprint Retrospective"],
      correta: 2,
      comentario: "A Sprint Review avalia o incremento e adapta o Product Backlog."
    },
    {
      id: "q8", disciplina: "Segurança da Informação", banca: "VUNESP", ano: 2025,
      enunciado: "Qual princípio da segurança da informação garante que os dados não foram alterados de forma não autorizada?",
      opcoes: ["Confidencialidade", "Integridade", "Disponibilidade", "Não repúdio"],
      correta: 1,
      comentario: "Integridade assegura que a informação permaneça exata e completa."
    },
    {
      id: "q9", disciplina: "Legislação (LGPD)", banca: "FGV", ano: 2025,
      enunciado: "O tratamento de dados pessoais pelo Poder Público deve observar, entre outros, o princípio da:",
      opcoes: ["Ocultação da base legal", "Necessidade, limitando o tratamento ao mínimo necessário", "Venda livre de bases cadastrais a terceiros", "Dispensa automática de segurança técnica"],
      correta: 1,
      comentario: "O art. 6º, III, da LGPD define o princípio da necessidade."
    },
    {
      id: "q10", disciplina: "Legislação (Licitações)", banca: "CEBRASPE", ano: 2025,
      enunciado: "Segundo a Lei nº 14.133/2021, qual modalidade é obrigatória para aquisição de bens e serviços comuns?",
      opcoes: ["Concorrência", "Pregão", "Diálogo competitivo", "Leilão"],
      correta: 1,
      comentario: "O pregão é a modalidade obrigatória para aquisição de bens e serviços comuns."
    },
    {
      id: "q11", disciplina: "Cloud & Arquitetura", banca: "FGV", ano: 2025,
      enunciado: "Em arquiteturas de nuvem, qual modelo transfere ao provedor a gestão da infraestrutura, runtime e middleware?",
      opcoes: ["IaaS", "PaaS / Serverless", "On-Premises", "Colocation"],
      correta: 1,
      comentario: "PaaS e serverless abstraem a gestão de servidores e componentes da plataforma."
    },
    {
      id: "q12", disciplina: "APIs & Integração", banca: "CEBRASPE", ano: 2025,
      enunciado: "Em APIs RESTful, qual método HTTP é idempotente e normalmente utilizado para substituir integralmente um recurso?",
      opcoes: ["POST", "PUT", "CONNECT", "TRACE"],
      correta: 1,
      comentario: "PUT é idempotente: repetir a mesma requisição produz o mesmo estado final."
    },
    {
      id: "q13", disciplina: "Banco de Dados & SQL", banca: "FCC", ano: 2025,
      enunciado: "Na propriedade ACID, qual característica garante que transações concorrentes não interfiram indevidamente umas nas outras?",
      opcoes: ["Atomicidade", "Consistência", "Isolamento", "Durabilidade"],
      correta: 2,
      comentario: "Isolamento controla a interação entre transações simultâneas."
    },
    {
      id: "q14", disciplina: "Governança de TI", banca: "FGV", ano: 2025,
      enunciado: "No ITIL 4, qual diferença básica existe entre Incidente e Problema?",
      opcoes: ["Incidente é a causa raiz; Problema é a interrupção temporária", "Incidente é uma interrupção não planejada; Problema é a causa de um ou mais incidentes", "Não há diferença prática entre ambos", "Problema ocorre apenas em ambientes de teste"],
      correta: 1,
      comentario: "Incidente busca restaurar o serviço; Problema investiga causas de incidentes."
    },
    {
      id: "q15", disciplina: "Gestão de Projetos", banca: "CEBRASPE", ano: 2025,
      enunciado: "A decomposição hierárquica do escopo do trabalho de um projeto é representada por:",
      opcoes: ["Matriz RACI", "Estrutura Analítica do Projeto (EAP / WBS)", "Burndown Chart", "Diagrama de Ishikawa"],
      correta: 1,
      comentario: "A EAP organiza o escopo em entregas e pacotes de trabalho."
    },
    {
      id: "q16", disciplina: "Direito Administrativo", banca: "FGV", ano: 2025,
      enunciado: "Sobre a Lei de Acesso à Informação, a regra geral na Administração Pública é:",
      opcoes: ["O sigilo prévio, salvo requerimento judicial", "A publicidade e a transparência, sendo o sigilo exceção", "A restrição a servidores estatutários", "A cobrança obrigatória por consulta digital"],
      correta: 1,
      comentario: "A LAI consagra a publicidade como regra e o sigilo como exceção."
    },
    {
      id: "q17", disciplina: "Legislação (LGPD)", banca: "VUNESP", ano: 2025,
      enunciado: "Qual figura na LGPD atua como canal de comunicação entre controlador, titulares e ANPD?",
      opcoes: ["Operador", "Encarregado (DPO)", "Controlador Adjunto", "Auditor Externo"],
      correta: 1,
      comentario: "O encarregado atua como canal de comunicação e recebe solicitações dos titulares."
    },
    {
      id: "q18", disciplina: "Segurança da Informação", banca: "CEBRASPE", ano: 2025,
      enunciado: "A autenticação multifator reduz o risco de comprometimento de conta ao combinar fatores de categorias distintas, como:",
      opcoes: ["Duas senhas diferentes", "Algo que o usuário sabe e algo que possui ou é", "Dois logins consecutivos", "Apenas bloqueio por IP"],
      correta: 1,
      comentario: "MFA combina fatores de conhecimento, posse e/ou inerência."
    },
    {
      id: "q19", disciplina: "Direito Constitucional", banca: "FCC", ano: 2025,
      enunciado: "São princípios expressos da Administração Pública no caput do art. 37 da Constituição Federal:",
      opcoes: ["Legalidade, impessoalidade, moralidade, publicidade e eficiência", "Soberania, cidadania, pluralismo, dignidade e livre iniciativa", "Razoabilidade, proporcionalidade, autotutela, finalidade e continuidade", "Economicidade, celeridade, isonomia, sigilo e supremacia"],
      correta: 0,
      comentario: "O mnemônico LIMPE corresponde aos princípios expressos do art. 37."
    },
    {
      id: "q20", disciplina: "Raciocínio Lógico", banca: "FGV", ano: 2025,
      enunciado: "A proposição composta p → q é logicamente equivalente à sua contrapositiva, que é:",
      opcoes: ["q → p", "¬p → ¬q", "¬q → ¬p", "p ∧ ¬q"],
      correta: 2,
      comentario: "A contrapositiva inverte a ordem e nega ambos os termos."
    },

    // DATAPREV 2026 — questões selecionadas da prova Tipo 2
    {
      id: "q21", disciplina: "Legislação (LGPD)", banca: "FGV", ano: 2026,
      enunciado: "Com base na LGPD, no que diz respeito à segurança e às boas práticas, à fiscalização e à ANPD, analise: I. Controladores e operadores podem formular regras de boas práticas e governança. II. Compete à ANPD zelar pela proteção dos dados, fiscalizar e aplicar sanções. III. Na aplicação das sanções, a ANPD desconsidera mecanismos internos de prevenção e medidas corretivas. Está correto o que se afirma em:",
      opcoes: ["I, apenas.", "I e II, apenas.", "I e III, apenas.", "II e III, apenas.", "I, II e III."],
      correta: 1,
      comentario: "As afirmativas I e II estão corretas. A afirmativa III está incorreta: mecanismos internos de prevenção e medidas corretivas podem ser considerados na aplicação das sanções."
    },
    {
      id: "q22", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Uma VPN deve garantir confidencialidade, integridade, autenticidade, proteção contra replay e ocultação dos endereços IP internos. Qual protocolo e modo IPSec atendem aos requisitos?",
      opcoes: ["AH, modo túnel", "AH, modo transporte", "ESP, modo túnel", "ESP, modo transporte", "IKEv2 isoladamente, sem AH ou ESP"],
      correta: 2,
      comentario: "ESP em modo túnel oferece confidencialidade e proteção dos pacotes encapsulados, ocultando os endereços internos."
    },
    {
      id: "q23", disciplina: "Cloud & Arquitetura", banca: "FGV", ano: 2026,
      enunciado: "Três sistemas serão migrados para nuvem: A utiliza aplicação fornecida pelo provedor; B administra sistema operacional, armazenamento e aplicações; C implanta aplicações próprias em plataforma gerenciada. Os modelos A, B e C são, respectivamente:",
      opcoes: ["SaaS, PaaS e IaaS", "PaaS, IaaS e SaaS", "IaaS, SaaS e PaaS", "PaaS, SaaS e IaaS", "SaaS, IaaS e PaaS"],
      correta: 4,
      comentario: "A corresponde a SaaS, B a IaaS e C a PaaS."
    },
    {
      id: "q24", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Um sistema ficou inacessível após volume anormal de requisições, sem alteração dos dados. Um relatório confidencial foi acessado por destinatários sem permissão, sem modificação do conteúdo. Quais princípios foram violados, respectivamente?",
      opcoes: ["Integridade e autenticidade", "Confidencialidade e disponibilidade", "Disponibilidade e confidencialidade", "Confidencialidade e integridade", "Disponibilidade e autenticidade"],
      correta: 2,
      comentario: "A indisponibilidade do sistema viola disponibilidade; o acesso não autorizado ao relatório viola confidencialidade."
    },
    {
      id: "q25", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Sobre DES, RSA, MD5 e SHA-1, analise: I. O DES apresenta vulnerabilidade a força bruta em comparação ao AES-128. II. Gerar novo par de chaves RSA elimina riscos de colisão de hash. III. MD5 e SHA-1 apresentam risco de colisões. Está correto o que se afirma em:",
      opcoes: ["I, apenas.", "I e II, apenas.", "I e III, apenas.", "II e III, apenas.", "I, II e III."],
      correta: 2,
      comentario: "I e III estão corretas. A troca das chaves RSA não elimina colisões da função hash."
    },
    {
      id: "q26", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Em auditoria de dispositivos IoT, foi identificado que o dispositivo instala atualizações de firmware sem verificar assinatura digital ou integridade do pacote. Segundo o OWASP IoT Top 10 (2018), essa falha é classificada como:",
      opcoes: ["Insecure Network Services (I2)", "Lack of Secure Update Mechanism (I4)", "Insecure Data Transfer and Storage (I7)", "Lack of Device Management (I8)", "Weak, Guessable, or Hardcoded Passwords (I1)"],
      correta: 1,
      comentario: "A categoria I4 trata da ausência de mecanismo seguro de atualização, incluindo validação criptográfica do firmware."
    },
    {
      id: "q27", disciplina: "Raciocínio Lógico", banca: "FGV", ano: 2026,
      enunciado: "Considere o conjunto não vazio de equipamentos examinados. Todos receberam etiqueta patrimonial e tiveram sua localização registrada no inventário. Qual é a negação lógica dessa afirmação?",
      opcoes: ["Pelo menos um equipamento recebeu etiqueta e teve sua localização registrada.", "Nenhum equipamento recebeu etiqueta nem teve sua localização registrada.", "Nenhum equipamento recebeu simultaneamente etiqueta e teve sua localização registrada.", "Pelo menos um equipamento não recebeu etiqueta e não teve sua localização registrada.", "Pelo menos um equipamento não recebeu etiqueta ou não teve sua localização registrada."],
      correta: 4,
      comentario: "A negação de 'todos P e Q' é 'existe pelo menos um que não P ou não Q'."
    },
    {
      id: "q28", disciplina: "Raciocínio Lógico", banca: "FGV", ano: 2026,
      enunciado: "Se a taxa de ocupação dos servidores for superior a 80%, então as rotinas não prioritárias serão transferidas para o período noturno. Essa regra é logicamente equivalente a:",
      opcoes: ["A taxa é menor ou igual a 80% ou as rotinas serão transferidas para o período noturno.", "A taxa é menor ou igual a 80% e as rotinas serão transferidas para o período noturno.", "A taxa é superior a 80% ou as rotinas não serão transferidas.", "Se as rotinas forem transferidas, então a taxa será superior a 80%.", "A taxa é inferior a 80% ou as rotinas não serão transferidas."],
      correta: 0,
      comentario: "A implicação p → q equivale a ¬p ∨ q. A negação de taxa superior a 80% é taxa menor ou igual a 80%."
    },
    {
      id: "q29", disciplina: "Raciocínio Lógico", banca: "FGV", ano: 2026,
      enunciado: "Toda alteração emergencial foi implantada no mesmo dia em que foi autorizada. Toda alteração implantada no mesmo dia da autorização foi submetida a revisão posterior. A alteração Alfa não foi submetida a revisão posterior. Conclui-se necessariamente que Alfa:",
      opcoes: ["Não foi autorizada.", "Foi autorizada, mas não foi implantada.", "Não foi classificada como emergencial.", "Foi implantada em dia posterior ao da autorização.", "Foi emergencial, mas não foi implantada no mesmo dia."],
      correta: 2,
      comentario: "Se fosse emergencial, teria sido implantada no mesmo dia e, consequentemente, revisada. Como não houve revisão, não pode ser classificada como emergencial."
    },
    {
      id: "q30", disciplina: "Inteligência Artificial", banca: "FGV", ano: 2026,
      enunciado: "A expansão dos modelos de inteligência artificial impulsiona a construção de data centers. Qual impacto ambiental está mais diretamente relacionado a esses empreendimentos?",
      opcoes: ["Redução da cobertura vegetal pela instalação de cabos.", "Descarte frequente de eletrônicos junto aos resíduos domiciliares.", "Contaminação do solo por fluidos liberados durante a transferência de dados.", "Aumento de emissões pela combustão realizada no interior dos servidores.", "Pressão sobre a disponibilidade de água e energia, demandadas pelo processamento e refrigeração."],
      correta: 4,
      comentario: "Data centers demandam grande quantidade de energia e, em determinados sistemas, água para refrigeração."
    },
    {
      id: "q31", disciplina: "Atualidades", banca: "FGV", ano: 2026,
      enunciado: "O Brasil acionou a Organização Mundial do Comércio para contestar tarifas impostas pelos Estados Unidos. Nesse caso, a atuação da OMC pode:",
      opcoes: ["Suspender os Estados Unidos da organização.", "Determinar indenizações às empresas brasileiras.", "Instaurar painel para avaliar a compatibilidade das tarifas com os acordos em vigor.", "Impor tarifas equivalentes aos produtos norte-americanos.", "Cancelar diretamente as tarifas questionadas."],
      correta: 2,
      comentario: "O mecanismo de solução de controvérsias da OMC pode instaurar painel para examinar a compatibilidade das medidas com os acordos."
    },
    {
      id: "q32", disciplina: "Atualidades", banca: "FGV", ano: 2026,
      enunciado: "Uma situação de conflito no Estreito de Ormuz afeta uma passagem marítima utilizada por exportadores de petróleo e gás. Qual impacto imediato pode ocorrer sobre o comércio internacional de energia?",
      opcoes: ["Redirecionamento dos navios pelo Canal de Suez, que substitui Ormuz.", "Deslocamento dos embarques para oleodutos terrestres, preservando o volume.", "Retração do tráfego de petroleiros, com elevação dos custos de transporte e das cotações internacionais.", "Efeitos limitados às exportações iranianas.", "Compensação imediata da oferta pelos demais membros da OPEP."],
      correta: 2,
      comentario: "A restrição ao tráfego em uma rota estratégica pode reduzir embarques e elevar custos logísticos e preços."
    },
    {
      id: "q33", disciplina: "Inteligência Artificial", banca: "FGV", ano: 2026,
      enunciado: "Os modelos de linguagem de grande porte pertencem à categoria dos modelos generativos. Seu funcionamento básico para geração de textos fundamenta-se em:",
      opcoes: ["Consultar banco fixo de respostas pré-programadas.", "Limitar-se à correção ortográfica e gramatical.", "Realizar buscas em tempo real em enciclopédias virtuais.", "Calcular estatisticamente a probabilidade de ocorrência dos próximos termos, com base nos padrões identificados no treinamento.", "Escanear o disco rígido do usuário para replicar seu estilo."],
      correta: 3,
      comentario: "Modelos de linguagem aprendem padrões estatísticos e estimam a probabilidade de sequências de tokens."
    },
    {
      id: "q34", disciplina: "Inteligência Artificial", banca: "FGV", ano: 2026,
      enunciado: "Sobre métodos de Aprendizado de Máquina, analise: I. Na aprendizagem bayesiana, previsões consideram o espaço de hipóteses ponderado por probabilidades. II. No aprendizado por reforço, o agente decide ações para maximizar sua utilidade a longo prazo. III. No aprendizado profundo, hipóteses são estruturadas como redes de funções interconectadas por pesos ajustáveis. As afirmativas são, respectivamente:",
      opcoes: ["V – V – F.", "F – V – V.", "V – F – V.", "V – V – V.", "F – F – V."],
      correta: 2,
      comentario: "A sequência indicada no gabarito da prova Tipo 2 é V – F – V."
    },
    {
      id: "q35", disciplina: "Inteligência Artificial", banca: "FGV", ano: 2026,
      enunciado: "Acerca dos conceitos de Inteligência Artificial, analise: I. Redes neurais artificiais são sistemas com unidades de processamento interconectadas que computam funções matemáticas. II. Processamento de linguagem natural envolve métodos para permitir que sistemas compreendam linguagem falada ou escrita. III. O teste de Turing mede a capacidade de processamento numérico e velocidade de cálculo. Está correto o que se afirma em:",
      opcoes: ["I, apenas.", "I e II, apenas.", "I e III, apenas.", "II e III, apenas.", "I, II e III."],
      correta: 1,
      comentario: "I e II estão corretas. O teste de Turing avalia a capacidade de uma máquina apresentar comportamento inteligente indistinguível do humano em uma interação."
    },
    {
      id: "q36", disciplina: "Legislação (LGPD)", banca: "FGV", ano: 2026,
      enunciado: "Um órgão federal pretende publicar nome completo, CPF integral, relatório médico e diagnóstico CID de candidatos PcD. Considerando a LGPD, qual solução concilia transparência e proteção de dados?",
      opcoes: ["Publicar integralmente os dados, pois a LGPD não se aplica a concursos públicos.", "Decretar sigilo absoluto de todo o resultado da cota.", "Aplicar necessidade e minimização, publicando apenas informações indispensáveis e restringindo o acesso ao laudo detalhado.", "Exigir consentimento para publicar laudos completos, sob pena de eliminação.", "Anonimizar irreversivelmente todos os dados, inclusive no sistema interno."],
      correta: 2,
      comentario: "A divulgação deve respeitar os princípios da necessidade e minimização, evitando exposição excessiva de dados pessoais sensíveis."
    },
    {
      id: "q37", disciplina: "Legislação (Direito Digital)", banca: "FGV", ano: 2026,
      enunciado: "Nos termos do Marco Civil da Internet, sobre os deveres de retenção de dados aplicáveis aos provedores de conexão e de aplicações, assinale a afirmativa correta.",
      opcoes: ["O provedor de conexão deve manter registros de conexão por seis meses.", "O provedor de conexão deve guardar também todo o histórico de navegação por um ano.", "O provedor de aplicações só pode guardar registros após ordem judicial.", "O provedor de aplicações constituído como pessoa jurídica e que exerça atividade de forma organizada e com fins econômicos deve manter registros de acesso a aplicações por seis meses.", "Ambos devem guardar todos os registros por cinco anos."],
      correta: 3,
      comentario: "O Marco Civil prevê, para provedores de aplicações constituídos como pessoa jurídica e que exerçam atividade organizada com fins econômicos, guarda dos registros de acesso a aplicações pelo prazo legal de seis meses."
    },
    {
      id: "q38", disciplina: "Legislação (LGPD)", banca: "FGV", ano: 2026,
      enunciado: "Com base na LGPD, analise: I. Controladores e operadores podem formular regras de boas práticas e governança. II. Compete à ANPD zelar pela proteção dos dados, fiscalizar e aplicar sanções. III. Na aplicação das sanções, a ANPD desconsidera mecanismos internos de prevenção e medidas corretivas. Está correto o que se afirma em:",
      opcoes: ["I, apenas.", "I e II, apenas.", "I e III, apenas.", "II e III, apenas.", "I, II e III."],
      correta: 1,
      comentario: "I e II estão corretas. A adoção de mecanismos internos de prevenção e medidas corretivas pode ser considerada na aplicação de sanções."
    },
    {
      id: "q39", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Um analista possui credenciais legítimas e autorização para acessar um banco de dados sigiloso. Ele extrai informações e as vende a terceiros. Considerando estritamente o crime de invasão de dispositivo informático do art. 154-A do Código Penal, assinale a afirmativa correta.",
      opcoes: ["Responde por invasão qualificada mesmo possuindo autorização de acesso.", "O crime exige instalação de vírus ou malware.", "Praticou invasão com aumento de pena e ação pública condicionada à representação.", "O crime se consumou ao conectar o banco à internet.", "A conduta não configura o crime de invasão do art. 154-A, pois o tipo exige acesso sem autorização, embora possa configurar outros crimes."],
      correta: 4,
      comentario: "O enunciado destaca que o agente possuía autorização legítima de acesso. A conduta descrita não preenche, por si só, a elementar de invasão sem autorização."
    },
    {
      id: "q40", disciplina: "Legislação (LGPD)", banca: "FGV", ano: 2026,
      enunciado: "Uma universidade federal deseja integrar seu sistema de inscrições a bases cadastrais públicas para preencher nome e data de nascimento a partir do CPF. Considerando LAI e LGPD, como deve proceder?",
      opcoes: ["Solicitar a base completa via SIC com fundamento na transparência passiva.", "Exigir consentimento prévio expresso em todos os casos, sem exceção.", "Solicitar publicação dos dados no Portal da Transparência para extração livre.", "Utilizar mecanismos oficiais de interoperabilidade ou acordo de compartilhamento, justificando a necessidade para finalidade pública e competências legais.", "Conceder acesso amplo e irrestrito a todos os servidores."],
      correta: 3,
      comentario: "O compartilhamento deve ocorrer por mecanismos oficiais, com finalidade pública, necessidade e observância das regras de proteção de dados."
    },
    {
      id: "q41", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Uma VPN deve garantir confidencialidade, integridade, autenticidade, proteção contra replay e ocultação dos endereços IP internos. Qual protocolo e modo IPSec atendem aos requisitos?",
      opcoes: ["AH, modo túnel", "AH, modo transporte", "ESP, modo túnel", "ESP, modo transporte", "IKEv2 isoladamente, sem AH ou ESP"],
      correta: 2,
      comentario: "ESP em modo túnel protege o conteúdo e encapsula o pacote IP original."
    },
    {
      id: "q42", disciplina: "Cloud & Arquitetura", banca: "FGV", ano: 2026,
      enunciado: "Três sistemas serão migrados para nuvem: A utiliza aplicação fornecida pelo provedor; B administra sistema operacional, armazenamento e aplicações; C implanta aplicações próprias em plataforma gerenciada. Os modelos A, B e C são, respectivamente:",
      opcoes: ["SaaS, PaaS e IaaS", "PaaS, IaaS e SaaS", "IaaS, SaaS e PaaS", "PaaS, SaaS e IaaS", "SaaS, IaaS e PaaS"],
      correta: 4,
      comentario: "A corresponde a SaaS, B a IaaS e C a PaaS."
    },
    {
      id: "q43", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Um sistema ficou inacessível após volume anormal de requisições, sem alteração dos dados. Um relatório confidencial foi acessado por destinatários sem permissão, sem modificação do conteúdo. Quais princípios foram violados, respectivamente?",
      opcoes: ["Integridade e autenticidade", "Confidencialidade e disponibilidade", "Disponibilidade e confidencialidade", "Confidencialidade e integridade", "Disponibilidade e autenticidade"],
      correta: 2,
      comentario: "A indisponibilidade do sistema viola disponibilidade; o acesso não autorizado ao relatório viola confidencialidade."
    },
    {
      id: "q44", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Um sistema utiliza DES para cifrar dados e RSA sobre resumo criptográfico MD5 para assinaturas digitais. Analise: I. DES é vulnerável à força bruta em comparação com AES-128. II. Gerar novo par de chaves RSA elimina riscos de colisão de hash. III. MD5 e SHA-1 mantêm risco de colisões. Está correto o que se afirma em:",
      opcoes: ["I, apenas.", "I e II, apenas.", "I e III, apenas.", "II e III, apenas.", "I, II e III."],
      correta: 2,
      comentario: "I e III estão corretas. Trocar as chaves RSA não elimina colisões da função hash."
    },
    {
      id: "q45", disciplina: "Segurança da Informação", banca: "FGV", ano: 2026,
      enunciado: "Um dispositivo IoT instala atualizações de firmware sem verificar assinatura digital ou integridade do pacote. Segundo o OWASP IoT Top 10 (2018), essa falha é classificada como:",
      opcoes: ["Insecure Network Services (I2)", "Lack of Secure Update Mechanism (I4)", "Insecure Data Transfer and Storage (I7)", "Lack of Device Management (I8)", "Weak, Guessable, or Hardcoded Passwords (I1)"],
      correta: 1,
      comentario: "A categoria I4 trata da ausência de mecanismo seguro de atualização, incluindo validação criptográfica do firmware."
    }
  ];

  // Valida a estrutura das questões antes de disponibilizá-las.
  const ids = new Set();

  banco.forEach((q) => {
    if (ids.has(q.id)) {
      throw new Error("ID de questão duplicado: " + q.id);
    }
    ids.add(q.id);

    if (
      !Array.isArray(q.opcoes) ||
      !Number.isInteger(q.correta) ||
      q.correta < 0 ||
      q.correta >= q.opcoes.length
    ) {
      throw new Error("Questão com gabarito inválido: " + q.id);
    }
  });

  window.BANCO_QUESTOES = banco;

  function esc(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (caractere) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[caractere]);
  }

  const concursosPadrao = [
    {
      id: "sp-aguas",
      orgao: "SP Águas",
      cargo: "Área Administrativa / Operacional",
      janelaProva: "31/01/2027 (janela de atenção)",
      prioridade: "Alta",
      pesos: [
        { disciplina: "Direito Administrativo", peso: 30 },
        { disciplina: "Legislação (LGPD & Licitações)", peso: 25 },
        { disciplina: "Raciocínio Lógico", peso: 20 },
        { disciplina: "Governança de TI & Controles", peso: 25 }
      ]
    },
    {
      id: "cetesb",
      orgao: "CETESB",
      cargo: "Analista de TI / Técnico Administrativo",
      janelaProva: "Acompanhar publicação",
      prioridade: "Alta",
      pesos: [
        { disciplina: "Governança de TI", peso: 30 },
        { disciplina: "Banco de Dados & SQL", peso: 25 },
        { disciplina: "Segurança da Informação", peso: 25 },
        { disciplina: "Direito Constitucional", peso: 20 }
      ]
    },
    {
      id: "saude-fns",
      orgao: "Fundo Nacional de Saúde / Ministério da Saúde",
      cargo: "PSS 001/2026 (Dados e Gestão)",
      janelaProva: "Acompanhar cronograma oficial",
      prioridade: "Média-Alta",
      pesos: [
        { disciplina: "Banco de Dados & SQL", peso: 30 },
        { disciplina: "Gestão de Projetos", peso: 25 },
        { disciplina: "Direito Administrativo", peso: 25 },
        { disciplina: "Legislação (LGPD)", peso: 20 }
      ]
    }
  ];

  const DISCIPLINA_MAP = {
    "Legislação (LGPD & Licitações)": [
      "Legislação (LGPD)",
      "Legislação (Licitações)"
    ],
    "Governança de TI & Controles": ["Governança de TI"],
    "Governança de TI": ["Governança de TI"],
    "Direito Constitucional": ["Direito Constitucional"],
    "Direito Administrativo": ["Direito Administrativo"],
    "Raciocínio Lógico": ["Raciocínio Lógico"],
    "Banco de Dados & SQL": ["Banco de Dados & SQL"],
    "Segurança da Informação": ["Segurança da Informação"],
    "Gestão de Projetos": ["Gestão de Projetos"],
    "Legislação (LGPD)": ["Legislação (LGPD)"],
    "Legislação (Licitações)": ["Legislação (Licitações)"]
  };

  function resolverDisciplinasDoPeso(nomePeso) {
    return DISCIPLINA_MAP[nomePeso] || [nomePeso];
  }

  function encontrarPesoParaQuestao(concursoAtivo, disciplinaQuestao) {
    if (!concursoAtivo || !Array.isArray(concursoAtivo.pesos)) {
      return null;
    }

    for (const item of concursoAtivo.pesos) {
      const equivalentes = resolverDisciplinasDoPeso(item.disciplina);
      if (equivalentes.includes(disciplinaQuestao)) return item;
    }

    return null;
  }

  function normalizarResposta(salva, questao) {
    if (salva === undefined || salva === null) return null;

    if (typeof salva === "number") {
      return {
        escolhida: salva,
        correta: salva === questao.correta
      };
    }

    if (
      typeof salva === "object" &&
      typeof salva.escolhida === "number"
    ) {
      return {
        escolhida: salva.escolhida,
        correta: typeof salva.correta === "boolean"
          ? salva.correta
          : salva.escolhida === questao.correta
      };
    }

    return null;
  }

  const stateLocal = {
    concursoFiltro: "TODOS",
    disciplinaFiltro: "TODAS",
    indice: 0
  };

  function render(container, state) {
    if (!container) return;

    const safeState = state || window.App?.state || {};

    if (!safeState.respostasBanco) {
      safeState.respostasBanco = {};
    }

    const concursos =
      Array.isArray(window.CONCURSOS_ALVO) &&
      window.CONCURSOS_ALVO.length
        ? window.CONCURSOS_ALVO
        : concursosPadrao;

    const concursoAtivo = concursos.find(
      (c) => c.id === stateLocal.concursoFiltro
    ) || null;

    const disciplinasPermitidas = concursoAtivo
      ? [
          ...new Set(
            (concursoAtivo.pesos || []).flatMap(
              (p) => resolverDisciplinasDoPeso(p.disciplina)
            )
          )
        ]
      : [...new Set(banco.map((q) => q.disciplina))];

    const disciplinas = ["TODAS", ...disciplinasPermitidas];

    if (!disciplinas.includes(stateLocal.disciplinaFiltro)) {
      stateLocal.disciplinaFiltro = "TODAS";
    }

    const filtradas = banco.filter((q) => {
      const passaConcurso =
        !concursoAtivo ||
        disciplinasPermitidas.includes(q.disciplina);

      const passaDisciplina =
        stateLocal.disciplinaFiltro === "TODAS" ||
        q.disciplina === stateLocal.disciplinaFiltro;

      return passaConcurso && passaDisciplina;
    });

    if (stateLocal.indice >= filtradas.length) {
      stateLocal.indice = 0;
    }

    const q = filtradas[stateLocal.indice];

    const rawSalva = q
      ? (
          safeState.respostasBanco[q.id] ??
          safeState.respostas?.[q.id]
        )
      : null;

    const salva = q ? normalizarResposta(rawSalva, q) : null;

    const pesoInfo = q
      ? encontrarPesoParaQuestao(concursoAtivo, q.disciplina)
      : null;

    container.innerHTML = `
      <div class="toolbar">
        <select id="filtro-concurso" aria-label="Filtrar por concurso">
          <option value="TODOS" ${stateLocal.concursoFiltro === "TODOS" ? "selected" : ""}>
            Todos os concursos
          </option>
          ${concursos.map((c) => `
            <option value="${esc(c.id)}" ${c.id === stateLocal.concursoFiltro ? "selected" : ""}>
              ${esc(c.orgao)}
            </option>
          `).join("")}
        </select>

        <select id="filtro-disc" aria-label="Filtrar por disciplina">
          ${disciplinas.map((d) => `
            <option value="${esc(d)}" ${d === stateLocal.disciplinaFiltro ? "selected" : ""}>
              ${esc(d)}
            </option>
          `).join("")}
        </select>

        <button class="btn btn-ghost btn-sm" id="q-prev" type="button">
          Anterior
        </button>

        <button class="btn btn-ghost btn-sm" id="q-next" type="button">
          Próxima
        </button>

        <span class="pill pill-sky">
          ${filtradas.length ? `${stateLocal.indice + 1}/${filtradas.length}` : "0/0"}
        </span>
      </div>

      ${q ? `
        <article class="card">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="pill pill-lavender">${esc(q.disciplina)}</span>
            <span class="pill pill-mint">${esc(q.banca)}</span>
            ${pesoInfo ? `
              <span class="pill pill-peach">
                Peso ${esc(pesoInfo.peso)}% (${esc(concursoAtivo.orgao)})
              </span>
            ` : ""}
          </div>

          <h2 style="font-size:1.1rem;margin:0 0 12px;">
            ${esc(q.enunciado)}
          </h2>

          <div class="option-list">
            ${q.opcoes.map((op, i) => {
              let cls = "option-btn";

              if (salva) {
                if (i === q.correta) {
                  cls += " is-correct";
                } else if (i === salva.escolhida) {
                  cls += " is-wrong";
                }
              }

              return `
                <button class="${cls}" data-idx="${i}" type="button">
                  ${esc(op)}
                </button>
              `;
            }).join("")}
          </div>

          ${salva ? `
            <p class="muted" style="margin-top:12px;">
              <strong>Comentário:</strong>
              ${esc(q.comentario)}
            </p>
          ` : ""}
        </article>
      ` : `
        <div class="card">
          Nenhuma questão encontrada para este filtro.
        </div>
      `}
    `;

    container.querySelector("#filtro-concurso")
      ?.addEventListener("change", (e) => {
        stateLocal.concursoFiltro = e.target.value;
        stateLocal.disciplinaFiltro = "TODAS";
        stateLocal.indice = 0;
        render(container, safeState);
      });

    container.querySelector("#filtro-disc")
      ?.addEventListener("change", (e) => {
        stateLocal.disciplinaFiltro = e.target.value;
        stateLocal.indice = 0;
        render(container, safeState);
      });

    container.querySelector("#q-prev")
      ?.addEventListener("click", () => {
        if (!filtradas.length) return;
        stateLocal.indice =
          (stateLocal.indice - 1 + filtradas.length) %
          filtradas.length;
        render(container, safeState);
      });

    container.querySelector("#q-next")
      ?.addEventListener("click", () => {
        if (!filtradas.length) return;
        stateLocal.indice =
          (stateLocal.indice + 1) % filtradas.length;
        render(container, safeState);
      });

    container.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);

        const registro = {
          escolhida: idx,
          correta: idx === q.correta
        };

        safeState.respostasBanco[q.id] = registro;

        if (safeState.respostas) {
          safeState.respostas[q.id] = registro;
        }

        window.App?.saveState?.();
        render(container, safeState);
      });
    });
  }

  window.ModuloQuestoes = { render };
  window.renderBancoQuestoes = render;
})();
