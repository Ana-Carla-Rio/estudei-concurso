(function () {
  "use strict";

  const banco = [
    {id:"q1",disciplina:"Direito Constitucional",banca:"FGV",ano:2025,enunciado:"Segundo a Constituição Federal de 1988, são direitos sociais expressamente previstos no art. 6º, EXCETO:",opcoes:["Educação, saúde e alimentação","Moradia, transporte e lazer","Propriedade privada ilimitada e herança compulsória","Trabalho, previdência social e proteção à maternidade"],correta:2,comentario:"A propriedade privada é princípio da ordem econômica e direito individual, não integrando o rol do art. 6º."},
    {id:"q2",disciplina:"Direito Administrativo",banca:"CEBRASPE",ano:2025,enunciado:"A autotutela administrativa permite que a Administração Pública anule seus próprios atos ilegais e revogue aqueles por motivo de conveniência ou oportunidade.",opcoes:["Correto, respeitados os direitos adquiridos e o prazo decadencial quando cabível","Incorreto, pois apenas o Poder Judiciário pode anular atos administrativos"],correta:0,comentario:"As Súmulas 346 e 473 do STF consagram o princípio da autotutela administrativa."},
    {id:"q3",disciplina:"Governança de TI",banca:"FCC",ano:2025,enunciado:"No ITIL 4, qual prática é responsável por gerenciar incidentes para restaurar a operação normal do serviço o mais rápido possível?",opcoes:["Gerenciamento de Mudanças","Gerenciamento de Incidentes","Gerenciamento de Capacidade","Gerenciamento de Portfólio"],correta:1,comentario:"O Gerenciamento de Incidentes busca minimizar o impacto negativo e restaurar o serviço."},
    {id:"q4",disciplina:"Raciocínio Lógico",banca:"VUNESP",ano:2024,enunciado:"A negação lógica da proposição 'Se estudo todos os dias, então passo no concurso' é equivalente a:",opcoes:["Não estudo todos os dias e não passo no concurso","Estudo todos os dias e não passo no concurso","Se não estudo todos os dias, então não passo no concurso","Estudo todos os dias ou passo no concurso"],correta:1,comentario:"A negação de p → q é p ∧ ¬q."},
    {id:"q5",disciplina:"Governança de TI",banca:"FGV",ano:2025,enunciado:"No COBIT 2019, qual domínio concentra os processos voltados ao alinhamento estratégico, planejamento e organização da TI?",opcoes:["EDM (Avaliar, Dirigir e Monitorar)","APO (Alinhar, Planejar e Organizar)","BAI (Construir, Adquirir e Implementar)","DSS (Entregar, Servir e Suportar)"],correta:1,comentario:"O domínio APO trata de estratégia, organização, arquitetura, riscos e portfólio de TI."},
    {id:"q6",disciplina:"Banco de Dados & SQL",banca:"CEBRASPE",ano:2025,enunciado:"Em SQL, qual cláusula é utilizada para filtrar grupos retornados por uma operação GROUP BY?",opcoes:["WHERE","HAVING","ORDER BY","DISTINCT"],correta:1,comentario:"WHERE filtra linhas antes da agregação; HAVING filtra grupos após o GROUP BY."},
    {id:"q7",disciplina:"Engenharia de Software",banca:"FCC",ano:2025,enunciado:"No Scrum, qual evento inspeciona o incremento e permite adaptar o Product Backlog junto às partes interessadas?",opcoes:["Daily Scrum","Sprint Planning","Sprint Review","Sprint Retrospective"],correta:2,comentario:"A Sprint Review avalia o incremento e adapta o Product Backlog."},
    {id:"q8",disciplina:"Segurança da Informação",banca:"VUNESP",ano:2025,enunciado:"Qual princípio da segurança da informação garante que os dados não foram alterados de forma não autorizada?",opcoes:["Confidencialidade","Integridade","Disponibilidade","Não repúdio"],correta:1,comentario:"Integridade assegura que a informação permaneça exata e completa."},
    {id:"q9",disciplina:"Legislação (LGPD)",banca:"FGV",ano:2025,enunciado:"O tratamento de dados pessoais pelo Poder Público deve observar, entre outros, o princípio da:",opcoes:["Ocultação da base legal","Necessidade, limitando o tratamento ao mínimo necessário","Venda livre de bases cadastrais a terceiros","Dispensa automática de segurança técnica"],correta:1,comentario:"O art. 6º, III, da LGPD define o princípio da necessidade."},
    {id:"q10",disciplina:"Legislação (Licitações)",banca:"CEBRASPE",ano:2025,enunciado:"Segundo a Lei nº 14.133/2021, qual modalidade é obrigatória para aquisição de bens e serviços comuns?",opcoes:["Concorrência","Pregão","Diálogo competitivo","Leilão"],correta:1,comentario:"O pregão é a modalidade obrigatória para aquisição de bens e serviços comuns."},
    {id:"q11",disciplina:"Cloud & Arquitetura",banca:"FGV",ano:2025,enunciado:"Em arquiteturas de nuvem, qual modelo transfere ao provedor a gestão da infraestrutura, runtime e middleware?",opcoes:["IaaS","PaaS / Serverless","On-Premises","Colocation"],correta:1,comentario:"PaaS e serverless abstraem a gestão de servidores e componentes da plataforma."},
    {id:"q12",disciplina:"APIs & Integração",banca:"CEBRASPE",ano:2025,enunciado:"Em APIs RESTful, qual método HTTP é idempotente e normalmente utilizado para substituir integralmente um recurso?",opcoes:["POST","PUT","CONNECT","TRACE"],correta:1,comentario:"PUT é idempotente: repetir a mesma requisição produz o mesmo estado final."},
    {id:"q13",disciplina:"Banco de Dados & SQL",banca:"FCC",ano:2025,enunciado:"Na propriedade ACID, qual característica garante que transações concorrentes não interfiram indevidamente umas nas outras?",opcoes:["Atomicidade","Consistência","Isolamento","Durabilidade"],correta:2,comentario:"Isolamento controla a interação entre transações simultâneas."},
    {id:"q14",disciplina:"Governança de TI",banca:"FGV",ano:2025,enunciado:"No ITIL 4, qual diferença básica existe entre Incidente e Problema?",opcoes:["Incidente é a causa raiz; Problema é a interrupção temporária","Incidente é uma interrupção não planejada; Problema é a causa de um ou mais incidentes","Não há diferença prática entre ambos","Problema ocorre apenas em ambientes de teste"],correta:1,comentario:"Incidente busca restaurar o serviço; Problema investiga causas de incidentes."},
    {id:"q15",disciplina:"Gestão de Projetos",banca:"CEBRASPE",ano:2025,enunciado:"A decomposição hierárquica do escopo do trabalho de um projeto é representada por:",opcoes:["Matriz RACI","Estrutura Analítica do Projeto (EAP / WBS)","Burndown Chart","Diagrama de Ishikawa"],correta:1,comentario:"A EAP organiza o escopo em entregas e pacotes de trabalho."},
    {id:"q16",disciplina:"Direito Administrativo",banca:"FGV",ano:2025,enunciado:"Sobre a Lei de Acesso à Informação, a regra geral na Administração Pública é:",opcoes:["O sigilo prévio, salvo requerimento judicial","A publicidade e a transparência, sendo o sigilo exceção","A restrição a servidores estatutários","A cobrança obrigatória por consulta digital"],correta:1,comentario:"A LAI consagra a publicidade como regra e o sigilo como exceção."},
    {id:"q17",disciplina:"Legislação (LGPD)",banca:"VUNESP",ano:2025,enunciado:"Qual figura na LGPD atua como canal de comunicação entre controlador, titulares e ANPD?",opcoes:["Operador","Encarregado (DPO)","Controlador Adjunto","Auditor Externo"],correta:1,comentario:"O encarregado atua como canal de comunicação e recebe solicitações dos titulares."},
    {id:"q18",disciplina:"Segurança da Informação",banca:"CEBRASPE",ano:2025,enunciado:"A autenticação multifator reduz o risco de comprometimento de conta ao combinar fatores de categorias distintas, como:",opcoes:["Duas senhas diferentes","Algo que o usuário sabe e algo que possui ou é","Dois logins consecutivos","Apenas bloqueio por IP"],correta:1,comentario:"MFA combina fatores de conhecimento, posse e/ou inerência."},
    {id:"q19",disciplina:"Direito Constitucional",banca:"FCC",ano:2025,enunciado:"São princípios expressos da Administração Pública no caput do art. 37 da Constituição Federal:",opcoes:["Legalidade, impessoalidade, moralidade, publicidade e eficiência","Soberania, cidadania, pluralismo, dignidade e livre iniciativa","Razoabilidade, proporcionalidade, autotutela, finalidade e continuidade","Economicidade, celeridade, isonomia, sigilo e supremacia"],correta:0,comentario:"O mnemônico LIMPE corresponde aos princípios expressos do art. 37."},
    {id:"q20",disciplina:"Raciocínio Lógico",banca:"FGV",ano:2025,enunciado:"A proposição composta p → q é logicamente equivalente à sua contrapositiva, que é:",opcoes:["q → p","¬p → ¬q","¬q → ¬p","p ∧ ¬q"],correta:2,comentario:"A contrapositiva inverte a ordem e nega ambos os termos."},
    {id:"q21",disciplina:"Legislação (LGPD)",banca:"FGV",ano:2026,enunciado:"Com base na LGPD, no que diz respeito à segurança e às boas práticas, à fiscalização e à ANPD, analise: I. Controladores e operadores podem formular regras de boas práticas e governança. II. Compete à ANPD zelar pela proteção dos dados, fiscalizar e aplicar sanções. III. Na aplicação das sanções, a ANPD desconsidera mecanismos internos de prevenção e medidas corretivas. Está correto o que se afirma em:",opcoes:["I, apenas.","I e II, apenas.","I e III, apenas.","II e III, apenas.","I, II e III."],correta:1,comentario:"As afirmativas I e II estão corretas. A afirmativa III está incorreta: mecanismos internos de prevenção e medidas corretivas podem ser considerados na aplicação das sanções."},
    {id:"q22",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Uma VPN deve garantir confidencialidade, integridade, autenticidade, proteção contra replay e ocultação dos endereços IP internos. Qual protocolo e modo IPSec atendem aos requisitos?",opcoes:["AH, modo túnel","AH, modo transporte","ESP, modo túnel","ESP, modo transporte","IKEv2 isoladamente, sem AH ou ESP"],correta:2,comentario:"ESP em modo túnel oferece confidencialidade e proteção dos pacotes encapsulados, ocultando os endereços internos."},
    {id:"q23",disciplina:"Cloud & Arquitetura",banca:"FGV",ano:2026,enunciado:"Três sistemas serão migrados para nuvem: A utiliza aplicação fornecida pelo provedor; B administra sistema operacional, armazenamento e aplicações; C implanta aplicações próprias em plataforma gerenciada. Os modelos A, B e C são, respectivamente:",opcoes:["SaaS, PaaS e IaaS","PaaS, IaaS e SaaS","IaaS, SaaS e PaaS","PaaS, SaaS e IaaS","SaaS, IaaS e PaaS"],correta:4,comentario:"A corresponde a SaaS, B a IaaS e C a PaaS."},
    {id:"q24",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Um sistema ficou inacessível após volume anormal de requisições, sem alteração dos dados. Um relatório confidencial foi acessado por destinatários sem permissão, sem modificação do conteúdo. Quais princípios foram violados, respectivamente?",opcoes:["Integridade e autenticidade","Confidencialidade e disponibilidade","Disponibilidade e confidencialidade","Confidencialidade e integridade","Disponibilidade e autenticidade"],correta:2,comentario:"A indisponibilidade do sistema viola disponibilidade; o acesso não autorizado ao relatório viola confidencialidade."},
    {id:"q25",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Sobre DES, RSA, MD5 e SHA-1, analise: I. O DES apresenta vulnerabilidade a força bruta em comparação ao AES-128. II. Gerar novo par de chaves RSA elimina riscos de colisão de hash. III. MD5 e SHA-1 apresentam risco de colisões. Está correto o que se afirma em:",opcoes:["I, apenas.","I e II, apenas.","I e III, apenas.","II e III, apenas.","I, II e III."],correta:2,comentario:"I e III estão corretas. A troca das chaves RSA não elimina colisões da função hash."},
    {id:"q26",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Em auditoria de dispositivos IoT, foi identificado que o dispositivo instala atualizações de firmware sem verificar assinatura digital ou integridade do pacote. Segundo o OWASP IoT Top 10 (2018), essa falha é classificada como:",opcoes:["Insecure Network Services (I2)","Lack of Secure Update Mechanism (I4)","Insecure Data Transfer and Storage (I7)","Lack of Device Management (I8)","Weak, Guessable, or Hardcoded Passwords (I1)"],correta:1,comentario:"A categoria I4 trata da ausência de mecanismo seguro de atualização, incluindo validação criptográfica do firmware."},
    {id:"q27",disciplina:"Raciocínio Lógico",banca:"FGV",ano:2026,enunciado:"Considere o conjunto não vazio de equipamentos examinados. Todos receberam etiqueta patrimonial e tiveram sua localização registrada no inventário. Qual é a negação lógica dessa afirmação?",opcoes:["Pelo menos um equipamento recebeu etiqueta e teve sua localização registrada.","Nenhum equipamento recebeu etiqueta nem teve sua localização registrada.","Nenhum equipamento recebeu simultaneamente etiqueta e teve sua localização registrada.","Pelo menos um equipamento não recebeu etiqueta e não teve sua localização registrada.","Pelo menos um equipamento não recebeu etiqueta ou não teve sua localização registrada."],correta:4,comentario:"A negação de 'todos P e Q' é 'existe pelo menos um que não P ou não Q'."},
    {id:"q28",disciplina:"Raciocínio Lógico",banca:"FGV",ano:2026,enunciado:"Se a taxa de ocupação dos servidores for superior a 80%, então as rotinas não prioritárias serão transferidas para o período noturno. Essa regra é logicamente equivalente a:",opcoes:["A taxa é menor ou igual a 80% ou as rotinas serão transferidas para o período noturno.","A taxa é menor ou igual a 80% e as rotinas serão transferidas para o período noturno.","A taxa é superior a 80% ou as rotinas não serão transferidas.","Se as rotinas forem transferidas, então a taxa será superior a 80%.","A taxa é inferior a 80% ou as rotinas não serão transferidas."],correta:0,comentario:"A implicação p → q equivale a ¬p ∨ q. A negação de taxa superior a 80% é taxa menor ou igual a 80%."},
    {id:"q29",disciplina:"Raciocínio Lógico",banca:"FGV",ano:2026,enunciado:"Toda alteração emergencial foi implantada no mesmo dia em que foi autorizada. Toda alteração implantada no mesmo dia da autorização foi submetida a revisão posterior. A alteração Alfa não foi submetida a revisão posterior. Conclui-se necessariamente que Alfa:",opcoes:["Não foi autorizada.","Foi autorizada, mas não foi implantada.","Não foi classificada como emergencial.","Foi implantada em dia posterior ao da autorização.","Foi emergencial, mas não foi implantada no mesmo dia."],correta:2,comentario:"Se fosse emergencial, teria sido implantada no mesmo dia e, consequentemente, revisada. Como não houve revisão, não pode ser classificada como emergencial."},
    {id:"q30",disciplina:"Inteligência Artificial",banca:"FGV",ano:2026,enunciado:"A expansão dos modelos de inteligência artificial impulsiona a construção de data centers. Qual impacto ambiental está mais diretamente relacionado a esses empreendimentos?",opcoes:["Redução da cobertura vegetal pela instalação de cabos.","Descarte frequente de eletrônicos junto aos resíduos domiciliares.","Contaminação do solo por fluidos liberados durante a transferência de dados.","Aumento de emissões pela combustão realizada no interior dos servidores.","Pressão sobre a disponibilidade de água e energia, demandadas pelo processamento e refrigeração."],correta:4,comentario:"Data centers demandam grande quantidade de energia e, em determinados sistemas, água para refrigeração."},
    {id:"q31",disciplina:"Atualidades",banca:"FGV",ano:2026,enunciado:"O Brasil acionou a Organização Mundial do Comércio para contestar tarifas impostas pelos Estados Unidos. Nesse caso, a atuação da OMC pode:",opcoes:["Suspender os Estados Unidos da organização.","Determinar indenizações às empresas brasileiras.","Instaurar painel para avaliar a compatibilidade das tarifas com os acordos em vigor.","Impor tarifas equivalentes aos produtos norte-americanos.","Cancelar diretamente as tarifas questionadas."],correta:2,comentario:"O mecanismo de solução de controvérsias da OMC pode instaurar painel para examinar a compatibilidade das medidas com os acordos."},
    {id:"q32",disciplina:"Atualidades",banca:"FGV",ano:2026,enunciado:"Uma situação de conflito no Estreito de Ormuz afeta uma passagem marítima utilizada por exportadores de petróleo e gás. Qual impacto imediato pode ocorrer sobre o comércio internacional de energia?",opcoes:["Redirecionamento dos navios pelo Canal de Suez, que substitui Ormuz.","Deslocamento dos embarques para oleodutos terrestres, preservando o volume.","Retração do tráfego de petroleiros, com elevação dos custos de transporte e das cotações internacionais.","Efeitos limitados às exportações iranianas.","Compensação imediata da oferta pelos demais membros da OPEP."],correta:2,comentario:"A restrição ao tráfego em uma rota estratégica pode reduzir embarques e elevar custos logísticos e preços."},
    {id:"q33",disciplina:"Inteligência Artificial",banca:"FGV",ano:2026,enunciado:"Os modelos de linguagem de grande porte pertencem à categoria dos modelos generativos. Seu funcionamento básico para geração de textos fundamenta-se em:",opcoes:["Consultar banco fixo de respostas pré-programadas.","Limitar-se à correção ortográfica e gramatical.","Realizar buscas em tempo real em enciclopédias virtuais.","Calcular estatisticamente a probabilidade de ocorrência dos próximos termos, com base nos padrões identificados no treinamento.","Escanear o disco rígido do usuário para replicar seu estilo."],correta:3,comentario:"Modelos de linguagem aprendem padrões estatísticos e estimam a probabilidade de sequências de tokens."},
    {id:"q34",disciplina:"Inteligência Artificial",banca:"FGV",ano:2026,enunciado:"Sobre métodos de Aprendizado de Máquina, analise: I. Na aprendizagem bayesiana, previsões consideram o espaço de hipóteses ponderado por probabilidades. II. No aprendizado por reforço, o agente decide ações para maximizar sua utilidade a longo prazo. III. No aprendizado profundo, hipóteses são estruturadas como redes de funções interconectadas por pesos ajustáveis. As afirmativas são, respectivamente:",opcoes:["V – V – F.","F – V – V.","V – F – V.","V – V – V.","F – F – V."],correta:2,comentario:"A sequência indicada no gabarito da prova Tipo 2 é V – F – V."},
    {id:"q35",disciplina:"Inteligência Artificial",banca:"FGV",ano:2026,enunciado:"Acerca dos conceitos de Inteligência Artificial, analise: I. Redes neurais artificiais são sistemas com unidades de processamento interconectadas que computam funções matemáticas. II. Processamento de linguagem natural envolve métodos para permitir que sistemas compreendam linguagem falada ou escrita. III. O teste de Turing mede a capacidade de processamento numérico e velocidade de cálculo. Está correto o que se afirma em:",opcoes:["I, apenas.","I e II, apenas.","I e III, apenas.","II e III, apenas.","I, II e III."],correta:1,comentario:"I e II estão corretas. O teste de Turing avalia a capacidade de uma máquina apresentar comportamento inteligente indistinguível do humano em uma interação."},
    {id:"q36",disciplina:"Legislação (LGPD)",banca:"FGV",ano:2026,enunciado:"Um órgão federal pretende publicar nome completo, CPF integral, relatório médico e diagnóstico CID de candidatos PcD. Considerando a LGPD, qual solução concilia transparência e proteção de dados?",opcoes:["Publicar integralmente os dados, pois a LGPD não se aplica a concursos públicos.","Decretar sigilo absoluto de todo o resultado da cota.","Aplicar necessidade e minimização, publicando apenas informações indispensáveis e restringindo o acesso ao laudo detalhado.","Exigir consentimento para publicar laudos completos, sob pena de eliminação.","Anonimizar irreversivelmente todos os dados, inclusive no sistema interno."],correta:2,comentario:"A divulgação deve respeitar os princípios da necessidade e minimização, evitando exposição excessiva de dados pessoais sensíveis."},
    {id:"q37",disciplina:"Legislação (Direito Digital)",banca:"FGV",ano:2026,enunciado:"Nos termos do Marco Civil da Internet, sobre os deveres de retenção de dados aplicáveis aos provedores de conexão e de aplicações, assinale a afirmativa correta.",opcoes:["O provedor de conexão deve manter registros de conexão por seis meses.","O provedor de conexão deve guardar também todo o histórico de navegação por um ano.","O provedor de aplicações só pode guardar registros após ordem judicial.","O provedor de aplicações constituído como pessoa jurídica e que exerça atividade de forma organizada e com fins econômicos deve manter registros de acesso a aplicações por seis meses.","Ambos devem guardar todos os registros por cinco anos."],correta:3,comentario:"O Marco Civil prevê, para provedores de aplicações constituídos como pessoa jurídica e que exerçam atividade organizada com fins econômicos, guarda dos registros de acesso a aplicações pelo prazo legal de seis meses."},
    {id:"q38",disciplina:"Legislação (LGPD)",banca:"FGV",ano:2026,enunciado:"Com base na Lei Geral de Proteção de Dados Pessoais – LGPD (Lei nº 13.709/2018), no que diz respeito à segurança e às boas práticas, à fiscalização e à Autoridade Nacional de Proteção de Dados (ANPD), analise: I. Controladores e operadores podem formular regras de boas práticas e governança. II. Compete à ANPD zelar pela proteção dos dados, fiscalizar e aplicar sanções e promover o conhecimento. III. Na aplicação das sanções, a ANPD desconsidera mecanismos internos de prevenção e medidas corretivas. Está correto o que se afirma em:",opcoes:["I, apenas.","I e II, apenas.","I e III, apenas.","II e III, apenas.","I, II e III."],correta:1,comentario:"Gabarito oficial DATAPREV 2026 (Tipo 2, Q38): B (I e II, apenas). A LGPD considera mecanismos internos de prevenção e medidas corretivas na dosimetria."},
    {id:"q39",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Um analista possui credenciais legítimas e autorização para acessar um banco de dados sigiloso. Ele extrai informações e as vende a terceiros. Considerando estritamente o crime de invasão de dispositivo informático do art. 154-A do Código Penal, assinale a afirmativa correta.",opcoes:["Responde por invasão qualificada mesmo possuindo autorização de acesso.","O crime exige instalação de vírus ou malware.","Praticou invasão com aumento de pena e ação pública condicionada à representação.","O crime se consumou ao conectar o banco à internet.","A conduta não configura o crime de invasão do art. 154-A, pois o tipo exige acesso sem autorização, embora possa configurar outros crimes."],correta:4,comentario:"O enunciado destaca que o agente possuía autorização legítima de acesso. A conduta descrita não preenche, por si só, a elementar de invasão sem autorização."},
    {id:"q40",disciplina:"Legislação (LGPD)",banca:"FGV",ano:2026,enunciado:"Uma universidade federal deseja integrar seu sistema de inscrições a bases cadastrais públicas para preencher nome e data de nascimento a partir do CPF. Considerando LAI e LGPD, como deve proceder?",opcoes:["Solicitar a base completa via SIC com fundamento na transparência passiva.","Exigir consentimento prévio expresso em todos os casos, sem exceção.","Solicitar publicação dos dados no Portal da Transparência para extração livre.","Utilizar mecanismos oficiais de interoperabilidade ou acordo de compartilhamento, justificando a necessidade para finalidade pública e competências legais.","Conceder acesso amplo e irrestrito a todos os servidores."],correta:3,comentario:"O compartilhamento deve ocorrer por mecanismos oficiais, com finalidade pública, necessidade e observância das regras de proteção de dados."},
    {id:"q41",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Um técnico de segurança da informação foi encarregado de projetar uma VPN entre filial e matriz com garantia de confidencialidade ponta a ponta, proteção anti-replay, integridade, autenticidade e ocultação dos endereços IP internos. Qual protocolo e modo da suíte IPSec atendem aos requisitos?",opcoes:["Authentication Header (AH), em modo Túnel.","Authentication Header (AH), em modo Transporte.","Encapsulating Security Payload (ESP), em modo Túnel.","Encapsulating Security Payload (ESP), em modo Transporte.","Internet Key Exchange (IKEv2), operando isoladamente sem uso de AH ou ESP."],correta:2,comentario:"Gabarito oficial DATAPREV 2026 (Tipo 2, Q41): C. ESP em modo Túnel combina cifragem, autenticação/integridade e encapsulamento do pacote IP original."},
    {id:"q42",disciplina:"Cloud & Arquitetura",banca:"FGV",ano:2026,enunciado:"Na migração para nuvem da DATAPREV: Sistema A usa aplicação gerenciada pelo provedor; Sistema B tem SO, armazenamento e aplicações administrados pela equipe; Sistema C implanta aplicações em plataforma gerenciada sem administrar SO/servidores. A, B e C correspondem, respectivamente, a:",opcoes:["SaaS, PaaS e IaaS.","PaaS, IaaS e SaaS.","IaaS, SaaS e PaaS.","PaaS, SaaS e IaaS.","SaaS, IaaS e PaaS."],correta:4,comentario:"Gabarito oficial DATAPREV 2026 (Tipo 2, Q42): E (SaaS, IaaS e PaaS)."},
    {id:"q43",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"I. Sistema inacessível por horas após pico de requisições, sem alteração de dados. II. Relatório confidencial acessado por usuários sem permissão, sem modificação. Os incidentes I e II violaram, respectivamente:",opcoes:["Integridade e autenticidade.","Confidencialidade e disponibilidade.","Disponibilidade e confidencialidade.","Confidencialidade e integridade.","Disponibilidade e autenticidade."],correta:2,comentario:"Gabarito oficial DATAPREV 2026 (Tipo 2, Q43): C (Disponibilidade e confidencialidade)."},
    {id:"q44",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Em sistema legado com DES e assinatura RSA sobre MD5, analise: I. DES tem vulnerabilidade crítica a força bruta frente ao AES-128. II. Trocar periodicamente chaves RSA elimina colisões de hash. III. MD5 e SHA-1 mantêm risco de colisão. Está correto o que se afirma em:",opcoes:["I, apenas.","I e II, apenas.","I e III, apenas.","II e III, apenas.","I, II e III."],correta:2,comentario:"Gabarito oficial DATAPREV 2026 (Tipo 2, Q44): C (I e III, apenas)."},
    {id:"q45",disciplina:"Segurança da Informação",banca:"FGV",ano:2026,enunciado:"Em auditoria de sensores IoT da DATAPREV, o dispositivo instala pacote de atualização de firmware sem verificar assinatura digital nem integridade. Segundo o OWASP IoT Top 10 (2018), a falha é:",opcoes:["Insecure Network Services (I2).","Lack of Secure Update Mechanism (I4).","Insecure Data Transfer and Storage (I7).","Lack of Device Management (I8).","Weak, Guessable, or Hardcoded Passwords (I1)."],correta:1,comentario:"Gabarito oficial DATAPREV 2026 (Tipo 2, Q45): B (Lack of Secure Update Mechanism - I4)."},
    {id:"q46",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"Segundo o texto “A era da superinteligência”, de Rafael Nogueira, a expressão Inteligência Artificial é considerada inadequada porque:",opcoes:["A IA já possui consciência e compreensão genuinamente humanas.","A IA realiza tarefas que ultrapassam completamente a inteligência humana.","A IA é apenas uma ferramenta de armazenamento de informações.","A verdadeira inteligência envolve mais do que calcular e processar dados: envolve perceber e compreender a realidade.","Os algoritmos utilizados pela IA são impossíveis de serem estudados."],correta:3,comentario:"O autor diferencia o processamento computacional da inteligência humana, que envolve consciência, percepção e compreensão."},
    {id:"q47",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"Em relação ao mercado de trabalho diante da expansão da Inteligência Artificial, o autor defende que:",opcoes:["A IA pode provocar mudanças no mercado de trabalho, incluindo a oferta de novas oportunidades.","A IA não afetará o mercado de trabalho.","Não existe relação entre IA e mercado de trabalho.","Todas as profissões serão substituídas pela IA.","Somente profissionais que dominam algoritmos terão emprego."],correta:0,comentario:"O texto afirma que devemos nos adaptar e que a IA talvez possa criar novas oportunidades de trabalho."},
    {id:"q48",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"No trecho sobre a “caixa-preta” da Inteligência Artificial, o autor afirma que a opacidade dos algoritmos:",opcoes:["Permite identificar facilmente os responsáveis pelas decisões.","Garante transparência total aos processos automatizados.","Pode dificultar a responsabilização pelas decisões tomadas.","Impede qualquer utilização da IA em atividades profissionais.","Significa que os algoritmos não armazenam informações."],correta:2,comentario:"A falta de transparência sobre o funcionamento e as decisões dos algoritmos pode dificultar a identificação de responsabilidades."},
    {id:"q49",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"De acordo com o terceiro parágrafo do texto, a vigilância excessiva e a ameaça à liberdade individual podem ocorrer:",opcoes:["Assim que os problemas de privacidade forem solucionados.","Independentemente das questões relacionadas à segurança de dados.","Sem qualquer relação com o avanço tecnológico.","De forma inversamente proporcional ao avanço da IA.","De forma diretamente proporcional ao avanço tecnológico da Inteligência Artificial."],correta:4,comentario:"O texto relaciona o avanço dessas tecnologias ao surgimento de preocupações com privacidade, segurança e manipulação do comportamento."},
    {id:"q50",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"No texto, a Era da Superinteligência é apresentada como algo:",opcoes:["Positivo, com possíveis benefícios, mas que exige cautela diante dos riscos.","Negativo e necessariamente nocivo à humanidade.","Positivo, sem qualquer possibilidade de consequências prejudiciais.","Impossível de avaliar sob qualquer perspectiva.","Que nunca poderá acontecer."],correta:0,comentario:"O autor reconhece os benefícios da tecnologia, mas alerta para os riscos do uso indiscriminado e defende que ela preserve a essência humana."},
    {id:"q51",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"O conteúdo apresentado pelo autor no último parágrafo do texto constitui um argumento:",opcoes:["Contrário à inteligência humana.","Irônico, pois afirma o contrário do que pretende dizer.","Contraditório em relação ao restante do texto.","Desfavorável a qualquer avanço tecnológico.","Favorável à Inteligência Artificial, apesar dos riscos anteriormente apresentados."],correta:4,comentario:"O último parágrafo apresenta aplicações positivas da IA na medicina, nas finanças, na educação e na cultura."},
    {id:"q52",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"Assinale a alternativa em que a palavra entre parênteses é sinônima da palavra destacada no trecho correspondente.",opcoes:["“Essa distinção é crucial” (evitável).","“Usada sem discernimento” (critério).","“Uso indiscriminado” (ordenado).","“Ter cautela” (imprudência).","“Vigilância excessiva” (insuficiente)."],correta:1,comentario:"Discernimento pode ser entendido como capacidade de julgamento ou critério. As demais substituições não preservam o sentido."},
    {id:"q53",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"A reescrita correta do trecho “há sérios riscos associados ao seu uso indiscriminado” é:",opcoes:["Haviam sérios riscos associados ao seu uso indiscriminado.","Teem sérios riscos associados ao seu uso indiscriminado.","Houveram sérios riscos associados ao seu uso indiscriminado.","Existem sérios riscos associados ao seu uso indiscriminado.","Existe sérios riscos associados ao seu uso indiscriminado."],correta:3,comentario:"O verbo existir concorda com o sujeito plural “sérios riscos”. A forma correta é “existem sérios riscos”."},
    {id:"q54",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"Assinale a alternativa em que a substituição da forma verbal mantém o enunciado de acordo com a norma-padrão.",opcoes:["“Temos o dever de nos adaptar” — adaptarmos.","“Essa espécie de calculadora ... carece” — carecem.","“A IA ... ainda está no início” — estão.","“A dependência ... pode levar” — podem.","“Surgem preocupações” — surge."],correta:0,comentario:"A substituição por “adaptarmos” preserva a construção com o infinitivo flexionado: temos o dever de nos adaptarmos."},
    {id:"q55",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"No trecho “É fundamental ter cautela para evitar consequências negativas”, a expressão “para evitar” pode ser substituída, mantendo o sentido básico, por:",opcoes:["Sem.","Pára.","A fim de.","À fim de.","Afim de."],correta:2,comentario:"“Para” e “a fim de” podem expressar finalidade. A grafia correta é “a fim de”, separada e sem crase."},
    {id:"q56",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"No trecho “Inteligir (...) é saber(1) e saber(2) que sabe(3)”, a relação sintática correta é:",opcoes:["As três formas verbais são coordenadas, sem subordinação.","A forma (2) completa a forma (1), com função predicativa.","A forma (1) completa o sentido de “Inteligir”, com função de objeto direto.","A forma (3) completa a forma (2), com função de objeto indireto.","A forma (3) completa a forma (2), com função de objeto direto."],correta:4,comentario:"Na construção “saber que sabe”, a oração introduzida por “que” completa o sentido do verbo saber e exerce função de objeto direto."},
    {id:"q57",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"No trecho “acredito que temos o dever de nos adaptar, e talvez a IA possa criar novas oportunidades”, em relação às formas verbais destacadas, é correto afirmar que:",opcoes:["Duas formas verbais exprimem ação incerta no presente do subjuntivo.","Apenas uma forma verbal exprime ação incerta no presente do subjuntivo.","Três formas verbais exprimem ação real no presente do indicativo.","Apenas uma forma verbal está no infinitivo.","Uma forma verbal exprime ordem no imperativo."],correta:1,comentario:"A forma “possa” está no presente do subjuntivo e expressa possibilidade. “Acredit(o)” e “temos” estão no indicativo."},
    {id:"q58",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"No trecho “A compreensão dos algoritmos de IA e sua tomada de decisão, conhecida como ‘caixa-preta’, também é uma preocupação, já que a opacidade pode dificultar a responsabilização”, os conectivos destacados expressam, respectivamente:",opcoes:["Adição, causa e permissão.","Repetição, explicação e permissão.","Adversidade, dúvida e possibilidade.","Adição, explicação e capacidade.","Repetição, causa e capacidade."],correta:3,comentario:"“E” expressa adição; “já que” introduz explicação ou causa; “pode” expressa possibilidade/capacidade no contexto."},
    {id:"q59",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"Na tirinha utilizada na prova, a expressão “É que”, presente na fala do segundo quadrinho, tem a função de:",opcoes:["Introduzir um termo com função de sujeito.","Realçar o sentido da oração que introduz.","Introduzir um termo com função de objeto direto.","Fazer com que o verbo “É” concorde com o sujeito “o chefe”.","Ter como complemento o objeto indireto “de um braço direito”."],correta:1,comentario:"A expressão “é que” pode funcionar como expressão expletiva ou de realce, enfatizando o segmento que introduz."},
    {id:"q60",disciplina:"Língua Portuguesa",banca:"Instituto Avalia",ano:2025,enunciado:"O humor da tirinha decorre especialmente do uso de:",opcoes:["Uma expressão figurada no segundo quadrinho: “um braço direito”, que significa alguém que auxilia outra pessoa.","Uma expressão em sentido próprio no último quadrinho, contrastando com “um braço direito”.","Duas expressões figuradas que se completam: “um braço direito” e “um pé no chão”.","Uso exagerado de expressões figuradas como “roubou”, “chefe”, “insubstituível” e “pé no chão”.","Uso exagerado de expressões em sentido próprio."],correta:2,comentario:"O humor é construído pela associação de duas expressões figuradas: “braço direito” e “pé no chão”."},
    {id:"q61",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Seja y um número inteiro tal que, quando somado a 18, o resultado é 65. O valor de y é:",opcoes:["41","43","45","47","49"],correta:3,comentario:"Temos y + 18 = 65. Logo, y = 65 − 18 = 47."},
    {id:"q62",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Se 6 assistentes administrativos precisam de 16 dias para concluir uma atividade, quantos assistentes, com a mesma eficiência, serão necessários para concluir a mesma atividade em 12 dias?",opcoes:["6","8","10","12","16"],correta:1,comentario:"Grandezas inversamente proporcionais: 6 × 16 = x × 12. Portanto, x = 96 ÷ 12 = 8 assistentes."},
    {id:"q63",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"A soma das idades de Carlos e Milton é 40 anos. Milton tem 4 anos a menos que Carlos. Qual é a idade de Milton?",opcoes:["18 anos","20 anos","23 anos","25 anos","28 anos"],correta:0,comentario:"Se Carlos tem x anos, Milton tem x − 4. Então x + x − 4 = 40; x = 22 e Milton tem 18 anos."},
    {id:"q64",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Uma empresa recebeu R$ 5.000 por 20 dias de prestação de um serviço de limpeza. Mantido o mesmo valor diário, quantos dias são necessários para receber R$ 7.500?",opcoes:["23 dias","25 dias","28 dias","30 dias","33 dias"],correta:3,comentario:"O valor diário é R$ 5.000 ÷ 20 = R$ 250. Para receber R$ 7.500: 7.500 ÷ 250 = 30 dias."},
    {id:"q65",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Em um grupo de 30 pessoas, 7 trabalham no período matutino, 3/5 trabalham no período vespertino e as demais trabalham no período noturno. Quantas pessoas trabalham à noite?",opcoes:["1 pessoa","3 pessoas","5 pessoas","7 pessoas","9 pessoas"],correta:2,comentario:"3/5 de 30 = 18 pessoas à tarde. Somando 7 + 18 = 25; restam 5 pessoas no período noturno."},
    {id:"q66",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Doze assistentes administrativos atendem 16 segurados em 4 horas. Mantida a mesma eficiência, quantos segurados serão atendidos por 15 assistentes em 8 horas?",opcoes:["90","40","80","60","50"],correta:1,comentario:"Regra de três composta: 16 × (15/12) × (8/4) = 40 segurados (gabarito oficial: B)."},
    {id:"q67",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Uma folha de pagamento totaliza R$ 56.000. Se 1/8 desse valor corresponde ao pagamento de horas extras, qual é o valor das horas extras?",opcoes:["R$ 13.000","R$ 11.500","R$ 10.000","R$ 8.500","R$ 7.000"],correta:4,comentario:"R$ 56.000 ÷ 8 = R$ 7.000."},
    {id:"q68",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"A probabilidade de um assistente administrativo ser convocado é 3/5 e a de um analista previdenciário ser convocado é 2/9. Considerando eventos independentes, qual é a probabilidade de o assistente ser convocado e o analista não ser convocado?",opcoes:["7/9","2/15","7/15","1/2","9/15"],correta:2,comentario:"P = 3/5 × (1 − 2/9) = 3/5 × 7/9 = 21/45 = 7/15."},
    {id:"q69",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Ao resolver a expressão numérica (√4 × √9)² + (√100 ÷ 2), o resultado é:",opcoes:["63","41","43","51","33"],correta:1,comentario:"(2 × 3)² + (10 ÷ 2) = 36 + 5 = 41 (gabarito oficial: B)."},
    {id:"q70",disciplina:"Raciocínio Lógico",banca:"Instituto Avalia",ano:2025,enunciado:"Com base na tabela de balança comercial de 2015 a 2024 apresentada na prova, assinale a afirmação correta.",opcoes:["As importações diminuíram de 2015 para 2016, de 2019 para 2020 e de 2023 para 2024.","As exportações diminuíram de 2015 para 2016 e de 2022 para 2023.","As importações aumentaram ano após ano de 2018 a 2020.","Saldo positivo significa que as importações são maiores que as exportações.","As exportações aumentaram ano após ano de 2020 a 2023."],correta:4,comentario:"Pelos valores da tabela, as exportações cresceram de 2020 para 2021, 2022 e 2023."},
    {id:"q71",disciplina:"Informática",banca:"Instituto Avalia",ano:2025,enunciado:"Um usuário do OneDrive armazena documentos importantes na nuvem e deseja protegê-los contra acessos não autorizados. Qual é a melhor prática de segurança?",opcoes:["Ativar a Pasta Cofre Pessoal no OneDrive, garantindo uma camada extra de segurança para arquivos sensíveis.","Usar apenas uma senha forte na conta Microsoft.","Desativar a sincronização automática.","Criar múltiplas contas do OneDrive e distribuir os arquivos entre elas.","Usar o OneDrive apenas para arquivos públicos."],correta:0,comentario:"A Pasta Cofre Pessoal oferece uma camada adicional de proteção, com verificação de identidade para acessar arquivos sensíveis."},
    {id:"q72",disciplina:"Informática",banca:"Instituto Avalia",ano:2025,enunciado:"Uma organização deseja proteger informações no Microsoft Teams, permitindo acesso apenas a usuários autorizados e controlando permissões de edição e visualização. Qual prática é mais adequada?",opcoes:["Criar canais públicos em todas as equipes.","Utilizar canais privados para grupos específicos, restringindo o acesso a usuários selecionados.","Permitir que qualquer usuário externo entre nos canais sem autorização.","Desativar a criptografia para melhorar o desempenho.","Compartilhar arquivos apenas por e-mail."],correta:1,comentario:"Canais privados permitem restringir a participação a membros selecionados, ajudando a controlar o acesso às informações."},
    {id:"q73",disciplina:"Informática",banca:"Instituto Avalia",ano:2025,enunciado:"No contexto da navegação na internet, qual alternativa descreve corretamente um link absoluto?",opcoes:["Um link que leva para um local dentro da mesma página.","Um link que utiliza uma URL completa, incluindo protocolo, domínio e caminho do recurso.","Um link para outra página do mesmo site, sem especificar o domínio.","Um link temporário que expira após determinado período.","Um link acessível somente por usuários autenticados."],correta:1,comentario:"Um endereço absoluto contém a URL completa, normalmente incluindo protocolo, domínio e caminho do recurso."},
    {id:"q74",disciplina:"Informática",banca:"Instituto Avalia",ano:2025,enunciado:"Qual é a função principal da fonte de alimentação de um computador?",opcoes:["Converter a corrente alternada da rede elétrica em corrente contínua utilizada pelos componentes internos.","Regular a temperatura interna do gabinete.","Armazenar dados temporariamente para acesso rápido pela CPU.","Gerenciar as conexões de rede.","Controlar operações de leitura e escrita em discos rígidos e SSDs."],correta:0,comentario:"A fonte converte a energia elétrica da rede em tensões contínuas adequadas ao funcionamento dos componentes do computador."},
    {id:"q75",disciplina:"Informática",banca:"Instituto Avalia",ano:2025,enunciado:"No Microsoft Word, as quebras são utilizadas para estruturar documentos. Assinale a alternativa que NÃO corresponde a um tipo de quebra existente no Word.",opcoes:["Quebra de página.","Quebra de seção.","Quebra de linha.","Quebra de parágrafo.","Quebra de planilha."],correta:4,comentario:"O Word possui recursos como quebra de página, quebra de seção e quebra de linha. Quebra de planilha não é um tipo de quebra de documento do Word."},
    {id:"q76",disciplina:"Legislação (Direito Administrativo)",banca:"Instituto Avalia",ano:2025,enunciado:"De acordo com a Lei Complementar nº 387/2015 do Município de Itupeva/SP, sobre os tipos de nomeação para cargos públicos, assinale a alternativa correta.",opcoes:["A nomeação em caráter efetivo pode ser realizada para cargos de livre provimento, sem concurso público.","A nomeação em comissão exige concurso público, independentemente da natureza do cargo.","Na substituição por período igual ou superior a 15 dias consecutivos, o substituto perceberá a diferença de vencimentos entre as duas situações.","A nomeação em comissão aplica-se a cargos identificados em lei como de livre provimento; a nomeação efetiva exige aprovação prévia em concurso público.","A nomeação em substituição refere-se exclusivamente ao impedimento temporário de servidor efetivo."],correta:3,comentario:"A nomeação em comissão é destinada aos cargos definidos em lei como de livre provimento. A investidura em cargo efetivo depende de aprovação prévia em concurso público."},
    {id:"q77",disciplina:"Legislação (Previdenciária)",banca:"Instituto Avalia",ano:2025,enunciado:"Com base na Lei Complementar nº 388/2015, que trata dos segurados obrigatórios do Itupeva Previdência, assinale a alternativa correta.",opcoes:["São segurados os servidores efetivos após o estágio probatório e os inativos e pensionistas da Administração Pública direta, autárquica e fundacional dos Poderes Executivo e Legislativo municipais.","São segurados os servidores efetivos após o estágio probatório, inativos, pensionistas, prefeito, vice-prefeito e vereadores, mesmo sem vínculo efetivo.","Todos os servidores municipais, inclusive comissionados, são segurados obrigatórios.","São segurados os servidores que migrarem para o regime por opção formal, os nomeados para cargo efetivo e os inativos e pensionistas da Administração municipal.","São segurados os comissionados e todos os que reingressarem no serviço público após 1999."],correta:3,comentario:"A alternativa D corresponde ao enquadramento indicado no gabarito oficial da prova."},
    {id:"q78",disciplina:"Legislação (Previdenciária)",banca:"Instituto Avalia",ano:2025,enunciado:"Maria, servidora pública do Município de Itupeva/SP, solicitou seu desligamento do serviço público por motivos particulares. Conforme a Lei Complementar nº 388/2015, ela poderá continuar como segurada do RPPS municipal?",opcoes:["Não. Maria perderá a qualidade de segurada ao se desligar do serviço público municipal.","Não. Perderá a qualidade de segurada, mas terá direito à devolução de todas as contribuições recolhidas.","Sim. Uma vez segurada, sua vinculação ao regime será vitalícia.","Não perderá a qualidade de segurada, mas a perda será aplicada exclusivamente aos dependentes.","Maria poderá decidir livremente se deseja continuar segurada no regime."],correta:0,comentario:"Gabarito oficial: A. Ao desligar-se do cargo efetivo municipal, cessa a condição de segurada ativa do RPPS."},
    {id:"q79",disciplina:"Legislação (LGPD)",banca:"Instituto Avalia",ano:2025,enunciado:"A Lei Geral de Proteção de Dados Pessoais (LGPD) dispõe sobre o tratamento de dados pessoais por pessoas naturais ou jurídicas, de direito público ou privado, com o objetivo principal de:",opcoes:["Promover o livre comércio de dados pessoais para fins publicitários.","Regular dados biométricos exclusivamente para órgãos de segurança pública.","Garantir a livre circulação de dados pessoais entre empresas, sem restrições.","Proteger os direitos fundamentais de liberdade e privacidade e o livre desenvolvimento da personalidade da pessoa natural.","Incentivar a criação de bancos de dados públicos detalhados sobre todos os cidadãos."],correta:3,comentario:"O art. 1º da LGPD estabelece como objetivo proteger os direitos fundamentais de liberdade e privacidade e o livre desenvolvimento da personalidade da pessoa natural."},
    {id:"q80",disciplina:"Legislação (Previdenciária)",banca:"Instituto Avalia",ano:2025,enunciado:"De acordo com a Lei Complementar nº 388/2015, quem são os beneficiários considerados dependentes de segundo grau do segurado?",opcoes:["Apenas cônjuges e filhos até 16 anos.","Pais e irmãos inválidos, desde que comprovada a dependência econômica.","Filhos maiores de idade e cônjuges.","Irmãos menores de 21 anos e pais de segurados aposentados.","Somente os pais, independentemente de comprovação de dependência econômica."],correta:1,comentario:"A alternativa B é a indicada no gabarito oficial."},
    {id:"q81",disciplina:"Direito Administrativo",banca:"Instituto Avalia",ano:2025,enunciado:"O princípio administrativo que determina que a Administração Pública deve adequar os meios aos fins, buscando a melhor relação entre a eficácia da medida e o ônus imposto aos administrados, é denominado:",opcoes:["Razoabilidade.","Segurança jurídica.","Especialidade.","Continuidade do serviço público.","Proporcionalidade."],correta:4,comentario:"O princípio da proporcionalidade exige adequação entre meios e fins, necessidade da medida e equilíbrio entre benefícios e restrições impostas."},
    {id:"q82",disciplina:"Direito Administrativo",banca:"Instituto Avalia",ano:2025,enunciado:"Como são denominados os princípios da Administração Pública que não estão expressamente previstos no art. 37 da Constituição Federal, mas podem ser reconhecidos no ordenamento jurídico?",opcoes:["Princípios explícitos.","Princípios implícitos.","Princípios terciários.","Princípios organizativos.","Princípios comutativos."],correta:1,comentario:"Princípios implícitos não aparecem necessariamente de forma literal no art. 37, mas decorrem do sistema constitucional e administrativo."},
    {id:"q83",disciplina:"Gestão de Projetos",banca:"Instituto Avalia",ano:2025,enunciado:"O planejamento é a função administrativa por meio da qual as atividades são desenhadas e os resultados são fixados. Qual princípio determina que todos os aspectos envolvidos no planejamento devem atuar de maneira interdependente?",opcoes:["Planejamento coordenado.","Planejamento participativo.","Planejamento transitório.","Planejamento integrado.","Planejamento permanente."],correta:3,comentario:"O planejamento integrado considera a interdependência entre as partes da organização e articula os diferentes planos e atividades."},
    {id:"q84",disciplina:"Gestão de Pessoas",banca:"Instituto Avalia",ano:2025,enunciado:"As políticas de Recursos Humanos devem ter determinada característica, ou seja, devem ser coerentes em sua aplicação em todos os níveis e áreas da organização. Qual é essa característica?",opcoes:["Estabilidade.","Flexibilidade.","Simplicidade.","Consistência.","Generalidade."],correta:3,comentario:"Consistência significa manter coerência na aplicação das políticas de Recursos Humanos em diferentes níveis e áreas."},
    {id:"q85",disciplina:"Gestão de Pessoas",banca:"Instituto Avalia",ano:2025,enunciado:"Qual modelo de planejamento de Recursos Humanos mapeia entradas, saídas, promoções e transferências de pessoas na organização, para compreender a necessidade histórica de pessoal?",opcoes:["Modelo baseado em segmentos de cargos.","Modelo baseado na procura estimada por produto ou serviço.","Modelo baseado no fluxo de pessoal.","Modelo de planejamento integrado.","Modelo de substituição de postos-chave."],correta:2,comentario:"O modelo baseado no fluxo de pessoal acompanha movimentações como admissões, desligamentos, promoções e transferências."},
    {id:"q86",disciplina:"Gestão de Pessoas",banca:"Instituto Avalia",ano:2025,enunciado:"Segundo a classificação de Katzenbach e Smith, como é denominado o grupo que atende às condições de uma equipe real e possui comprometimento profundo entre seus membros, buscando também o crescimento pessoal de cada um?",opcoes:["Equipe potencial.","Grupo de trabalho.","Equipe de alto desempenho.","Pseudoequipe.","Equipe real."],correta:2,comentario:"Gabarito oficial: C (Equipe de alto desempenho)."},
    {id:"q87",disciplina:"Gestão de Processos",banca:"Instituto Avalia",ano:2025,enunciado:"Os processos que excedem a estrutura dos órgãos públicos e envolvem diversos setores da Administração Pública são denominados, de acordo com o Ministério do Planejamento:",opcoes:["Verticais.","Transversais.","Superiores.","Horizontais.","Inferiores."],correta:1,comentario:"Processos transversais atravessam diferentes unidades ou órgãos e exigem articulação entre setores."},
    {id:"q88",disciplina:"Gestão de Pessoas",banca:"Instituto Avalia",ano:2025,enunciado:"Qual é a habilidade de lidar com o próprio comportamento, que exige autoconhecimento, controle emocional, automotivação e reconhecimento dos sentimentos?",opcoes:["Inteligência intrapessoal.","Inteligência emocional.","Inteligência setorial.","Inteligência interpessoal.","Inteligência motora."],correta:0,comentario:"A inteligência intrapessoal está relacionada ao autoconhecimento e à compreensão dos próprios sentimentos e comportamentos."},
    {id:"q89",disciplina:"Comunicação Organizacional",banca:"Instituto Avalia",ano:2025,enunciado:"No processo de comunicação organizacional, a circunstância ou estrutura pela qual as mensagens são passadas do emissor ao receptor é denominada:",opcoes:["Objetivo.","Meio.","Canal.","Estímulo.","Situação."],correta:2,comentario:"O canal de comunicação é o meio pelo qual a mensagem é transmitida do emissor ao receptor."},
    {id:"q90",disciplina:"Redação Oficial",banca:"Instituto Avalia",ano:2025,enunciado:"Na redação oficial, a articulação da linguagem comum ou técnica para a perfeita compreensão da ideia, com escolha de palavras que não produzam duplo sentido, é denominada:",opcoes:["Objetividade.","Concisão.","Padronização.","Precisão.","Coesão."],correta:3,comentario:"Precisão é a escolha adequada de palavras e expressões para transmitir a mensagem de forma clara e sem ambiguidades."},
    {id:"q91",disciplina:"Direito Constitucional",banca:"Instituto Avalia",ano:2025,enunciado:"O direito à liberdade é garantido pela Constituição Federal de 1988. Qual alternativa melhor descreve esse direito?",opcoes:["É absoluto e pode ser exercido sem qualquer limitação.","Pode ser restringido em qualquer circunstância, conforme decisão governamental.","É condicionado apenas à moralidade pública.","É garantido, mas pode sofrer restrições previstas em lei e em situações excepcionais, considerando a proteção de outros direitos.","Pode ser retirado de qualquer indivíduo a qualquer momento, desde que exista decisão judicial."],correta:3,comentario:"Os direitos fundamentais não são absolutos. Seu exercício deve respeitar a Constituição, a legislação e os direitos de outras pessoas."},
    {id:"q92",disciplina:"Direito Constitucional",banca:"Instituto Avalia",ano:2025,enunciado:"Sobre a organização do Estado brasileiro e a separação dos Poderes, assinale a alternativa correta.",opcoes:["O Brasil adota a forma de Estado unitário, com concentração de poder na esfera federal.","O Brasil adota o sistema presidencialista, com eleição direta do presidente e separação entre os Poderes Executivo, Legislativo e Judiciário.","O sistema de governo brasileiro é parlamentarista.","A separação dos Poderes não é absoluta, existindo mecanismos constitucionais de controles e funções atípicas.","O Brasil adota a forma de governo monárquica."],correta:1,comentario:"O Brasil é uma República Federativa e adota o presidencialismo. A separação dos Poderes convive com mecanismos de freios e contrapesos."},
    {id:"q93",disciplina:"Direito Administrativo",banca:"Instituto Avalia",ano:2025,enunciado:"No Direito Administrativo, o princípio segundo o qual o agente público e a Administração Pública só podem agir quando houver autorização legal é denominado:",opcoes:["Razoabilidade.","Supremacia do interesse público.","Legalidade.","Eficiência.","Motivação."],correta:2,comentario:"O princípio da legalidade determina que a Administração Pública atue conforme a lei e o ordenamento jurídico."},
    {id:"q94",disciplina:"Direito Administrativo",banca:"Instituto Avalia",ano:2025,enunciado:"Sobre a improbidade administrativa, assinale a alternativa correta.",opcoes:["A improbidade administrativa abrange somente o enriquecimento ilícito.","Constitui ato de improbidade que cause lesão ao erário qualquer ação ou omissão dolosa que provoque, de forma efetiva e comprovada, perda patrimonial, desvio, apropriação, malbaratamento ou dilapidação de bens ou haveres das entidades protegidas.","A improbidade só ocorre quando há prejuízo direto e imediato ao patrimônio público.","A improbidade está restrita a agentes públicos de nível superior.","O agente público pode praticar atos ilícitos se alegar intenção de beneficiar o interesse público."],correta:1,comentario:"A Lei nº 8.429/1992, após as alterações da Lei nº 14.230/2021, exige dolo e perda patrimonial efetiva e comprovada para lesão ao erário."},
    {id:"q95",disciplina:"Legislação (Previdenciária)",banca:"Instituto Avalia",ano:2025,enunciado:"Sobre o Regime Próprio de Previdência Social (RPPS), assinale a alternativa correta.",opcoes:["O RPPS é destinado exclusivamente aos servidores federais.","O RPPS é mantido somente por contribuições dos servidores, sem participação do ente público.","O RPPS deve assegurar benefícios previdenciários aos servidores públicos titulares de cargo efetivo, conforme as regras legais, sendo de responsabilidade do respectivo ente federativo.","O RPPS é facultativo, permitindo ao servidor escolher entre RPPS e RGPS.","O RPPS é financiado exclusivamente pelo Governo Federal."],correta:2,comentario:"O RPPS é o regime previdenciário dos titulares de cargos efetivos de cada ente federativo."},
    {id:"fns402-01",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"Assinale a frase correta quanto à concordância verbal.",opcoes:["Houveram falhas no envio.","Fazem-se necessárias novas análises.","Fazem dois anos que o convênio terminou.","Existe pendências no relatório."],correta:1,comentario:"O verbo concorda com \"novas análises\". \"Haver\" (existir) e \"fazer\" (tempo) são impessoais. Questão autoral."},
    {id:"fns402-02",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"Assinale a frase em que o sinal de crase está correto.",opcoes:["O prazo começa à partir de hoje.","A equipe passou à analisar os dados.","O ofício foi enviado à coordenação.","Entregou o relatório à ele."],correta:2,comentario:"Há preposição \"a\" mais artigo \"a\" antes de \"coordenação\". Questão autoral."},
    {id:"fns402-03",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"Em \"Os dados estavam completos; contudo, apresentavam inconsistências\", o termo \"contudo\" expressa:",opcoes:["causa","conclusão","condição","oposição"],correta:3,comentario:"\"Contudo\" é conjunção adversativa. Questão autoral."},
    {id:"fns402-04",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"Assinale a frase pontuada corretamente.",opcoes:["Após a análise, o técnico emitiu o parecer.","O técnico, emitiu o parecer.","O técnico emitiu, o parecer.","Após a análise o técnico, emitiu o parecer."],correta:0,comentario:"O adjunto adverbial deslocado é isolado por vírgula; não se separa sujeito de verbo. Questão autoral."},
    {id:"fns402-05",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"A negação de \"Todos os relatórios foram entregues\" é:",opcoes:["Nenhum relatório foi entregue.","Pelo menos um relatório não foi entregue.","Todos os relatórios não foram entregues.","Pelo menos um relatório foi entregue."],correta:1,comentario:"Nega-se \"todos\" com \"pelo menos um não\". Questão autoral."},
    {id:"fns402-06",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"\"Se o dado é válido, então é registrado\" equivale logicamente a:",opcoes:["Se o dado é registrado, então é válido.","Se o dado não é válido, então não é registrado.","Se o dado não é registrado, então não é válido.","O dado é válido e não é registrado."],correta:2,comentario:"Contrapositiva: p → q equivale a ¬q → ¬p. Questão autoral."},
    {id:"fns402-07",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"De 80 instrumentos, 25% têm pendências. Regularizadas 40% delas, quantos instrumentos continuam pendentes?",opcoes:["8","20","32","12"],correta:3,comentario:"25% de 80 = 20; 40% de 20 = 8; restam 12. Questão autoral."},
    {id:"fns402-08",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"Qual é o próximo número da sequência 3, 6, 11, 18, 27?",opcoes:["38","36","37","40"],correta:0,comentario:"As diferenças são 3, 5, 7, 9 e depois 11. Questão autoral."},
    {id:"fns402-09",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"A anulação de um ato administrativo decorre de:",opcoes:["conveniência","ilegalidade","oportunidade","mera mudança de gestor"],correta:1,comentario:"Anula-se o ato ilegal; revoga-se o ato válido por conveniência ou oportunidade. Questão autoral."},
    {id:"fns402-10",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"Segundo a Lei nº 9.784/1999, o direito de a Administração anular atos com efeitos favoráveis ao destinatário decai, salvo má-fé, em:",opcoes:["2 anos","10 anos","5 anos","3 anos"],correta:2,comentario:"Art. 54 da Lei nº 9.784/1999. Questão autoral."},
    {id:"fns402-11",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"A tomada de contas especial tem como finalidade:",opcoes:["substituir o processo penal","aprovar o orçamento anual","selecionar fornecedores","apurar responsabilidade por dano ao erário e obter ressarcimento"],correta:3,comentario:"Ela apura fatos, identifica responsáveis, quantifica o dano e busca o ressarcimento. Questão autoral."},
    {id:"fns402-12",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"O atributo que faz presumir que o ato administrativo foi praticado conforme a lei, até prova em contrário, é a:",opcoes:["presunção de legitimidade","autoexecutoriedade","tipicidade","discricionariedade"],correta:0,comentario:"A presunção é relativa e admite prova em contrário. Questão autoral."},
    {id:"fns402-13",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"São princípios expressos no caput do art. 37 da Constituição:",opcoes:["legalidade, razoabilidade, motivação e eficiência","legalidade, impessoalidade, moralidade, publicidade e eficiência","universalidade, equidade e integralidade","anualidade, unidade e exclusividade"],correta:1,comentario:"É o conjunto conhecido como LIMPE. Questão autoral."},
    {id:"fns402-14",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"São diretrizes do SUS previstas no art. 198 da Constituição:",opcoes:["centralização, contribuição prévia e hierarquia militar","seletividade, filiação obrigatória e gestão privada","descentralização, atendimento integral e participação da comunidade","descentralização, cobrança direta e atendimento curativo"],correta:2,comentario:"Art. 198, incisos I a III. Questão autoral."},
    {id:"fns402-15",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"Sobre a assistência à saúde e a iniciativa privada, a Constituição estabelece que ela:",opcoes:["é proibida","substitui o SUS nos municípios","só pode ser exercida por entidades públicas","é livre e pode participar do SUS de forma complementar"],correta:3,comentario:"Art. 199, caput e § 1º. Questão autoral."},
    {id:"fns402-16",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"Quem usa recursos públicos, segundo o art. 70, parágrafo único, da Constituição:",opcoes:["deve prestar contas, seja pessoa física ou jurídica, pública ou privada","só presta contas se for servidor","só presta contas se for órgão público","é dispensado quando há convênio"],correta:0,comentario:"O dever alcança quem utilize, arrecade, guarde ou administre recursos públicos. Questão autoral."},
    {id:"fns402-17",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela Lei nº 8.080/1990, o acesso aos serviços de saúde em todos os níveis de assistência corresponde ao princípio da:",opcoes:["regionalização","universalidade","autonomia","descentralização"],correta:1,comentario:"Art. 7º, inciso I. Questão autoral."},
    {id:"fns402-18",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela Lei nº 8.142/1990, o Conselho de Saúde tem caráter:",opcoes:["temporário e consultivo","permanente e apenas consultivo","permanente e deliberativo","temporário e judicial"],correta:2,comentario:"Art. 1º, § 2º. Questão autoral."},
    {id:"fns402-19",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Segundo a Lei nº 8.142/1990, a Conferência de Saúde se reúne ordinariamente a cada:",opcoes:["um ano","dois anos","cinco anos","quatro anos"],correta:3,comentario:"Art. 1º, § 1º. Questão autoral."},
    {id:"fns402-20",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Segundo o Decreto nº 7.508/2011, é Porta de Entrada do SUS:",opcoes:["a atenção psicossocial","a assistência farmacêutica","o transplante","a internação eletiva"],correta:0,comentario:"Art. 9º: atenção primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto. Questão autoral."},
    {id:"fns402-21",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"O Decreto nº 1.232/1994 dispõe sobre:",opcoes:["a criação da Anvisa","o repasse regular e automático do Fundo Nacional de Saúde aos fundos estaduais, municipais e do DF","o regime dos servidores federais","as licitações da saúde"],correta:1,comentario:"É o objeto do decreto. Questão autoral."},
    {id:"fns402-22",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela LC nº 141/2012, os percentuais mínimos de aplicação em saúde de Estados e Municípios são, respectivamente:",opcoes:["15% e 12%","10% e 15%","12% e 15%","12% e 25%"],correta:2,comentario:"Arts. 6º e 7º, sobre as bases de cálculo definidas na lei. Questão autoral."},
    {id:"fns402-23",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela LC nº 141/2012, NÃO é despesa com ações e serviços públicos de saúde:",opcoes:["a vigilância epidemiológica","a atenção integral à saúde","a produção de imunobiológicos pelo SUS","o pagamento de aposentadorias e pensões"],correta:3,comentario:"Art. 4º, inciso I. Questão autoral."},
    {id:"fns402-24",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"Um instrumento previa R$ 500 mil e executou R$ 350 mil. A taxa de execução financeira é:",opcoes:["70%","35%","143%","30%"],correta:0,comentario:"350 ÷ 500 = 0,70. O número sozinho não mostra o cumprimento das metas físicas. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-25",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"O mesmo repasse aparece duas vezes na base. O problema de qualidade é de:",opcoes:["atualidade","unicidade","completude","acessibilidade"],correta:1,comentario:"Unicidade exige um registro para cada ocorrência. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-26",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"Uma meta executou 90% do recurso e entregou 40% do previsto. A análise mais adequada é:",opcoes:["aprovar, pois o recurso foi usado","rejeitar as contas de imediato","investigar a diferença entre execução financeira e física","excluir o indicador"],correta:2,comentario:"A divergência é um alerta que pede verificação antes de qualquer conclusão. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-27",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"Qual descrição torna um indicador de monitoramento verificável?",opcoes:["apenas um nome curto","opinião do gestor ao fim do ano","somente o valor repassado","fórmula, fonte, periodicidade, meta e responsável"],correta:3,comentario:"Esses elementos permitem repetir e conferir a medição. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-28",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"Há instrumentos sem a data de prestação de contas na base. A primeira medida adequada é:",opcoes:["registrar a lacuna e conferi-la na fonte oficial","preencher com a data de hoje","apagar os registros","considerar as contas aprovadas"],correta:0,comentario:"Não se inventa nem se descarta dado sem verificação. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-29",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"Um relatório qualitativo de prestações de contas deve, além de contar processos:",opcoes:["omitir as devoluções","explicar as causas das pendências e seus efeitos","listar só os casos aprovados","trocar evidências por impressões"],correta:1,comentario:"A análise qualitativa interpreta os números com base em evidências. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-30",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"Assinale a alternativa em que o uso da crase está correto.",opcoes:["Entreguei o relatório à diretora.","O prazo começa à partir de amanhã.","Ele passou à analisar os dados.","O ofício foi enviado à Brasília."],correta:0,comentario:"Há preposição \"a\" mais artigo \"a\" antes de \"diretora\". Questão autoral."},
    {id:"fns402-31",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"Assinale a alternativa que apresenta concordância verbal correta.",opcoes:["Fazem dois anos que o contrato foi assinado.","Houveram atrasos nos repasses.","Existem pendências a serem analisadas.","Haviam muitos processos parados."],correta:2,comentario:"O verbo \"existir\" concorda com o sujeito plural \"pendências\". \"Haver\" e \"fazer\" (tempo) são impessoais. Questão autoral."},
    {id:"fns402-32",disciplina:"Língua Portuguesa",banca:"Autoral",enunciado:"No trecho \"O relatório foi aprovado; contudo, apresentava ressalvas\", o conectivo \"contudo\" expressa:",opcoes:["causa","conclusão","oposição","condição"],correta:2,comentario:"\"Contudo\" é conjunção adversativa, expressando oposição. Questão autoral."},
    {id:"fns402-33",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"A negação lógica de \"Todos os relatórios foram entregues\" é:",opcoes:["Nenhum relatório foi entregue.","Pelo menos um relatório não foi entregue.","Todos os relatórios não foram entregues.","Pelo menos um relatório foi entregue."],correta:1,comentario:"A negação de \"todos\" é \"pelo menos um não\". Questão autoral."},
    {id:"fns402-34",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"A proposição \"Se o dado é válido, então é registrado\" equivale logicamente a:",opcoes:["Se o dado é registrado, então é válido.","Se o dado não é válido, então não é registrado.","Se o dado não é registrado, então não é válido.","O dado é válido e não é registrado."],correta:2,comentario:"A contrapositiva é ¬q → ¬p, o que preserva a equivalência lógica. Questão autoral."},
    {id:"fns402-35",disciplina:"Raciocínio Lógico",banca:"Autoral",enunciado:"De 80 instrumentos, 25% apresentam pendências. Regularizadas 40% dessas pendências, quantos instrumentos continuam pendentes?",opcoes:["8","12","20","32"],correta:1,comentario:"25% de 80 = 20; 40% de 20 = 8; restam 12. Questão autoral."},
    {id:"fns402-36",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"A anulação de um ato administrativo decorre de:",opcoes:["conveniência","ilegalidade","oportunidade","mudança de gestor"],correta:1,comentario:"A anulação funda-se na ilegalidade. A revogação, na conveniência e oportunidade. Questão autoral."},
    {id:"fns402-37",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"Segundo a Lei nº 9.784/1999, o direito de a Administração anular atos com efeitos favoráveis ao destinatário decai, salvo má-fé, em:",opcoes:["2 anos","3 anos","5 anos","10 anos"],correta:2,comentario:"Art. 54 da Lei nº 9.784/1999. Questão autoral."},
    {id:"fns402-38",disciplina:"Direito Administrativo",banca:"Autoral",enunciado:"A tomada de contas especial tem como finalidade:",opcoes:["substituir o processo penal","apurar responsabilidade por dano ao erário e obter ressarcimento","aprovar o orçamento anual","selecionar fornecedores"],correta:1,comentario:"A TCE apura fatos, identifica responsáveis, quantifica o dano e busca o ressarcimento. Questão autoral."},
    {id:"fns402-39",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"São princípios expressos no caput do art. 37 da Constituição Federal:",opcoes:["legalidade, razoabilidade, motivação e eficiência","legalidade, impessoalidade, moralidade, publicidade e eficiência","universalidade, equidade e integralidade","anualidade, unidade e exclusividade"],correta:1,comentario:"O mnemônico LIMPE corresponde aos princípios expressos. Questão autoral."},
    {id:"fns402-40",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"São diretrizes do SUS previstas no art. 198 da Constituição Federal:",opcoes:["centralização, contribuição prévia e hierarquia militar","descentralização, atendimento integral e participação da comunidade","seletividade, filiação obrigatória e gestão privada","descentralização, cobrança direta e atendimento curativo"],correta:1,comentario:"Art. 198, incisos I a III: descentralização, atendimento integral e participação da comunidade. Questão autoral."},
    {id:"fns402-41",disciplina:"Direito Constitucional",banca:"Autoral",enunciado:"Sobre a assistência à saúde e a iniciativa privada, a Constituição estabelece que ela:",opcoes:["é proibida","só pode ser exercida por entidades públicas","é livre e pode participar do SUS de forma complementar","substitui o SUS nos municípios"],correta:2,comentario:"Art. 199, caput e § 1º: a assistência à saúde é livre à iniciativa privada, que pode participar do SUS de forma complementar. Questão autoral."},
    {id:"fns402-42",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela Lei nº 8.080/1990, o acesso aos serviços de saúde em todos os níveis de assistência corresponde ao princípio da:",opcoes:["regionalização","universalidade","autonomia","descentralização"],correta:1,comentario:"Art. 7º, inciso I: universalidade de acesso aos serviços de saúde em todos os níveis de assistência. Questão autoral."},
    {id:"fns402-43",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela Lei nº 8.142/1990, o Conselho de Saúde tem caráter:",opcoes:["temporário e consultivo","permanente e apenas consultivo","permanente e deliberativo","temporário e judicial"],correta:2,comentario:"Art. 1º, § 2º: o Conselho de Saúde é órgão colegiado, permanente e deliberativo. Questão autoral."},
    {id:"fns402-44",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Segundo a Lei nº 8.142/1990, a Conferência de Saúde se reúne ordinariamente a cada:",opcoes:["um ano","dois anos","quatro anos","cinco anos"],correta:2,comentario:"Art. 1º, § 1º: a Conferência de Saúde reúne-se a cada quatro anos. Questão autoral."},
    {id:"fns402-45",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Segundo o Decreto nº 7.508/2011, é Porta de Entrada do SUS:",opcoes:["a atenção psicossocial","a assistência farmacêutica","o transplante","a internação eletiva"],correta:0,comentario:"Art. 9º: atenção primária, urgência e emergência, atenção psicossocial e serviços especiais de acesso aberto. Questão autoral."},
    {id:"fns402-46",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"O Decreto nº 1.232/1994 dispõe sobre:",opcoes:["a criação da Anvisa","o repasse regular e automático do Fundo Nacional de Saúde aos fundos estaduais, municipais e do DF","o regime dos servidores federais","as licitações da saúde"],correta:1,comentario:"É o objeto do decreto: condições e forma de repasse regular e automático do FNS. Questão autoral."},
    {id:"fns402-47",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela LC nº 141/2012, os percentuais mínimos de aplicação em saúde de Estados e Municípios são, respectivamente:",opcoes:["15% e 12%","10% e 15%","12% e 15%","12% e 25%"],correta:2,comentario:"Arts. 6º e 7º: 12% para Estados e 15% para Municípios, sobre as bases de cálculo definidas na lei. Questão autoral."},
    {id:"fns402-48",disciplina:"Legislação do SUS",banca:"Autoral",enunciado:"Pela LC nº 141/2012, NÃO é despesa com ações e serviços públicos de saúde:",opcoes:["a vigilância epidemiológica","a atenção integral à saúde","a produção de imunobiológicos pelo SUS","o pagamento de aposentadorias e pensões"],correta:3,comentario:"Art. 4º, inciso I: não são despesas com ASPS, entre outras, o pagamento de aposentadorias e pensões. Questão autoral."},
    {id:"fns402-49",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"Um instrumento previa R$ 500 mil e executou R$ 350 mil. A taxa de execução financeira é:",opcoes:["70%","35%","143%","30%"],correta:0,comentario:"350 ÷ 500 = 0,70. A taxa financeira não mostra, por si só, o cumprimento das metas físicas. Questão autoral baseada nas atribuições do cargo."},
    {id:"fns402-50",disciplina:"Prática do Cargo 402",banca:"Autoral",enunciado:"O mesmo repasse aparece duas vezes na base. O problema de qualidade é de:",opcoes:["atualidade","unicidade","completude","acessibilidade"],correta:1,comentario:"Unicidade exige um único registro para cada ocorrência. Questão autoral baseada nas atribuições do cargo."}
  ];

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

  const CONCURSOS_PERMITIDOS = new Set([
    "saude-fns",
    "sp-aguas",
    "trt4",
    "cetesb",
    "trf3"
  ]);

  const concursosPadrao = [
    {
      id: "saude-fns",
      orgao: "Fundo Nacional de Saúde / Ministério da Saúde",
      cargo: "PSS 001/2026 — Analista de Dados e Controle de Qualidade (cargo 402)",
      janelaProva: "Prova prevista: 17/01/2027",
      prioridade: "Alta"
    },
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
    }
  ];

  const DISCIPLINA_MAP = {
    "Legislação (LGPD & Licitações)": [
      "Legislação (LGPD)",
      "Legislação (Licitações)",
      "Legislação (Direito Digital)"
    ],
    "Governança de TI & Controles": ["Governança de TI"],
    "Governança de TI": ["Governança de TI"],
    "Direito Constitucional": ["Direito Constitucional"],
    "Direito Administrativo": [
      "Direito Administrativo",
      "Legislação (Direito Administrativo)"
    ],
    "Raciocínio Lógico": ["Raciocínio Lógico"],
    "Banco de Dados & SQL": ["Banco de Dados & SQL"],
    "Segurança da Informação": ["Segurança da Informação"],
    "Gestão de Projetos": ["Gestão de Projetos"],
    "Legislação (LGPD)": ["Legislação (LGPD)"],
    "Legislação (Licitações)": ["Legislação (Licitações)"],
    "Inteligência Artificial": ["Inteligência Artificial"],
    "Atualidades": ["Atualidades"],
    "Informática": ["Informática"],
    "Legislação (Previdenciária)": ["Legislação (Previdenciária)"],
    "Gestão de Pessoas": ["Gestão de Pessoas"],
    "Gestão de Processos": ["Gestão de Processos"],
    "Comunicação Organizacional": ["Comunicação Organizacional"],
    "Redação Oficial": ["Redação Oficial"],
    "Língua Portuguesa": ["Língua Portuguesa"],
    "Legislação do SUS": ["Legislação do SUS"],
    "Prática do Cargo 402": ["Prática do Cargo 402"]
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

  const DISCIPLINAS_FIXAS = {
    "saude-fns": [
      "Língua Portuguesa",
      "Raciocínio Lógico",
      "Direito Administrativo",
      "Direito Constitucional",
      "Legislação do SUS",
      "Prática do Cargo 402"
    ]
  };

  function normalizarResposta(salva, questao) {
    if (salva === undefined || salva === null) return null;
    if (typeof salva === "number") {
      return { escolhida: salva, correta: salva === questao.correta };
    }
    if (typeof salva === "object" && typeof salva.escolhida === "number") {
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

    const externos = Array.isArray(window.CONCURSOS_ALVO) ? window.CONCURSOS_ALVO : [];
    const concursos = (externos.length ? externos : concursosPadrao)
      .filter((c) => c && CONCURSOS_PERMITIDOS.has(c.id));

    const concursoAtivo = concursos.find(
      (c) => c.id === stateLocal.concursoFiltro
    ) || null;

    const existentes = [...new Set(banco.map((q) => q.disciplina))];
    const doConcurso = concursoAtivo
      ? (DISCIPLINAS_FIXAS[concursoAtivo.id] ||
          (concursoAtivo.pesos || []).flatMap(
            (p) => resolverDisciplinasDoPeso(p.disciplina)
          ))
      : existentes;

    const disciplinasPermitidas = existentes.filter((d) => doConcurso.includes(d));
    const disciplinas = ["TODAS", ...disciplinasPermitidas];

    if (!disciplinas.includes(stateLocal.disciplinaFiltro)) {
      stateLocal.disciplinaFiltro = "TODAS";
    }

    const filtradas = banco.filter((q) => {
      const passaConcurso =
        !concursoAtivo || disciplinasPermitidas.includes(q.disciplina);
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
      ? (safeState.respostasBanco[q.id] ?? safeState.respostas?.[q.id])
      : null;
    const salva = q ? normalizarResposta(rawSalva, q) : null;
    const pesoInfo = q && concursoAtivo && concursoAtivo.id !== "saude-fns"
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

        <button class="btn btn-ghost btn-sm" id="q-prev" type="button">Anterior</button>
        <button class="btn btn-ghost btn-sm" id="q-next" type="button">Próxima</button>

        <span class="pill pill-sky">
          ${filtradas.length ? `${stateLocal.indice + 1}/${filtradas.length}` : "0/0"}
        </span>
      </div>

      ${q ? `
        <article class="card">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="pill pill-lavender">${esc(q.disciplina)}</span>
            <span class="pill pill-mint">${esc(q.banca)}${q.ano ? " — " + esc(q.ano) : ""}</span>
            ${pesoInfo ? `
              <span class="pill pill-peach">
                Peso ${esc(pesoInfo.peso)}% (${esc(concursoAtivo.orgao)})
              </span>
            ` : ""}
          </div>

          <h2 style="font-size:1.1rem;margin:0 0 12px;white-space:pre-line;">
            ${esc(q.enunciado)}
          </h2>

          <div class="option-list">
            ${q.opcoes.map((op, i) => {
              let cls = "option-btn";
              if (salva) {
                if (i === q.correta) cls += " is-correct";
                else if (i === salva.escolhida) cls += " is-wrong";
              }
              return `<button class="${cls}" data-idx="${i}" type="button">${esc(op)}</button>`;
            }).join("")}
          </div>

          ${salva ? `
            <p class="muted" style="margin-top:12px;">
              <strong>Comentário:</strong> ${esc(q.comentario)}
            </p>
          ` : ""}
        </article>
      ` : `
        <div class="card">Nenhuma questão encontrada para este filtro.</div>
      `}
    `;

    container.querySelector("#filtro-concurso")?.addEventListener("change", (e) => {
      stateLocal.concursoFiltro = e.target.value;
      stateLocal.disciplinaFiltro = "TODAS";
      stateLocal.indice = 0;
      render(container, safeState);
    });

    container.querySelector("#filtro-disc")?.addEventListener("change", (e) => {
      stateLocal.disciplinaFiltro = e.target.value;
      stateLocal.indice = 0;
      render(container, safeState);
    });

    container.querySelector("#q-prev")?.addEventListener("click", () => {
      if (!filtradas.length) return;
      stateLocal.indice = (stateLocal.indice - 1 + filtradas.length) % filtradas.length;
      render(container, safeState);
    });

    container.querySelector("#q-next")?.addEventListener("click", () => {
      if (!filtradas.length) return;
      stateLocal.indice = (stateLocal.indice + 1) % filtradas.length;
      render(container, safeState);
    });

    container.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const registro = { escolhida: idx, correta: idx === q.correta };
        safeState.respostasBanco[q.id] = registro;
        if (safeState.respostas) safeState.respostas[q.id] = registro;
        window.App?.saveState?.();
        render(container, safeState);
      });
    });
  }

  window.ModuloQuestoes = { render };
  window.renderBancoQuestoes = render;
})();
