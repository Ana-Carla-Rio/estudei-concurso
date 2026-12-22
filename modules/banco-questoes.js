(function () {
  const banco = [
    {
      id: "q1",
      disciplina: "Direito Constitucional",
      banca: "FGV",
      ano: 2025,
      enunciado: "Segundo a Constituição Federal de 1988, são direitos sociais expressamente previstos no art. 6º, EXCETO:",
      opcoes: [
        "Educação, saúde e alimentação",
        "Moradia, transporte e lazer",
        "Propriedade privada ilimitada e herança compulsória",
        "Trabalho, previdência social e proteção à maternidade"
      ],
      correta: 2,
      comentario: "A propriedade privada é princípio da ordem econômica/direito individual (art. 5º, XXII e art. 170), não integrando o rol do art. 6º."
    },
    {
      id: "q2",
      disciplina: "Direito Administrativo",
      banca: "CEBRASPE",
      ano: 2025,
      enunciado: "A autotutela administrativa permite que a Administração Pública anule seus próprios atos quando eivados de vícios que os tornam ilegais e revogue aqueles por motivo de conveniência ou oportunidade.",
      opcoes: [
        "Correto, respeitados os direitos adquiridos e o prazo decadencial quando cabível",
        "Incorreto, pois apenas o Poder Judiciário pode anular atos administrativos"
      ],
      correta: 0,
      comentario: "Súmulas 346 e 473 do STF consagram o princípio da autotutela administrativa."
    },
    {
      id: "q3",
      disciplina: "Governança de TI",
      banca: "FCC",
      ano: 2025,
      enunciado: "No ITIL 4, qual prática é diretamente responsável por gerenciar incidentes de forma a restaurar a operação normal do serviço o mais rápido possível?",
      opcoes: [
        "Gerenciamento de Mudanças",
        "Gerenciamento de Incidentes",
        "Gerenciamento de Capacidade",
        "Gerenciamento de Portfólio"
      ],
      correta: 1,
      comentario: "O objetivo da prática de Gerenciamento de Incidentes no ITIL 4 é minimizar o impacto negativo restaurando o serviço."
    },
    {
      id: "q4",
      disciplina: "Raciocínio Lógico",
      banca: "VUNESP",
      ano: 2024,
      enunciado: "A negação lógica da proposição 'Se estudo todos os dias, então passo no concurso' é equivalente a:",
      opcoes: [
        "Não estudo todos os dias e não passo no concurso",
        "Estudo todos os dias e não passo no concurso",
        "Se não estudo todos os dias, então não passo no concurso",
        "Estudo todos os dias ou passo no concurso"
      ],
      correta: 1,
      comentario: "A negação de p -> q é p ^ ~q (regra do MANÉ: mantém a primeira e nega a segunda)."
    },
    {
      id: "q5",
      disciplina: "Governança de TI",
      banca: "FGV",
      ano: 2025,
      enunciado: "No framework COBIT 2019, qual domínio concentra os processos voltados ao alinhamento estratégico, planejamento e organização da TI?",
      opcoes: [
        "EDM (Avaliar, Dirigir e Monitorar)",
        "APO (Alinhar, Planejar e Organizar)",
        "BAI (Construir, Adquirir e Implementar)",
        "DSS (Entregar, Servir e Suportar)"
      ],
      correta: 1,
      comentario: "O domínio APO trata da estratégia, organização, arquitetura e gestão de riscos e portfólio de TI."
    },
    {
      id: "q6",
      disciplina: "Banco de Dados & SQL",
      banca: "CEBRASPE",
      ano: 2025,
      enunciado: "Em SQL padrão, qual cláusula é utilizada para filtrar grupos retornados por uma operação GROUP BY?",
      opcoes: ["WHERE", "HAVING", "ORDER BY", "DISTINCT"],
      correta: 1,
      comentario: "WHERE filtra linhas antes da agregação; HAVING filtra grupos após a agregação realizada pelo GROUP BY."
    },
    {
      id: "q7",
      disciplina: "Engenharia de Software",
      banca: "FCC",
      ano: 2025,
      enunciado: "No desenvolvimento ágil com Scrum, qual evento tem como objetivo inspecionar o incremento e adaptar o Product Backlog junto às partes interessadas?",
      opcoes: ["Daily Scrum", "Sprint Planning", "Sprint Review", "Sprint Retrospective"],
      correta: 2,
      comentario: "A Sprint Review foca no produto (incremento e backlog), enquanto a Retrospective foca no processo e nas pessoas."
    },
    {
      id: "q8",
      disciplina: "Segurança da Informação",
      banca: "VUNESP",
      ano: 2025,
      enunciado: "Qual princípio da segurança da informação garante que os dados não foram alterados de forma não autorizada durante o trânsito ou armazenamento?",
      opcoes: ["Confidencialidade", "Integridade", "Disponibilidade", "Não repúdio"],
      correta: 1,
      comentario: "Integridade assegura que a informação permaneça exata e completa, sem modificação indevida."
    },
    {
      id: "q9",
      disciplina: "Legislação (LGPD)",
      banca: "FGV",
      ano: 2025,
      enunciado: "De acordo com a Lei nº 13.709/2018 (LGPD), o tratamento de dados pessoais pelo Poder Público deve atender à sua finalidade pública e observar, entre outros, o princípio da:",
      opcoes: [
        "Ocultação da base legal",
        "Necessidade, limitando o tratamento ao mínimo necessário",
        "Venda livre de bases cadastrais a terceiros",
        "Dispensa automática de segurança técnica"
      ],
      correta: 1,
      comentario: "O art. 6º, III, da LGPD define o princípio da necessidade: limitação do tratamento ao mínimo necessário para a realização de suas finalidades."
    },
    {
      id: "q10",
      disciplina: "Legislação (Licitações)",
      banca: "CEBRASPE",
      ano: 2025,
      enunciado: "Segundo a Lei nº 14.133/2021 (Nova Lei de Licitações e Contratos), qual modalidade de licitação é obrigatória para aquisição de bens e serviços comuns?",
      opcoes: ["Concorrência", "Pregão", "Diálogo competitivo", "Leilão"],
      correta: 1,
      comentario: "Nos termos da Lei nº 14.133/2021, o pregão é a modalidade obrigatória para aquisição de bens e serviços comuns."
    },
    {
      id: "q11",
      disciplina: "Cloud & Arquitetura",
      banca: "FGV",
      ano: 2025,
      enunciado: "Em arquiteturas de nuvem pública, qual modelo de serviço transfere ao provedor a gestão de infraestrutura, runtime, middleware e escalonamento automático de contêineres ou funções?",
      opcoes: ["IaaS", "PaaS / Serverless", "On-Premises", "Colocation"],
      correta: 1,
      comentario: "PaaS e arquiteturas serverless abstraem sistema operacional, runtime e provisionamento de servidores."
    },
    {
      id: "q12",
      disciplina: "APIs & Integração",
      banca: "CEBRASPE",
      ano: 2025,
      enunciado: "Em APIs RESTful, qual método HTTP é considerado idempotente e normalmente utilizado para substituir integralmente um recurso existente?",
      opcoes: ["POST", "PUT", "CONNECT", "TRACE"],
      correta: 1,
      comentario: "PUT é idempotente: repetir a mesma requisição produz o mesmo estado final no recurso."
    },
    {
      id: "q13",
      disciplina: "Banco de Dados & SQL",
      banca: "FCC",
      ano: 2025,
      enunciado: "Na propriedade ACID de transações em bancos de dados relacionais, qual letra garante que transações concorrentes não interfiram indevidamente umas nas outras?",
      opcoes: ["A (Atomicidade)", "C (Consistência)", "I (Isolamento)", "D (Durabilidade)"],
      correta: 2,
      comentario: "Isolamento define o nível de visibilidade de alterações parciais entre transações simultâneas."
    },
    {
      id: "q14",
      disciplina: "Governança de TI",
      banca: "FGV",
      ano: 2025,
      enunciado: "No ITIL 4, qual diferença básica existe entre Incidente e Problema?",
      opcoes: [
        "Incidente é a causa raiz; Problema é a interrupção temporária",
        "Incidente é uma interrupção não planejada; Problema é a causa raiz de um ou mais incidentes",
        "Não há diferença prática entre ambos no ITIL 4",
        "Problema ocorre apenas em ambientes de teste"
      ],
      correta: 1,
      comentario: "Incidente restaura o serviço rapidamente; Problema investiga e remove a causa raiz recorrente."
    },
    {
      id: "q15",
      disciplina: "Gestão de Projetos",
      banca: "CEBRASPE",
      ano: 2025,
      enunciado: "Em gerenciamento de projetos (PMBOK / EAP-WBS), a decomposição hierárquica do escopo do trabalho a ser executado pela equipe é representada por:",
      opcoes: [
        "Matriz RACI",
        "Estrutura Analítica do Projeto (EAP / WBS)",
        "Burndown Chart",
        "Diagrama de Ishikawa"
      ],
      correta: 1,
      comentario: "A EAP/WBS organiza o escopo entregável em pacotes de trabalho verificáveis."
    },
    {
      id: "q16",
      disciplina: "Direito Administrativo",
      banca: "FGV",
      ano: 2025,
      enunciado: "Sobre a Lei de Acesso à Informação (Lei nº 12.527/2011), a regra geral na Administração Pública é:",
      opcoes: [
        "O sigilo prévio, salvo requerimento judicial",
        "A publicidade e a transparência, sendo o sigilo exceção",
        "A restrição a servidores estatutários",
        "A cobrança obrigatória por consulta digital"
      ],
      correta: 1,
      comentario: "O art. 3º da LAI consagra a publicidade como preceito geral e o sigilo como exceção."
    },
    {
      id: "q17",
      disciplina: "Legislação (LGPD)",
      banca: "VUNESP",
      ano: 2025,
      enunciado: "Qual figura na LGPD é responsável por atuar como canal de comunicação entre o controlador, os titulares dos dados e a Autoridade Nacional de Proteção de Dados (ANPD)?",
      opcoes: ["Operador", "Encarregado (DPO)", "Controlador Adjunto", "Auditor Externo"],
      correta: 1,
      comentario: "O encarregado (Data Protection Officer) recebe reclamações, orienta funcionários e interage com a ANPD."
    },
    {
      id: "q18",
      disciplina: "Segurança da Informação",
      banca: "CEBRASPE",
      ano: 2025,
      enunciado: "A autenticação multifator (MFA) reduz o risco de comprometimento de conta ao combinar fatores de categorias distintas, como:",
      opcoes: [
        "Duas senhas alfanuméricas diferentes no mesmo sistema",
        "Algo que o usuário sabe (senha) e algo que o usuário possui (token/app) ou é (biometria)",
        "Dois logins consecutivos no mesmo navegador",
        "Apenas bloqueio por IP estático"
      ],
      correta: 1,
      comentario: "MFA exige fatores independentes (conhecimento, posse e/ou inerência)."
    },
    {
      id: "q19",
      disciplina: "Direito Constitucional",
      banca: "FCC",
      ano: 2025,
      enunciado: "São princípios expressos da Administração Pública no caput do art. 37 da Constituição Federal:",
      opcoes: [
        "Legalidade, impessoalidade, moralidade, publicidade e eficiência",
        "Soberania, cidadania, pluralismo político, dignidade e livre iniciativa",
        "Razoabilidade, proporcionalidade, autotutela, finalidade e continuidade",
        "Economicidade, celeridade, isonomia, sigilo e supremacia"
      ],
      correta: 0,
      comentario: "O mnemônico LIMPE corresponde exatamente aos cinco princípios expressos do art. 37, caput, da CF/88."
    },
    {
      id: "q20",
      disciplina: "Raciocínio Lógico",
      banca: "FGV",
      ano: 2025,
      enunciado: "A proposição composta 'p -> q' é logicamente equivalente à sua contrapositiva, que é:",
      opcoes: ["q -> p", "~p -> ~q", "~q -> ~p", "p ^ ~q"],
      correta: 2,
      comentario: "A contrapositiva inverte a ordem e nega ambos os termos (~q -> ~p)."
    }
  ];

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
    },
    {
      id: "tjsp",
      orgao: "TJSP",
      cargo: "Oficial de Justiça",
      janelaProva: "Acompanhar edital",
      prioridade: "Média",
      pesos: [
        { disciplina: "Direito Constitucional", peso: 35 },
        { disciplina: "Direito Administrativo", peso: 30 },
        { disciplina: "Raciocínio Lógico", peso: 20 },
        { disciplina: "Legislação (LGPD)", peso: 15 }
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

      if (equivalentes.includes(disciplinaQuestao)) {
        return item;
      }
    }

    return null;
  }

  function normalizarResposta(salva, questao) {
    if (salva === undefined || salva === null) {
      return null;
    }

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

    const salva = q
      ? normalizarResposta(rawSalva, q)
      : null;

    const pesoInfo = q
      ? encontrarPesoParaQuestao(concursoAtivo, q.disciplina)
      : null;

    container.innerHTML = `
      <div class="toolbar">

        <select
          id="filtro-concurso"
          aria-label="Filtrar por concurso"
        >
          <option
            value="TODOS"
            ${stateLocal.concursoFiltro === "TODOS" ? "selected" : ""}
          >
            Todos os concursos
          </option>

          ${concursos.map((c) => `
            <option
              value="${esc(c.id)}"
              ${c.id === stateLocal.concursoFiltro ? "selected" : ""}
            >
              ${esc(c.orgao)}
            </option>
          `).join("")}
        </select>

        <select
          id="filtro-disc"
          aria-label="Filtrar por disciplina"
        >
          ${disciplinas.map((d) => `
            <option
              value="${esc(d)}"
              ${d === stateLocal.disciplinaFiltro ? "selected" : ""}
            >
              ${esc(d)}
            </option>
          `).join("")}
        </select>

        <button
          class="btn btn-ghost btn-sm"
          id="q-prev"
          type="button"
        >
          Anterior
        </button>

        <button
          class="btn btn-ghost btn-sm"
          id="q-next"
          type="button"
        >
          Próxima
        </button>

        <span class="pill pill-sky">
          ${filtradas.length
            ? `${stateLocal.indice + 1}/${filtradas.length}`
            : "0/0"}
        </span>

      </div>

      ${q ? `
        <article class="card">

          <div style="
            display:flex;
            gap:8px;
            flex-wrap:wrap;
            margin-bottom:10px;
          ">

            <span class="pill pill-lavender">
              ${esc(q.disciplina)}
            </span>

            <span class="pill pill-mint">
              ${esc(q.banca)} · ${esc(q.ano)}
            </span>

            ${
              pesoInfo
                ? `
                  <span class="pill pill-peach">
                    Peso ${esc(pesoInfo.peso)}%
                    (${esc(concursoAtivo.orgao)})
                  </span>
                `
                : ""
            }

          </div>

          <h2 style="
            font-size:1.1rem;
            margin:0 0 12px;
          ">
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
                <button
                  class="${cls}"
                  data-idx="${i}"
                  type="button"
                >
                  ${esc(op)}
                </button>
              `;
            }).join("")}

          </div>

          ${
            salva
              ? `
                <p
                  class="muted"
                  style="margin-top:12px;"
                >
                  <strong>Comentário:</strong>
                  ${esc(q.comentario)}
                </p>
              `
              : ""
          }

        </article>
      ` : `
        <div class="card">
          Nenhuma questão encontrada para este filtro.
        </div>
      `}
    `;

    container
      .querySelector("#filtro-concurso")
      ?.addEventListener("change", (e) => {
        stateLocal.concursoFiltro = e.target.value;
        stateLocal.disciplinaFiltro = "TODAS";
        stateLocal.indice = 0;

        render(container, safeState);
      });

    container
      .querySelector("#filtro-disc")
      ?.addEventListener("change", (e) => {
        stateLocal.disciplinaFiltro = e.target.value;
        stateLocal.indice = 0;

        render(container, safeState);
      });

    container
      .querySelector("#q-prev")
      ?.addEventListener("click", () => {
        if (!filtradas.length) return;

        stateLocal.indice =
          (stateLocal.indice - 1 + filtradas.length) %
          filtradas.length;

        render(container, safeState);
      });

    container
      .querySelector("#q-next")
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
