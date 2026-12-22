
(function () {
  const MODOS = {
    foco: {
      id: "foco",
      label: "Foco",
      padraoMin: 25,
      pill: "pill-mint"
    },
    curta: {
      id: "curta",
      label: "Pausa curta",
      padraoMin: 5,
      pill: "pill-sky"
    },
    longa: {
      id: "longa",
      label: "Pausa longa",
      padraoMin: 15,
      pill: "pill-lavender"
    }
  };

  const sessao = {
    modo: "foco",
    minutosConfig: {
      foco: 25,
      curta: 5,
      longa: 15
    },
    segundosRestantes: 25 * 60,
    rodando: false,
    intervalId: null,
    concursoId: "sp-aguas",
    disciplina: "Direito Administrativo",
    containerRef: null,
    stateRef: null
  };

  function garantirEstado(state) {
    const safeState = state || window.App?.state || {};

    if (typeof safeState.minutosFoco !== "number") {
      safeState.minutosFoco = 0;
    }

    if (typeof safeState.pomodoroCiclos !== "number") {
      safeState.pomodoroCiclos = 0;
    }

    if (!Array.isArray(safeState.pomodoroHistorico)) {
      safeState.pomodoroHistorico = [];
    }

    return safeState;
  }

  function formatarTempo(seg) {
    const s = Math.max(0, Number(seg) || 0);
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");

    return `${mm}:${ss}`;
  }

  function pararIntervalo() {
    if (sessao.intervalId) {
      clearInterval(sessao.intervalId);
      sessao.intervalId = null;
    }

    sessao.rodando = false;
  }

  function atualizarDisplayApenas() {
    if (!sessao.containerRef) return;

    const el = sessao.containerRef.querySelector("#pomo-display");

    if (el) {
      el.textContent = formatarTempo(sessao.segundosRestantes);
    }
  }

  function registrarConclusao(safeState, container) {
    const minutosFeitos = Math.max(
      1,
      Number(sessao.minutosConfig[sessao.modo]) || 25
    );

    const concursos = Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];

    const concursoAtivo =
      concursos.find((c) => c.id === sessao.concursoId) || null;

    if (sessao.modo === "foco") {
      safeState.minutosFoco =
        (safeState.minutosFoco || 0) + minutosFeitos;

      safeState.pomodoroCiclos =
        (safeState.pomodoroCiclos || 0) + 1;
    }

    safeState.pomodoroHistorico.unshift({
      id: `pomo-${Date.now()}`,
      data: new Date().toLocaleString("pt-BR"),
      modo: MODOS[sessao.modo].label,
      minutos: minutosFeitos,
      concurso: concursoAtivo
        ? concursoAtivo.orgao
        : "Geral",
      disciplina: sessao.disciplina || "Geral"
    });

    safeState.pomodoroHistorico =
      safeState.pomodoroHistorico.slice(0, 25);

    window.App?.saveState?.();

    // Alterna automaticamente entre foco e pausa.
    if (sessao.modo === "foco") {
      const proximoModo =
        safeState.pomodoroCiclos % 4 === 0
          ? "longa"
          : "curta";

      sessao.modo = proximoModo;
    } else {
      sessao.modo = "foco";
    }

    sessao.segundosRestantes =
      sessao.minutosConfig[sessao.modo] * 60;

    if (container) {
      render(container, safeState);
    }
  }

  function iniciar(container, safeState) {
    pararIntervalo();

    sessao.rodando = true;
    sessao.containerRef = container;
    sessao.stateRef = safeState;

    sessao.intervalId = setInterval(() => {
      sessao.segundosRestantes -= 1;

      if (sessao.segundosRestantes <= 0) {
        pararIntervalo();
        registrarConclusao(safeState, container);
        return;
      }

      atualizarDisplayApenas();
    }, 1000);

    render(container, safeState);
  }

  function render(container, state) {
    if (!container) return;

    const safeState = garantirEstado(state);

    sessao.containerRef = container;
    sessao.stateRef = safeState;

    const concursos = Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];

    const banco = Array.isArray(window.BANCO_QUESTOES)
      ? window.BANCO_QUESTOES
      : [];

    const disciplinas = [
      ...new Set(banco.map((q) => q.disciplina).filter(Boolean))
    ];

    const opcoesDisciplina = disciplinas.length
      ? disciplinas
      : [
          "Direito Administrativo",
          "Direito Constitucional",
          "Governança de TI",
          "Banco de Dados & SQL",
          "Legislação (LGPD)",
          "Legislação (Licitações)",
          "Raciocínio Lógico"
        ];

    const modoAtual = MODOS[sessao.modo] || MODOS.foco;

    const totalSegModo = Math.max(
      1,
      sessao.minutosConfig[sessao.modo] * 60
    );

    const pctRestante = Math.max(
      0,
      Math.min(
        100,
        Math.round(
          (sessao.segundosRestantes / totalSegModo) * 100
        )
      )
    );

    container.innerHTML = `
      <div class="grid-kpi" style="margin-bottom:16px;">

        <div class="card card-pastel-mint">
          <div class="kpi-label">Ciclos de foco</div>
          <div class="kpi-value">
            ${safeState.pomodoroCiclos || 0}
          </div>
        </div>

        <div class="card card-pastel-sky">
          <div class="kpi-label">Minutos acumulados</div>
          <div class="kpi-value">
            ${safeState.minutosFoco || 0} min
          </div>
        </div>

        <div class="card card-pastel-peach">
          <div class="kpi-label">Modo atual</div>
          <div class="kpi-value" style="font-size:1.25rem;">
            ${modoAtual.label}
          </div>
        </div>

      </div>

      <article class="card" style="margin-bottom:16px;text-align:center;">

        <div class="toolbar"
          style="justify-content:center;margin-bottom:12px;">

          ${Object.values(MODOS).map((m) => `
            <button
              class="btn ${
                m.id === sessao.modo
                  ? "btn-mint"
                  : "btn-ghost"
              } btn-sm"
              data-modo="${m.id}"
              type="button">

              ${m.label} (${sessao.minutosConfig[m.id]}m)

            </button>
          `).join("")}

        </div>

        <div
          id="pomo-display"
          style="
            font-size:clamp(2.8rem,8vw,4.4rem);
            font-weight:800;
            letter-spacing:0.04em;
            margin:6px 0 12px;
          ">

          ${formatarTempo(sessao.segundosRestantes)}

        </div>

        <div class="progress-track"
          style="max-width:420px;margin:0 auto 16px;">

          <div
            class="progress-fill"
            style="width:${pctRestante}%">
          </div>

        </div>

        <div class="toolbar"
          style="justify-content:center;margin-bottom:14px;">

          <select id="pomo-concurso"
            aria-label="Concurso do Pomodoro">

            ${concursos.map((c) => `
              <option
                value="${c.id}"
                ${c.id === sessao.concursoId ? "selected" : ""}>

                ${c.orgao}

              </option>
            `).join("")}

          </select>

          <select id="pomo-disc"
            aria-label="Disciplina do Pomodoro">

            ${opcoesDisciplina.map((d) => `
              <option
                value="${d}"
                ${d === sessao.disciplina ? "selected" : ""}>

                ${d}

              </option>
            `).join("")}

          </select>

        </div>

        <div style="
          display:flex;
          gap:8px;
          justify-content:center;
          flex-wrap:wrap;
          margin-bottom:14px;
        ">

          ${
            !sessao.rodando
              ? `
                <button
                  class="btn btn-mint"
                  id="pomo-start"
                  type="button">
                  Iniciar
                </button>
              `
              : `
                <button
                  class="btn btn-ghost"
                  id="pomo-pause"
                  type="button">
                  Pausar
                </button>
              `
          }

          <button
            class="btn btn-ghost"
            id="pomo-reset"
            type="button">
            Resetar
          </button>

          <button
            class="btn btn-ghost"
            id="pomo-done"
            type="button">
            Concluir ciclo agora
          </button>

        </div>

        <div style="
          display:flex;
          gap:10px;
          justify-content:center;
          flex-wrap:wrap;
          font-size:0.88rem;
        ">

          <label class="muted">
            Foco (min):
            <input
              id="cfg-foco"
              type="number"
              min="1"
              max="120"
              value="${sessao.minutosConfig.foco}"
              style="width:68px;margin-left:4px;"
            />
          </label>

          <label class="muted">
            Curta (min):
            <input
              id="cfg-curta"
              type="number"
              min="1"
              max="60"
              value="${sessao.minutosConfig.curta}"
              style="width:68px;margin-left:4px;"
            />
          </label>

          <label class="muted">
            Longa (min):
            <input
              id="cfg-longa"
              type="number"
              min="1"
              max="90"
              value="${sessao.minutosConfig.longa}"
              style="width:68px;margin-left:4px;"
            />
          </label>

        </div>

      </article>

      <article class="card">

        <h2 style="margin:0 0 10px;font-size:1.1rem;">
          Histórico de sessões (${safeState.pomodoroHistorico.length})
        </h2>

        ${
          safeState.pomodoroHistorico.length
            ? `
              <div style="display:grid;gap:8px;">

                ${safeState.pomodoroHistorico.map((h) => `
                  <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    gap:12px;
                    padding:10px 12px;
                    border:1px solid var(--border-soft);
                    border-radius:var(--radius-sm);
                    background:var(--bg-canvas);
                    flex-wrap:wrap;
                  ">

                    <div>
                      <strong>
                        ${h.concurso} · ${h.disciplina}
                      </strong>

                      <div class="muted" style="font-size:0.85rem;">
                        ${h.data}
                      </div>
                    </div>

                    <div style="
                      display:flex;
                      gap:6px;
                      flex-wrap:wrap;
                    ">

                      <span class="pill pill-lavender">
                        ${h.modo}
                      </span>

                      <span class="pill pill-mint">
                        ${h.minutos} min
                      </span>

                    </div>

                  </div>
                `).join("")}

              </div>
            `
            : `
              <p class="muted" style="margin:0;">
                Nenhuma sessão registrada ainda.
              </p>
            `
        }

      </article>
    `;

    // Seleção de modo.
    container.querySelectorAll("[data-modo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pararIntervalo();

        sessao.modo = btn.dataset.modo;

        sessao.segundosRestantes =
          sessao.minutosConfig[sessao.modo] * 60;

        render(container, safeState);
      });
    });

    // Seleção de concurso.
    container.querySelector("#pomo-concurso")
      ?.addEventListener("change", (e) => {
        sessao.concursoId = e.target.value;
      });

    // Seleção de disciplina.
    container.querySelector("#pomo-disc")
      ?.addEventListener("change", (e) => {
        sessao.disciplina = e.target.value;
      });

    // Iniciar.
    container.querySelector("#pomo-start")
      ?.addEventListener("click", () => {
        iniciar(container, safeState);
      });

    // Pausar.
    container.querySelector("#pomo-pause")
      ?.addEventListener("click", () => {
        pararIntervalo();
        render(container, safeState);
      });

    // Resetar.
    container.querySelector("#pomo-reset")
      ?.addEventListener("click", () => {
        pararIntervalo();

        sessao.segundosRestantes =
          sessao.minutosConfig[sessao.modo] * 60;

        render(container, safeState);
      });

    // Concluir ciclo manualmente.
    container.querySelector("#pomo-done")
      ?.addEventListener("click", () => {
        pararIntervalo();
        registrarConclusao(safeState, container);
      });

    // Configurar duração dos modos.
    const atualizarCfg = (campo, inputId) => {
      container.querySelector(inputId)
        ?.addEventListener("change", (e) => {

          const limites = {
            foco: 120,
            curta: 60,
            longa: 90
          };

          const val = Math.max(
            1,
            Math.min(
              limites[campo],
              Number(e.target.value) || MODOS[campo].padraoMin
            )
          );

          sessao.minutosConfig[campo] = val;

          if (
            !sessao.rodando &&
            sessao.modo === campo
          ) {
            sessao.segundosRestantes = val * 60;
          }

          render(container, safeState);
        });
    };

    atualizarCfg("foco", "#cfg-foco");
    atualizarCfg("curta", "#cfg-curta");
    atualizarCfg("longa", "#cfg-longa");
  }

  window.ModuloPomodoro = { render };
  window.renderPomodoro = render;

})();
