
(function () {
  "use strict";

  const STORAGE_KEY = "estudei_concurso_state_v1";

  const CONCURSOS_PERMITIDOS = new Set([
    "saude-fns",
    "sp-aguas",
    "trt4",
    "cetesb",
    "trf3"
  ]);

  const ABAS = [
    { id: "dashboard", label: "Painel" },
    { id: "concursos", label: "Concursos" },
    { id: "questoes", label: "Questões" },
    { id: "cronograma", label: "Cronograma" },
    { id: "simulados", label: "Simulados" },
    { id: "flashcards", label: "Flashcards" },
    { id: "pomodoro", label: "Pomodoro" },
    { id: "biblioteca", label: "Biblioteca" }
  ];

  function criarEstadoPadrao() {
    return {
      abaAtiva: "dashboard",
      respostas: {},
      respostasBanco: {},
      filtroQuestoesConcurso: null,
      cronogramaConfig: {
        focoPrincipalId: "saude-fns",
        metaMinutosDia: 90,
        blocosExtras: {},
        versaoGrade: 3
      },
      cronogramaConcluido: {},
      aulasConcluidas: {},
      flashcardsRevisados: {},
      pomodoro: {
        minutosFoco: 25,
        minutosPausa: 5,
        ciclosConcluidos: 0
      }
    };
  }

  function carregarEstado() {
    const padrao = criarEstadoPadrao();

    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      if (!bruto) return padrao;

      const salvo = JSON.parse(bruto);
      if (!salvo || typeof salvo !== "object") return padrao;

      const focoSalvo = salvo.cronogramaConfig?.focoPrincipalId;
      const focoValido = CONCURSOS_PERMITIDOS.has(focoSalvo)
        ? focoSalvo
        : "saude-fns";

      const filtroValido = CONCURSOS_PERMITIDOS.has(
        salvo.filtroQuestoesConcurso
      )
        ? salvo.filtroQuestoesConcurso
        : null;

      return {
        ...padrao,
        ...salvo,

        abaAtiva: ABAS.some(
          aba => aba.id === salvo.abaAtiva
        )
          ? salvo.abaAtiva
          : "dashboard",

        filtroQuestoesConcurso: filtroValido,

        respostas: {
          ...(salvo.respostas || {})
        },

        respostasBanco: {
          ...(salvo.respostas || {}),
          ...(salvo.respostasBanco || {})
        },

        cronogramaConfig: {
          ...padrao.cronogramaConfig,
          ...(salvo.cronogramaConfig || {}),
          focoPrincipalId: focoValido,
          blocosExtras:
            salvo.cronogramaConfig?.blocosExtras &&
            typeof salvo.cronogramaConfig.blocosExtras === "object"
              ? salvo.cronogramaConfig.blocosExtras
              : {}
        },

        cronogramaConcluido:
          salvo.cronogramaConcluido &&
          typeof salvo.cronogramaConcluido === "object"
            ? salvo.cronogramaConcluido
            : {},

        aulasConcluidas:
          salvo.aulasConcluidas &&
          typeof salvo.aulasConcluidas === "object"
            ? salvo.aulasConcluidas
            : {},

        flashcardsRevisados:
          salvo.flashcardsRevisados &&
          typeof salvo.flashcardsRevisados === "object"
            ? salvo.flashcardsRevisados
            : {},

        pomodoro: {
          ...padrao.pomodoro,
          ...(salvo.pomodoro || {})
        }
      };
    } catch (erro) {
      console.error(
        "Erro ao carregar os dados salvos:",
        erro
      );
      return padrao;
    }
  }

  const state = carregarEstado();

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
      );
      return true;
    } catch (erro) {
      console.error("Erro ao salvar os dados:", erro);
      return false;
    }
  }

  function esc(valor) {
    return String(valor ?? "").replace(
      /[&<>"']/g,
      caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[caractere]
    );
  }

  function obterConcursos() {
    const lista = Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];

    return lista.filter(
      concurso =>
        concurso &&
        CONCURSOS_PERMITIDOS.has(concurso.id)
    );
  }

  function obterBancoQuestoes() {
    return Array.isArray(window.BANCO_QUESTOES)
      ? window.BANCO_QUESTOES
      : [];
  }

  function obterMapaRespostas() {
    return {
      ...(state.respostas || {}),
      ...(state.respostasBanco || {})
    };
  }

  function calcularEstatisticasQuestoes() {
    const banco = obterBancoQuestoes();
    const mapa = obterMapaRespostas();

    let respondidas = 0;
    let corretas = 0;

    banco.forEach(questao => {
      const registro = mapa[questao.id];

      if (registro === undefined || registro === null) {
        return;
      }

      let respostaCorreta = false;
      let respostaValida = false;

      if (typeof registro === "number") {
        respostaValida = true;
        respostaCorreta = registro === questao.correta;
      } else if (
        typeof registro === "object" &&
        typeof registro.escolhida === "number"
      ) {
        respostaValida = true;

        respostaCorreta =
          typeof registro.correta === "boolean"
            ? registro.correta
            : registro.escolhida === questao.correta;
      }

      if (respostaValida) {
        respondidas++;

        if (respostaCorreta) {
          corretas++;
        }
      }
    });

    return {
      total: banco.length,
      respondidas,
      corretas,
      incorretas: respondidas - corretas,
      aproveitamento: respondidas
        ? Math.round((corretas / respondidas) * 100)
        : 0
    };
  }

  function renderDashboard(container) {
    const concursos = obterConcursos();
    const stats = calcularEstatisticasQuestoes();

    const foco =
      concursos.find(
        concurso =>
          concurso.id === state.cronogramaConfig.focoPrincipalId
      ) ||
      concursos[0] ||
      null;

    container.innerHTML = `
      <section class="card" style="margin-bottom:16px;">
        <h2>Estudei Concurso</h2>

        <p class="muted">
          Foco principal: Ministério da Saúde / Fundo Nacional de Saúde,
          PSS 001/2026 — Cargo 402.
          Prova prevista para 17/01/2027.
        </p>

        <p class="muted">
          Acompanhe seus estudos, resolva questões,
          revise conteúdos e monitore seu progresso.
        </p>
      </section>

      <div class="grid-kpi" style="margin-bottom:16px;">

        <div class="card card-pastel-mint">
          <div class="kpi-label">Questões respondidas</div>
          <div class="kpi-value">
            ${stats.respondidas} / ${stats.total}
          </div>
        </div>

        <div class="card card-pastel-sky">
          <div class="kpi-label">Aproveitamento</div>
          <div class="kpi-value">
            ${stats.aproveitamento}%
          </div>
        </div>

        <div class="card card-pastel-peach">
          <div class="kpi-label">Concurso em foco</div>
          <div class="kpi-value" style="font-size:1.05rem;">
            ${esc(foco ? foco.sigla || foco.orgao : "MS / FNS")}
          </div>
        </div>

      </div>

      <section class="card">

        <h3 style="margin-top:0;">
          Resumo do desempenho
        </h3>

        <div style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(130px,1fr));
          gap:12px;
        ">

          <div>
            <div class="kpi-label">Total de questões</div>
            <strong>${stats.total}</strong>
          </div>

          <div>
            <div class="kpi-label">Corretas</div>
            <strong>${stats.corretas}</strong>
          </div>

          <div>
            <div class="kpi-label">Incorretas</div>
            <strong>${stats.incorretas}</strong>
          </div>

        </div>
      </section>

      <section class="card" style="margin-top:16px;">

        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:10px;
          flex-wrap:wrap;
        ">

          <h3 style="margin:0;">
            Concursos acompanhados
          </h3>

          <button
            type="button"
            class="btn btn-mint btn-sm"
            id="dashboard-ver-concursos"
          >
            Ver concursos
          </button>

        </div>

        <div style="display:grid;gap:10px;margin-top:14px;">

          ${
            concursos.length
              ? concursos.map(concurso => `
                <div style="
                  padding:10px 12px;
                  border:1px solid var(--border-soft);
                  border-radius:var(--radius-sm);
                ">

                  <strong>${esc(concurso.orgao)}</strong>

                  <div class="muted" style="font-size:0.88rem;">
                    ${esc(concurso.cargo || "")}
                    ${
                      concurso.janelaProva
                        ? ` · Prova prevista: ${esc(concurso.janelaProva)}`
                        : ""
                    }
                  </div>

                </div>
              `).join("")
              : `
                <p class="muted">
                  Nenhum concurso cadastrado.
                  Verifique o arquivo de dados dos concursos.
                </p>
              `
          }

        </div>
      </section>
    `;

    container
      .querySelector("#dashboard-ver-concursos")
      ?.addEventListener("click", () => {
        setTab("concursos");
      });
  }

  function renderSecaoSimples(container, titulo, descricao) {
    container.innerHTML = `
      <section class="card">
        <h2>${esc(titulo)}</h2>
        <p class="muted">${esc(descricao)}</p>
      </section>
    `;
  }

  function renderConcursos(container) {
    const modulo = window.ModuloConcursos;

    if (typeof modulo?.render === "function") {
      modulo.render(container, state);
      return;
    }

    renderSecaoSimples(
      container,
      "Concursos",
      "O módulo de concursos não foi carregado."
    );
  }

  function renderQuestoes(container) {
    const modulo =
      window.ModuloQuestoes || {
        render: window.renderBancoQuestoes
      };

    if (typeof modulo.render === "function") {
      modulo.render(container, state);
      return;
    }

    renderSecaoSimples(
      container,
      "Questões",
      "O módulo de questões não foi carregado."
    );
  }

  function renderCronograma(container) {
    const modulo =
      window.ModuloCronograma || {
        render: window.renderCronograma
      };

    if (typeof modulo.render === "function") {
      modulo.render(container, state);
      return;
    }

    renderSecaoSimples(
      container,
      "Cronograma",
      "O módulo de cronograma não foi carregado."
    );
  }

  function renderApp() {
    const navEl = document.querySelector("#app-nav");
    const mainEl = document.querySelector("#app-view");

    if (!navEl || !mainEl) {
      console.error(
        "Estudei Concurso: não foram encontrados #app-nav ou #app-view."
      );
      return;
    }

    navEl.innerHTML = ABAS.map(aba => `
      <button
        type="button"
        class="btn btn-sm ${
          state.abaAtiva === aba.id
            ? "btn-mint"
            : "btn-ghost"
        }"
        data-aba="${aba.id}"
        aria-current="${
          state.abaAtiva === aba.id
            ? "page"
            : "false"
        }"
      >
        ${esc(aba.label)}
      </button>
    `).join("");

    switch (state.abaAtiva) {
      case "concursos":
        renderConcursos(mainEl);
        break;

      case "questoes":
        renderQuestoes(mainEl);
        break;

      case "cronograma":
        renderCronograma(mainEl);
        break;

      case "simulados":
        if (typeof window.ModuloSimulados?.render === "function") {
          window.ModuloSimulados.render(mainEl, state);
        } else {
          renderSecaoSimples(
            mainEl,
            "Simulados",
            "Use o banco de questões para treinar por disciplina ou montar seu simulado."
          );
        }
        break;

      case "flashcards":
        if (typeof window.ModuloFlashcards?.render === "function") {
          window.ModuloFlashcards.render(mainEl, state);
        } else {
          renderSecaoSimples(
            mainEl,
            "Flashcards",
            "Área de revisão espaçada dos conteúdos estudados."
          );
        }
        break;

      case "pomodoro":
        if (typeof window.ModuloPomodoro?.render === "function") {
          window.ModuloPomodoro.render(mainEl, state);
        } else {
          renderSecaoSimples(
            mainEl,
            "Pomodoro",
            "Organize seus ciclos de foco e pausas."
          );
        }
        break;

      case "biblioteca":
        if (typeof window.ModuloBiblioteca?.render === "function") {
          window.ModuloBiblioteca.render(mainEl, state);
        } else {
          renderSecaoSimples(
            mainEl,
            "Biblioteca",
            "Materiais de apoio, apostilas e legislação."
          );
        }
        break;

      case "dashboard":
      default:
        state.abaAtiva = "dashboard";
        renderDashboard(mainEl);
        break;
    }

    saveState();
  }

  function setTab(abaId) {
    if (!ABAS.some(aba => aba.id === abaId)) {
      console.warn("Aba não encontrada:", abaId);
      return;
    }

    state.abaAtiva = abaId;
    saveState();
    renderApp();
  }

  // Delegação de eventos: mantém os cliques funcionando
  // mesmo depois que o menu é reconstruído.
  function configurarNavegacao() {
    const navEl = document.querySelector("#app-nav");

    if (!navEl || navEl.dataset.navegacaoConfigurada === "true") {
      return;
    }

    navEl.dataset.navegacaoConfigurada = "true";

    navEl.addEventListener("click", evento => {
      const botao = evento.target.closest("[data-aba]");

      if (!botao || !navEl.contains(botao)) {
        return;
      }

      evento.preventDefault();
      setTab(botao.dataset.aba);
    });
  }

  window.addEventListener("estudei:filtrar-questoes", evento => {
    const concursoId = evento?.detail?.concursoId;

    if (
      concursoId &&
      CONCURSOS_PERMITIDOS.has(concursoId)
    ) {
      state.filtroQuestoesConcurso = concursoId;
      saveState();
    }
  });

  window.App = {
    state,
    saveState,
    setTab,
    render: renderApp
  };

  function iniciarAplicacao() {
    configurarNavegacao();
    renderApp();
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      iniciarAplicacao,
      { once: true }
    );
  } else {
    iniciarAplicacao();
  }

})();
