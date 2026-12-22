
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

  const GRADE_BASE = {
    seg: [
      {
        id: "b1",
        disciplina: "Direito Administrativo",
        tipo: "Lei seca + questões",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Legislação (Licitações)",
        tipo: "Revisão ativa",
        minutos: 40
      }
    ],

    ter: [
      {
        id: "b1",
        disciplina: "Governança de TI",
        tipo: "ITIL 4 & COBIT",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Banco de Dados & SQL",
        tipo: "Prática de consultas",
        minutos: 40
      }
    ],

    qua: [
      {
        id: "b1",
        disciplina: "Legislação (LGPD)",
        tipo: "Princípios + questões",
        minutos: 45
      },
      {
        id: "b2",
        disciplina: "Raciocínio Lógico",
        tipo: "Equivalências e negações",
        minutos: 45
      }
    ],

    qui: [
      {
        id: "b1",
        disciplina: "Direito Constitucional",
        tipo: "Arts. 5º, 6º e 37",
        minutos: 50
      },
      {
        id: "b2",
        disciplina: "Segurança da Informação",
        tipo: "Controles e MFA",
        minutos: 40
      }
    ],

    sex: [
      {
        id: "b1",
        disciplina: "Gestão de Projetos",
        tipo: "EAP/WBS + revisão",
        minutos: 45
      },
      {
        id: "b2",
        disciplina: "Revisão de Erros",
        tipo: "Caderno do banco",
        minutos: 45
      }
    ],

    sab: [
      {
        id: "b1",
        disciplina: "Simulado Cronometrado",
        tipo: "10 a 20 questões",
        minutos: 60
      },
      {
        id: "b2",
        disciplina: "Flashcards",
        tipo: "Repetição espaçada",
        minutos: 30
      }
    ],

    dom: [
      {
        id: "b1",
        disciplina: "Aulas em atraso",
        tipo: "Fechamento da semana",
        minutos: 50
      }
    ]
  };

  const localUi = {
    diaAtivo: "TODOS",
    novoDisciplina: "Direito Administrativo",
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
        focoPrincipalId: "sp-aguas",
        metaMinutosDia: 90,
        blocosExtras: {}
      };
    }

    if (
      !safeState.cronogramaConfig.blocosExtras ||
      typeof safeState.cronogramaConfig.blocosExtras !== "object"
    ) {
      safeState.cronogramaConfig.blocosExtras = {};
    }

    if (
      !safeState.cronogramaConcluido ||
      typeof safeState.cronogramaConcluido !== "object"
    ) {
      safeState.cronogramaConcluido = {};
    }

    return safeState;
  }

  function salvarEstado() {
    window.App?.saveState?.();
  }

  function blocosDoDia(state, diaId) {
    const base = GRADE_BASE[diaId] || [];
    const extras =
      state.cronogramaConfig.blocosExtras[diaId] || [];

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

    const disciplinasBase = Object.values(GRADE_BASE)
      .flat()
      .map((bloco) => bloco.disciplina);

    return [
      ...new Set([
        ...disciplinasBase,
        ...disciplinasBanco,
        "Revisão de Erros",
        "Simulado Cronometrado",
        "Flashcards",
        "Aulas em atraso"
      ])
    ];
  }

  function calcularResumo(state) {
    let totalBlocos = 0;
    let concluidosBlocos = 0;
    let minutosPlanejados = 0;
    let minutosConcluidos = 0;

    DIAS_SEMANA.forEach((dia) => {
      blocosDoDia(state, dia.id).forEach((bloco) => {
        totalBlocos++;

        const minutos = Number(bloco.minutos) || 0;
        minutosPlanejados += minutos;

        const chave = `${dia.id}:${bloco.id}`;

        if (state.cronogramaConcluido[chave]) {
          concluidosBlocos++;
          minutosConcluidos += minutos;
        }
      });
    });

    const percentual = totalBlocos
      ? Math.round((concluidosBlocos / totalBlocos) * 100)
      : 0;

    return {
      totalBlocos,
      concluidosBlocos,
      minutosPlanejados,
      minutosConcluidos,
      percentual
    };
  }

  function render(container, state) {
    if (!container) return;

    const safeState = garantirEstado(state);
    const concursos = obterConcursos();
    const disciplinas = obterDisciplinas();

    const focoAtual = concursos.find(
      (concurso) =>
        concurso.id === safeState.cronogramaConfig.focoPrincipalId
    ) || concursos[0] || null;

    if (
      focoAtual &&
      !concursos.some(
        (concurso) =>
          concurso.id === safeState.cronogramaConfig.focoPrincipalId
      )
    ) {
      safeState.cronogramaConfig.focoPrincipalId = focoAtual.id;
    }

    const resumo = calcularResumo(safeState);

    const diasVisiveis = localUi.diaAtivo === "TODOS"
      ? DIAS_SEMANA
      : DIAS_SEMANA.filter(
          (dia) => dia.id === localUi.diaAtivo
        );

    container.innerHTML = `
      <!-- INDICADORES -->
      <div class="grid-kpi" style="margin-bottom:16px;">

        <div class="card card-pastel-mint">
          <div class="kpi-label">Progresso semanal</div>

          <div class="kpi-value">
            ${resumo.concluidosBlocos}/${resumo.totalBlocos}
            (${resumo.percentual}%)
          </div>

          <div class="progress-track">
            <div
              class="progress-fill"
              style="width:${resumo.percentual}%"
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
            ${focoAtual
              ? escaparHTML(focoAtual.orgao)
              : "Geral"}
          </div>
        </div>

      </div>

      <!-- CONFIGURAÇÕES -->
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
              ${
                concursos.length
                  ? concursos.map((concurso) => `
                    <option
                      value="${escaparHTML(concurso.id)}"
                      ${
                        focoAtual &&
                        concurso.id === focoAtual.id
                          ? "selected"
                          : ""
                      }
                    >
                      ${escaparHTML(concurso.orgao)}
                    </option>
                  `).join("")
                  : `<option value="">Nenhum concurso cadastrado</option>`
              }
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

        <!-- ADICIONAR BLOCO -->
        <div
          class="toolbar"
          style="margin-top:12px;flex-wrap:wrap;"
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
            ${disciplinas.map((disciplina) => `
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
            maxlength="100"
            style="min-width:170px;"
          />

          <input
            id="cron-add-min"
            type="number"
            min="10"
            max="180"
            step="5"
            value="${localUi.novoMinutos}"
            aria-label="Duração em minutos"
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

      </article>

      <!-- GRADE SEMANAL -->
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

          const minutosDia = blocos.reduce(
            (total, bloco) =>
              total + (Number(bloco.minutos) || 0),
            0
          );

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

                <div>
                  <h2
                    style="margin:0;font-size:1.05rem;"
                  >
                    ${dia.label}
                  </h2>

                  <span class="muted" style="font-size:0.82rem;">
                    ${minutosDia} minutos planejados
                  </span>
                </div>

                <span class="pill pill-lavender">
                  ${feitosDia}/${blocos.length}
                </span>

              </div>

              <div style="display:grid;gap:8px;">

                ${
                  blocos.length
                    ? blocos.map((bloco) => {
                      const chave = `${dia.id}:${bloco.id}`;
                      const checked = Boolean(
                        safeState.cronogramaConcluido[chave]
                      );

                      const ehExtra = String(
                        bloco.id
                      ).startsWith("extra-");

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
                              data-cron-dia="${dia.id}"
                              data-cron-id="${escaparHTML(bloco.id)}"
                              ${checked ? "checked" : ""}
                              style="margin-top:3px;"
                            />

                            <span
                              style="${
                                checked
                                  ? "text-decoration:line-through;opacity:0.65;"
                                  : ""
                              }"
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
                    }).join("")
                    : `
                      <p class="muted">
                        Nenhum bloco de estudo neste dia.
                      </p>
                    `
                }

              </div>

            </article>
          `;
        }).join("")}

      </div>
    `;

    // ALTERAR CONCURSO EM FOCO
    container.querySelector("#cron-foco")
      ?.addEventListener("change", (evento) => {
        safeState.cronogramaConfig.focoPrincipalId =
          evento.target.value;

        salvarEstado();
        render(container, safeState);
      });

    // FILTRAR DIA
    container.querySelector("#cron-dia")
      ?.addEventListener("change", (evento) => {
        localUi.diaAtivo = evento.target.value;
        render(container, safeState);
      });

    // LIMPAR MARCAÇÕES
    container.querySelector("#cron-reset-checks")
      ?.addEventListener("click", () => {
        const confirmar = window.confirm(
          "Deseja limpar todas as marcações de conclusão da semana?"
        );

        if (!confirmar) return;

        safeState.cronogramaConcluido = {};

        salvarEstado();
        render(container, safeState);
      });

    // ADICIONAR BLOCO
    container.querySelector("#cron-add-btn")
      ?.addEventListener("click", () => {
        const diaId =
          container.querySelector("#cron-add-dia")?.value || "seg";

        const disciplina =
          container.querySelector("#cron-add-disc")?.value || "Revisão";

        const tipo = (
          container.querySelector("#cron-add-tipo")?.value || ""
        ).trim();

        const campoMinutos =
          container.querySelector("#cron-add-min");

        const minutos = Number(campoMinutos?.value);

        if (!tipo) {
          window.alert("Informe o tipo de estudo.");
          return;
        }

        if (
          !Number.isFinite(minutos) ||
          minutos < 10 ||
          minutos > 180
        ) {
          window.alert(
            "Informe uma duração entre 10 e 180 minutos."
          );
          return;
        }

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
          id: `extra-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          disciplina,
          tipo,
          minutos
        });

        salvarEstado();
        render(container, safeState);
      });

    // MARCAR BLOCO COMO CONCLUÍDO
    container.querySelectorAll("[data-cron-id]")
      .forEach((checkbox) => {
        checkbox.addEventListener("change", () => {
          const diaId = checkbox.dataset.cronDia;
          const blocoId = checkbox.dataset.cronId;
          const chave = `${diaId}:${blocoId}`;

          safeState.cronogramaConcluido[chave] =
            checkbox.checked;

          salvarEstado();
          render(container, safeState);
        });
      });

    // REMOVER BLOCO EXTRA
    container.querySelectorAll("[data-rem-id]")
      .forEach((botao) => {
        botao.addEventListener("click", () => {
          const diaId = botao.dataset.remDia;
          const blocoId = botao.dataset.remId;

          const lista =
            safeState.cronogramaConfig.blocosExtras[diaId] || [];

          safeState.cronogramaConfig.blocosExtras[diaId] =
            lista.filter((bloco) => bloco.id !== blocoId);

          const chave = `${diaId}:${blocoId}`;

          delete safeState.cronogramaConcluido[chave];

          salvarEstado();
          render(container, safeState);
        });
      });
  }

  window.ModuloCronograma = {
    render
  };

  window.renderCronograma = render;

})();
