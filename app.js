const STORAGE_KEY = "estudei_concurso_state_v1";

const DEFAULT_STATE = {
  respostas: {},
  simulados: [],
  pomodoros: 0,
  minutosFoco: 0,
  diasAtivos: [new Date().toISOString().slice(0, 10)],
  concursos: [],
  cronograma: {
    Segunda: [{ titulo: "Direito Constitucional - Art. 5º e 6º", feito: false }],
    Terça: [{ titulo: "Governança de TI - ITIL 4", feito: false }],
    Quarta: [{ titulo: "Direito Administrativo - Atos", feito: false }],
    Quinta: [{ titulo: "Raciocínio Lógico - Condicional", feito: false }],
    Sexta: [{ titulo: "Revisão de Flashcards + Questões", feito: false }],
    Sábado: [{ titulo: "Simulado Cronometrado", feito: false }]
  },
  flashcardsRevisados: {}
};

const VIEW_META = {
  progresso: {
    title: "Progresso",
    subtitle: "Visão geral do desempenho, ciclos e metas semanais."
  },
  concursos: {
    title: "Concursos",
    subtitle: "Cadastre concursos, bancas, cargos, editais e disciplinas."
  },
  questoes: {
    title: "Questões",
    subtitle: "Resolva questões filtradas por disciplina e confira comentários."
  },
  simulados: {
    title: "Simulados",
    subtitle: "Treino cronometrado com relatório final por matéria."
  },
  cronograma: {
    title: "Cronograma",
    subtitle: "Organize blocos semanais e marque o que já concluiu."
  },
  flashcards: {
    title: "Flashcards",
    subtitle: "Memorização ativa com virada de cartão e dificuldade."
  },
  pomodoro: {
    title: "Pomodoro",
    subtitle: "Ciclos de foco com registro automático no seu progresso."
  }
};

window.App = {
  state: null,

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};

      this.state = {
        ...DEFAULT_STATE,
        ...parsed,
        concursos: Array.isArray(parsed.concursos)
          ? parsed.concursos
          : [],
        cronograma: {
          ...DEFAULT_STATE.cronograma,
          ...(parsed.cronograma || {})
        }
      };
    } catch {
      this.state = structuredClone(DEFAULT_STATE);
    }

    this.touchToday();
    return this.state;
  },

  saveState() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(this.state)
    );

    this.updateTopbar();
  },

  touchToday() {
    const now = new Date();

    const today =
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    if (!this.state.diasAtivos.includes(today)) {
      this.state.diasAtivos.push(today);
    }
  },

  toast(msg) {
    const el = document.getElementById("toast");

    el.textContent = msg;
    el.hidden = false;

    clearTimeout(this._toastTimer);

    this._toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  },

  updateTopbar() {
    document.getElementById("pill-streak").textContent =
      `${this.state.diasAtivos.length} dias ativos`;

    document.getElementById("pill-pomodoros").textContent =
      `${this.state.pomodoros} ciclos Pomodoro`;
  },

  switchView(viewName) {
    document.querySelectorAll(".nav-btn[data-view]").forEach((btn) => {
      const active = btn.dataset.view === viewName;

      btn.classList.toggle("is-active", active);

      btn.setAttribute(
        "aria-selected",
        String(active)
      );
    });

    document.querySelectorAll(".view").forEach((sec) => {
      const active = sec.id === `view-${viewName}`;

      sec.hidden = !active;
      sec.classList.toggle("is-active", active);
    });

    const meta = VIEW_META[viewName] || VIEW_META.progresso;

    document.getElementById("view-title").textContent =
      meta.title;

    document.getElementById("view-subtitle").textContent =
      meta.subtitle;

    this.renderView(viewName);
  },

  renderView(viewName) {
    const map = {
      progresso: window.ModuloProgresso,
      concursos: window.ModuloConcursos,
      questoes: window.ModuloQuestoes,
      simulados: window.ModuloSimulados,
      cronograma: window.ModuloCronograma,
      flashcards: window.ModuloFlashcards,
      pomodoro: window.ModuloPomodoro
    };

    map[viewName]?.render?.(
      document.getElementById(`view-${viewName}`),
      this.state
    );
  },

  init() {
    this.loadState();

    this.updateTopbar();

    document.querySelectorAll(".nav-btn[data-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.switchView(btn.dataset.view);
      });
    });

    document.getElementById("btn-export-data")
      .addEventListener("click", () => {

        const blob = new Blob(
          [JSON.stringify(this.state, null, 2)],
          { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");

        a.href = url;
        a.download = "estudei-concurso-backup.json";

        a.click();

        URL.revokeObjectURL(url);

        this.toast("Backup JSON exportado.");
      });

    document.getElementById("input-import-data")
      .addEventListener("change", async (e) => {

        const file = e.target.files?.[0];

        if (!file) return;

        try {
          const data = JSON.parse(await file.text());

          this.state = {
            ...DEFAULT_STATE,
            ...data,
            concursos: Array.isArray(data.concursos)
              ? data.concursos
              : []
          };

          this.saveState();

          const activeBtn =
            document.querySelector(".nav-btn.is-active");

          this.renderView(
            activeBtn?.dataset.view || "progresso"
          );

          this.toast("Dados importados com sucesso.");

        } catch {
          this.toast("Arquivo JSON inválido.");
        }
      });

    this.renderView("progresso");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  window.App.init();
});
