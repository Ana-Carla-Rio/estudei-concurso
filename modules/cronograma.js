(function () {
  "use strict";

  const DIAS_SEMANA = [
    { id: "seg", label: "Segunda" },
    { id: "ter", label: "Terça" },
    { id: "qua", label: "Quarta" },
    { id: "qui", label: "Quinta" },
    { id: "sex", label: "Sexta" },
    { id: "sab", label: "Sábado" },
    { id: "dom", label: "Domingo" }
  ];

  // Grade principal alinhada ao edital do Ministério da Saúde - Cargo 402.
  const GRADE_BASE = {
    seg: [
      {
        id: "b1",
        disciplina: "Língua Portuguesa",
        tipo: "Interpretação de texto + questões",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Raciocínio Lógico",
        tipo: "Proposições e estruturas lógicas",
        minutos: 40
      }
    ],
    ter: [
      {
        id: "b1",
        disciplina: "Direito Administrativo",
        tipo: "Lei 14.133/2021 + questões",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Língua Portuguesa",
        tipo: "Gramática e interpretação",
        minutos: 40
      }
    ],
    qua: [
      {
        id: "b1",
        disciplina: "Direito Constitucional",
        tipo: "Direitos fundamentais e Administração Pública",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Raciocínio Lógico",
        tipo: "Equivalências e problemas lógicos",
        minutos: 40
      }
    ],
    qui: [
      {
        id: "b1",
        disciplina: "Legislação do SUS",
        tipo: "Lei 8.080/1990 e Lei 8.142/1990",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Direito Administrativo",
        tipo: "Legislação e agentes públicos",
        minutos: 40
      }
    ],
    sex: [
      {
        id: "b1",
        disciplina: "Legislação do SUS",
        tipo: "Decreto 7.508/2011 e LC 141/2012",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Direito Constitucional",
        tipo: "Revisão dos artigos 196 a 200",
        minutos: 40
      }
    ],
    sab: [
      {
        id: "b1",
        disciplina: "Simulado Cronometrado",
        tipo: "Questões das disciplinas do edital",
        minutos: 60
      },
      {
        id: "b2",
        disciplina: "Correção de Questões",
        tipo: "Análise dos erros e revisão",
        minutos: 30
      }
    ],
    dom: [
      {
        id: "b1",
        disciplina: "Revisão de Erros",
        tipo: "Revisão semanal",
        minutos: 40
      },
      {
        id: "b2",
        disciplina: "Flashcards",
        tipo: "Memorização e repetição espaçada",
        minutos: 30
      }
    ]
  };

  const DISCIPLINAS_COMPLEMENTARES = [
    "Simulado Cronometrado",
    "Correção de Questões",
    "Revisão de Erros",
    "Flashcards",
    "Aulas em atraso",
    "Governança de TI",
    "Banco de Dados & SQL",
    "Segurança da Informação",
    "Gestão de Projetos",
    "Legislação (LGPD)",
    "Legislação (Licitações)",
    "Prática do Cargo 402"
  ];

  const localUi = {
    diaAtivo: "TODOS",
    novoDisciplina: "Língua Portuguesa",
    novoTipo: "Revisão + questões",
    novoMinutos: 40
  };

  function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (caractere) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[caractere]);
  }

  function garantirEstado(state) {
    const safeState = state || window.App?.state || {};

    if (
      !safeState.cronogramaConfig ||
      typeof safeState.cronogramaConfig !== "object"
    ) {
      safeState.cronogramaConfig = {
        focoPrincipalId: "saude-fns",
        metaMinutosDia: 90,
        blocosExtras: {},
        versaoGrade: 3
      };
    }

    const config = safeState.cronogramaConfig;

    if (
      !config.blocosExtras ||
      typeof config.blocosExtras !== "object"
    ) {
      config.blocosExtras = {};
    }

    // Atualiza o foco padrão sem apagar blocos personalizados.
    if (Number(config.versaoGrade || 0) < 3) {
      config.focoPrincipalId = "saude-fns";
      config.versaoGrade = 3;
    }

    if (!config.metaMinutosDia) {
      config.metaMinutosDia = 90;
    }

    if (
      !safeState.cronogramaConcluido ||
      typeof safeState.cronogramaConcluido !== "object"
    ) {
      safeState.cronogramaConcluido = {};
    }

    return safeState;
  }

  function blocosDoDia(safeState, diaId) {
    const base = GRADE_BASE[diaId] || [];
    const extras = safeState.cronogramaConfig.blocosExtras[diaId] || [];

    return [...base, ...extras];
  }

  function obterConcursos() {
    return Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];
  }

  function obterDisciplinas() {
    const banco = Array.isArray(window.BANCO_QUESTOES)
      ? window.BANCO_QUESTOES
      : [];

    const disciplinasBanco = banco
      .map((questao) => questao.disciplina)
      .filter(Boolean);

    return [
      ...new Set([
        ...Object.values(GRADE_BASE)
          .flat()
          .map((bloco) => bloco.disciplina),
        ...disciplinasBanco,
        ...DISCIPLINAS_COMPLEMENTARES
      ])
    ].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }

  function calcularResumo(safeState) {
    let totalBlocos = 0;
    let concluidosBlocos = 0;
    let minutosPlanejados = 0;
    let minutosConcluidos = 0;

    DIAS_SEMANA.forEach((dia) => {
      blocosDoDia(safeState, dia.id).forEach((bloco) => {
        totalBlocos += 1;
        minutosPlanejados += Number(bloco.minutos) || 0;

        const chave = `${dia.id}:${bloco.id}`;

        if (safeState.cronogramaConcluido[chave]) {
          concluidosBlocos += 1;
          minutosConcluidos += Number(bloco.minutos) || 0;
        }
      });
    });

    return {
      totalBlocos,
      concluidosBlocos,
      minutosPlanejados,
      minutosConcluidos,
      pctSemana: totalBlocos
        ? Math.round((concluidosBlocos / totalBlocos) * 100)
        : 0
    };
  }

  function render(container, state) {
    if (!container) return;

    const safeState = garantirEstado(state);
    const concursos = obterConcursos();
    const opcoesDisciplina = obterDisciplinas();

    const focoAtual =
      concursos.find(
        (concurso) =>
          concurso.id === safeState.cronogramaConfig.focoPrincipalId
      ) ||
      concursos[0] ||
      null;

    const resumo = calcularResumo(safeState);

    const diasVisiveis = localUi.diaAtivo === "TODOS"
      ? DIAS_SEMANA
      : DIAS_SEMANA.filter(
          (dia) => dia.id === localUi.diaAtivo
        );

    container.innerHTML = `
      <div class="grid-kpi" style="margin-bottom:16px;">

        <div class="card card-pastel-mint">
          <div class="kpi-label">Progresso semanal</div>
          <div class="kpi-value">
            ${resumo.concluidosBlocos}/${resumo.totalBlocos}
            (${resumo.pctSemana}%)
          </div>
          <div class="progress-track">
            <div
              class="progress-fill"
              style="width:${resumo.pctSemana}%"
            ></div>
          </div>
        </div>

        <div class="card card-pastel-sky">
          <div class="kpi-label">Tempo concluído</div>
          <div class="kpi-value">
            ${resumo.minutosConcluidos} /
            ${resumo.minutosPlanejados} min
          </div>
        </div>

        <div class="card card-pastel-peach">
          <div class="kpi-label">Concurso em foco</div>
          <div
            class="kpi-value"
            style="font-size:1.1rem;"
          >
            ${escaparHTML(focoAtual ? focoAtual.orgao : "Geral")}
          </div>
        </div>

      </div>

      <article class="card" style="margin-bottom:16px;">

        <div
          class="toolbar"
          style="
            justify-content:space-between;
            align-items:center;
            flex-wrap:wrap;
            gap:10px;
          "
        >

          <div
            style="
              display:flex;
              gap:8px;
              flex-wrap:wrap;
              align-items:center;
            "
          >

            <label
              class="muted"
              for="cron-foco"
              style="font-weight:600;"
            >
              Foco da semana:
            </label>

            <select id="cron-foco">
              ${concursos.map((concurso) => `
                <option
                  value="${escaparHTML(concurso.id)}"
                  ${
                    concurso.id ===
                    safeState.cronogramaConfig.focoPrincipalId
                      ? "selected"
                      : ""
                  }
                >
                  ${escaparHTML(concurso.orgao)}
                  (${escaparHTML(concurso.janelaProva || "A confirmar")})
                </option>
              `).join("")}
            </select>

            <select
              id="cron-dia"
              aria-label="Filtrar dia da semana"
            >
              <option
                value="TODOS"
                ${localUi.diaAtivo === "TODOS" ? "selected" : ""}
              >
                Semana completa
              </option>

              ${DIAS_SEMANA.map((dia) => `
                <option
                  value="${dia.id}"
                  ${localUi.diaAtivo === dia.id ? "selected" : ""}
                >
                  ${dia.label}
                </option>
              `).join("")}
            </select>

          </div>

          <button
            class="btn btn-ghost btn-sm"
            id="cron-reset-checks"
            type="button"
          >
            Limpar marcações
          </button>

        </div>

        <div
          class="toolbar"
          style="margin-top:10px;flex-wrap:wrap;"
        >

          <select
            id="cron-add-dia"
            aria-label="Dia para novo bloco"
          >
            ${DIAS_SEMANA.map((dia) => `
              <option value="${dia.id}">
                ${dia.label}
              </option>
            `).join("")}
          </select>

          <select
            id="cron-add-disc"
            aria-label="Disciplina do bloco"
          >
            ${opcoesDisciplina.map((disciplina) => `
              <option
                value="${escaparHTML(disciplina)}"
                ${
                  disciplina === localUi.novoDisciplina
                    ? "selected"
                    : ""
                }
              >
                ${escaparHTML(disciplina)}
              </option>
            `).join("")}
          </select>

          <input
            id="cron-add-tipo"
            type="text"
            value="${escaparHTML(localUi.novoTipo)}"
            placeholder="Tipo de estudo"
            style="min-width:170px;"
          />

          <input
            id="cron-add-min"
            type="number"
            min="10"
            max="180"
            step="5"
            value="${localUi.novoMinutos}"
            style="width:90px;"
          />

          <button
            class="btn btn-mint btn-sm"
            id="cron-add-btn"
            type="button"
          >
            Adicionar bloco
          </button>

        </div>

        <p
          class="muted"
          style="font-size:0.84rem;margin:10px 0 0;"
        >
          A grade principal está organizada pelas disciplinas do edital
          do Cargo 402. Use os blocos personalizados para acrescentar
          conteúdos de outros concursos.
        </p>

      </article>

      <div
        class="schedule-grid"
        style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(270px,1fr));
          gap:14px;
        "
      >

        ${diasVisiveis.map((dia) => {
          const blocos = blocosDoDia(safeState, dia.id);

          const feitosDia = blocos.filter(
            (bloco) =>
              safeState.cronogramaConcluido[
                `${dia.id}:${bloco.id}`
              ]
          ).length;

          return `
            <article class="card">

              <div
                style="
                  display:flex;
                  justify-content:space-between;
                  align-items:center;
                  gap:8px;
                  margin-bottom:10px;
                "
              >
                <h2 style="margin:0;font-size:1.05rem;">
                  ${dia.label}
                </h2>

                <span class="pill pill-lavender">
                  ${feitosDia}/${blocos.length}
                </span>
              </div>

              <div style="display:grid;gap:8px;">

                ${blocos.map((bloco) => {
                  const chave = `${dia.id}:${bloco.id}`;
                  const checked = Boolean(
                    safeState.cronogramaConcluido[chave]
                  );

                  const ehExtra = String(bloco.id).startsWith("extra-");

                  return `
                    <div
                      style="
                        display:flex;
                        justify-content:space-between;
                        align-items:flex-start;
                        gap:8px;
                        padding:8px 10px;
                        border:1px solid var(--border-soft);
                        border-radius:var(--radius-sm);
                        background:var(--bg-canvas);
                      "
                    >

                      <label
                        style="
                          display:flex;
                          align-items:flex-start;
                          gap:8px;
                          cursor:pointer;
                          flex:1;
                        "
                      >

                        <input
                          type="checkbox"
                          data-cron-chave="${escaparHTML(chave)}"
                          ${checked ? "checked" : ""}
                          style="margin-top:3px;"
                        />

                        <span
                          style="
                            ${
                              checked
                                ? "text-decoration:line-through;opacity:0.65;"
                                : ""
                            }
                          "
                        >

                          <strong>
                            ${escaparHTML(bloco.disciplina)}
                          </strong>

                          <div
                            class="muted"
                            style="font-size:0.84rem;"
                          >
                            ${escaparHTML(bloco.tipo)}
                            · ${Number(bloco.minutos) || 0} min
                          </div>

                        </span>

                      </label>

                      ${
                        ehExtra
                          ? `
                            <button
                              class="btn btn-ghost btn-sm"
                              data-rem-dia="${dia.id}"
                              data-rem-id="${escaparHTML(bloco.id)}"
                              type="button"
                              title="Remover bloco"
                              aria-label="Remover bloco"
                            >
                              ×
                            </button>
                          `
                          : ""
                      }

                    </div>
                  `;
                }).join("")}

              </div>

            </article>
          `;
        }).join("")}

      </div>
    `;

    container.querySelector("#cron-foco")
      ?.addEventListener("change", (evento) => {
        safeState.cronogramaConfig.focoPrincipalId =
          evento.target.value;

        window.App?.saveState?.();
        render(container, safeState);
      });

    container.querySelector("#cron-dia")
      ?.addEventListener("change", (evento) => {
        localUi.diaAtivo = evento.target.value;
        render(container, safeState);
      });

    container.querySelector("#cron-reset-checks")
      ?.addEventListener("click", () => {
        safeState.cronogramaConcluido = {};

        window.App?.saveState?.();
        render(container, safeState);
      });

    container.querySelector("#cron-add-btn")
      ?.addEventListener("click", () => {
        const diaId =
          container.querySelector("#cron-add-dia")?.value || "seg";

        const disciplina =
          container.querySelector("#cron-add-disc")?.value ||
          "Revisão de Erros";

        const tipo = (
          container.querySelector("#cron-add-tipo")?.value ||
          "Estudo dirigido"
        ).trim();

        const minutosInformados = Number(
          container.querySelector("#cron-add-min")?.value
        );

        const minutos = Math.min(
          180,
          Math.max(10, minutosInformados || 30)
        );

        localUi.novoDisciplina = disciplina;
        localUi.novoTipo = tipo;
        localUi.novoMinutos = minutos;

        if (
          !Array.isArray(
            safeState.cronogramaConfig.blocosExtras[diaId]
          )
        ) {
          safeState.cronogramaConfig.blocosExtras[diaId] = [];
        }

        safeState.cronogramaConfig.blocosExtras[diaId].push({
          id: `extra-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          disciplina,
          tipo,
          minutos
        });

        window.App?.saveState?.();
        render(container, safeState);
      });

    container.querySelectorAll("[data-cron-chave]")
      .forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
          safeState.cronogramaConcluido[
            checkbox.dataset.cronChave
          ] = checkbox.checked;

          window.App?.saveState?.();
          render(container, safeState);
        });
      });

    container.querySelectorAll("[data-rem-id]")
      .forEach((botao) => {
        botao.addEventListener("click", () => {
          const diaId = botao.dataset.remDia;
          const blocoId = botao.dataset.remId;

          const lista =
            safeState.cronogramaConfig.blocosExtras[diaId] || [];

          safeState.cronogramaConfig.blocosExtras[diaId] =
            lista.filter((bloco) => bloco.id !== blocoId);

          delete safeState.cronogramaConcluido[
            `${diaId}:${blocoId}`
          ];

          window.App?.saveState?.();
          render(container, safeState);
        });
      });
  }

  window.ModuloCronograma = {
    render
  };

  window.renderCronograma = render;
})();
