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

  const DEFAULT_STATE = {
    abaAtiva: "progresso",
    focoPrincipalId: "saude-fns",
    respostas: {},
    respostasBanco: {},
    filtroQuestoesConcurso: null,
    simulados: [],
    simuladosHistorico: [],
    pomodoros: 0,
    minutosFoco: 0,
    diasAtivos: [],
    cronograma: {
      Segunda: [{ titulo: "Legislacao do SUS - Leis 8.080 e 8.142", feito: false }],
      Terca: [{ titulo: "Direito Constitucional - Art. 5o, 6o e 198", feito: false }],
      Quarta: [{ titulo: "Direito Administrativo - Atos e Controle", feito: false }],
      Quinta: [{ titulo: "Raciocinio Logico - Equivalencias e Negacao", feito: false }],
      Sexta: [{ titulo: "Lingua Portuguesa - Revisao de Flashcards", feito: false }],
      Sabado: [{ titulo: "Simulado Cargo 402 - Pratica Complementar", feito: false }]
    },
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

  const VIEW_META = {
    progresso: {
      title: "Progresso",
      subtitle: "Visao geral do desempenho, concursos-alvo e metas semanais."
    },
    questoes: {
      title: "Questoes",
      subtitle: "Resolva questoes filtradas por disciplina e confira comentarios."
    },
    simulados: {
      title: "Simulados",
      subtitle: "Treino por concurso e disciplina com nota, correcao e historico."
    },
    cronograma: {
      title: "Cronograma",
      subtitle: "Organize blocos semanais e marque o que ja concluiu."
    },
    flashcards: {
      title: "Flashcards",
      subtitle: "Memorizacao ativa com virada de cartao e dificuldade."
    },
    pomodoro: {
      title: "Pomodoro",
      subtitle: "Ciclos de foco com registro automatico no seu progresso."
    }
  };

  function localDateKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  }

  function cloneDefaultState() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function isPlainObject(valor) {
    return Boolean(valor) && typeof valor === "object" && !Array.isArray(valor);
  }

  function normalizarEstado(raw) {
    const base = cloneDefaultState();
    const parsed = isPlainObject(raw) ? raw : {};

    const focoCandidato =
      parsed.focoPrincipalId ||
      parsed.cronogramaConfig?.focoPrincipalId ||
      "saude-fns";
    const focoValido = CONCURSOS_PERMITIDOS.has(focoCandidato)
      ? focoCandidato
      : "saude-fns";

    const filtroValido = CONCURSOS_PERMITIDOS.has(parsed.filtroQuestoesConcurso)
      ? parsed.filtroQuestoesConcurso
      : null;

    const respostasMescladas = {
      ...(isPlainObject(parsed.respostas) ? parsed.respostas : {}),
      ...(isPlainObject(parsed.respostasBanco) ? parsed.respostasBanco : {})
    };

    const cronogramaMesclado = {
      ...base.cronograma,
      ...(isPlainObject(parsed.cronograma) ? parsed.cronograma : {})
    };

    const cronogramaConfig = {
      ...base.cronogramaConfig,
      ...(isPlainObject(parsed.cronogramaConfig) ? parsed.cronogramaConfig : {}),
      focoPrincipalId: focoValido,
      versaoGrade: Math.max(3, Number(parsed.cronogramaConfig?.versaoGrade || 3)),
      blocosExtras: isPlainObject(parsed.cronogramaConfig?.blocosExtras)
        ? parsed.cronogramaConfig.blocosExtras
        : {}
    };

    const pomodoroEstado = {
      ...base.pomodoro,
      ...(isPlainObject(parsed.pomodoro) ? parsed.pomodoro : {})
    };

    const pomodorosCount = Math.max(
      Number(parsed.pomodoros || 0),
      Number(pomodoroEstado.ciclosConcluidos || 0)
    );

    const abaValida = Object.prototype.hasOwnProperty.call(VIEW_META, parsed.abaAtiva)
      ? parsed.abaAtiva
      : "progresso";

    return {
      ...base,
      ...parsed,
      abaAtiva: abaValida,
      focoPrincipalId: focoValido,
      filtroQuestoesConcurso: filtroValido,
      respostas: respostasMescladas,
      respostasBanco: { ...respostasMescladas },
      simulados: Array.isArray(parsed.simulados) ? parsed.simulados : [],
      simuladosHistorico: Array.isArray(parsed.simuladosHistorico)
        ? parsed.simuladosHistorico
        : [],
      pomodoros: pomodorosCount,
      minutosFoco: Number(parsed.minutosFoco || 0),
      diasAtivos: Array.isArray(parsed.diasAtivos) ? parsed.diasAtivos.slice() : [],
      cronograma: cronogramaMesclado,
      cronogramaConfig,
      cronogramaConcluido: isPlainObject(parsed.cronogramaConcluido)
        ? parsed.cronogramaConcluido
        : {},
      aulasConcluidas: isPlainObject(parsed.aulasConcluidas)
        ? parsed.aulasConcluidas
        : {},
      flashcardsRevisados: isPlainObject(parsed.flashcardsRevisados)
        ? parsed.flashcardsRevisados
        : {},
      pomodoro: {
        ...pomodoroEstado,
        ciclosConcluidos: pomodorosCount
      }
    };
  }

  const App = {
    state: null,
    _toastTimer: null,

    loadState() {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : {};
        this.state = normalizarEstado(parsed);
      } catch (erro) {
        console.error("Erro ao carregar os dados salvos:", erro);
        this.state = cloneDefaultState();
      }
      this.touchToday();
      return this.state;
    },

    saveState() {
      if (!this.state) return false;
      this.state.cronogramaConfig.focoPrincipalId = this.state.focoPrincipalId;
      this.state.respostasBanco = {
        ...(this.state.respostas || {}),
        ...(this.state.respostasBanco || {})
      };
      this.state.respostas = { ...this.state.respostasBanco };
      this.state.pomodoro.ciclosConcluidos = Number(this.state.pomodoros || 0);

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
        this.updateTopbar();
        return true;
      } catch (erro) {
        console.error("Erro ao salvar os dados:", erro);
        return false;
      }
    },

    touchToday() {
      const today = localDateKey();
      if (!this.state.diasAtivos.includes(today)) {
        this.state.diasAtivos.push(today);
      }
    },

    toast(msg) {
      const el = document.getElementById("toast");
      if (!el) return;
      el.textContent = msg;
      el.hidden = false;
      window.clearTimeout(this._toastTimer);
      this._toastTimer = window.setTimeout(() => {
        el.hidden = true;
      }, 2400);
    },

    calcularTaxaAcerto() {
      const banco = Array.isArray(window.BANCO_QUESTOES) ? window.BANCO_QUESTOES : [];
      const respostas = this.state?.respostas || {};
      let respondidas = 0;
      let corretas = 0;

      if (banco.length) {
        banco.forEach((q) => {
          const reg = respostas[q.id];
          if (!reg) return;
          respondidas += 1;
          if (typeof reg === "number") {
            if (reg === q.correta) corretas += 1;
          } else if (reg.correta) {
            corretas += 1;
          }
        });
      } else {
        const vals = Object.values(respostas);
        respondidas = vals.length;
        corretas = vals.filter((r) => r && r.correta).length;
      }

      return respondidas ? Math.round((corretas / respondidas) * 100) : 0;
    },

    updateTopbar() {
      if (!this.state) return;
      const taxa = this.calcularTaxaAcerto();

      const streakEl = document.getElementById("pill-streak");
      const pomoEl = document.getElementById("pill-pomodoros");
      const accEl = document.getElementById("pill-accuracy");

      if (streakEl) streakEl.textContent = `${this.state.diasAtivos.length} dias ativos`;
      if (pomoEl) pomoEl.textContent = `${this.state.pomodoros} ciclos Pomodoro`;
      if (accEl) accEl.textContent = `${taxa}% acerto`;

      const concursos = Array.isArray(window.CONCURSOS_ALVO) ? window.CONCURSOS_ALVO : [];
      const focoObj =
        concursos.find((c) => c.id === this.state.focoPrincipalId) || concursos[0];

      const nomeEl = document.getElementById("sidebar-foco-nome");
      const provaEl = document.getElementById("sidebar-foco-prova");

      if (nomeEl && focoObj) {
        nomeEl.textContent = `${focoObj.sigla || focoObj.orgao} - ${focoObj.processo || ""}`.trim();
      }
      if (provaEl && focoObj) {
        provaEl.textContent = focoObj.janelaProva
          ? `Prova: ${focoObj.janelaProva}`
          : (focoObj.cargo || "");
      }
    },

    obterModulo(viewName) {
      const mapa = {
        progresso: window.ModuloProgresso,
        questoes: window.ModuloQuestoes,
        simulados: window.ModuloSimulados,
        cronograma: window.ModuloCronograma,
        flashcards: window.ModuloFlashcards,
        pomodoro: window.ModuloPomodoro
      };
      return mapa[viewName] || null;
    },

    switchView(viewName) {
      const alvo = Object.prototype.hasOwnProperty.call(VIEW_META, viewName)
        ? viewName
        : "progresso";

      this.state.abaAtiva = alvo;

      document.querySelectorAll(".nav-btn").forEach((btn) => {
        const active = btn.dataset.view === alvo;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      document.querySelectorAll(".view").forEach((sec) => {
        const active = sec.id === `view-${alvo}`;
        sec.hidden = !active;
        sec.classList.toggle("is-active", active);
      });

      const meta = VIEW_META[alvo];
      const titleEl = document.getElementById("view-title");
      const subEl = document.getElementById("view-subtitle");
      if (titleEl) titleEl.textContent = meta.title;
      if (subEl) subEl.textContent = meta.subtitle;

      this.saveState();
      this.renderView(alvo);
    },

    renderView(viewName) {
      const sec = document.getElementById(`view-${viewName}`);
      if (!sec) return;

      const modulo = this.obterModulo(viewName);
      if (typeof modulo?.render === "function") {
        modulo.render(sec, this.state);
      } else {
        sec.innerHTML = `
          <div class="card">
            <h2 style="margin:0 0 6px;">${VIEW_META[viewName]?.title || "Modulo"}</h2>
            <p class="muted" style="margin:0;">Modulo em modulos/${viewName}.js nao encontrado.</p>
          </div>
        `;
      }
    },

    setTab(abaId) {
      this.switchView(abaId);
    },

    render() {
      this.updateTopbar();
      this.switchView(this.state?.abaAtiva || "progresso");
    },

    bindEvents() {
      document.querySelectorAll(".nav-btn").forEach((btn) => {
        btn.addEventListener("click", () => this.switchView(btn.dataset.view));
      });

      const btnExport = document.getElementById("btn-export-data");
      if (btnExport) {
        btnExport.addEventListener("click", () => {
          const blob = new Blob([JSON.stringify(this.state, null, 2)], {
            type: "application/json"
          });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "estudei-concurso-backup.json";
          a.click();
          URL.revokeObjectURL(url);
          this.toast("Backup JSON exportado.");
        });
      }

      const inputImport = document.getElementById("input-import-data");
      if (inputImport) {
        inputImport.addEventListener("change", async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          try {
            const text = await file.text();
            const data = JSON.parse(text);
            this.state = normalizarEstado(data);
            this.touchToday();
            this.saveState();
            const activeBtn = document.querySelector(".nav-btn.is-active");
            this.renderView(activeBtn?.dataset.view || "progresso");
            this.toast("Dados importados com sucesso.");
          } catch {
            this.toast("Arquivo JSON invalido.");
          }
          e.target.value = "";
        });
      }

      const btnReset = document.getElementById("btn-reset-demo");
      if (btnReset) {
        btnReset.addEventListener("click", () => {
          window.localStorage.removeItem(STORAGE_KEY);
          this.state = cloneDefaultState();
          this.touchToday();
          this.saveState();
          this.switchView("progresso");
          this.toast("Estado redefinido para o padrao.");
        });
      }

      window.addEventListener("estudei:filtrar-questoes", (evento) => {
        const concursoId = evento?.detail?.concursoId;
        if (concursoId && CONCURSOS_PERMITIDOS.has(concursoId)) {
          this.state.filtroQuestoesConcurso = concursoId;
          this.saveState();
          this.switchView("questoes");
        }
      });
    },

    init() {
      this.loadState();
      this.updateTopbar();
      this.bindEvents();
      this.switchView(this.state.abaAtiva || "progresso");
    }
  };

  window.App = App;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => App.init());
  } else {
    App.init();
  }
})();
