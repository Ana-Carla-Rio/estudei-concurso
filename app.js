
const STORAGE_KEY = "estudei_concurso_state_v1";

// =========================================
// ESTADO PADRÃO DA APLICAÇÃO
// =========================================

const DEFAULT_STATE = {
  respostas: {},
  simulados: [],

  pomodoros: 0,
  pomodoroCiclos: 0,
  pomodoroHistorico: [],
  minutosFoco: 0,

  diasAtivos: [],

  concursos: [],

  cronograma: {
    Segunda: [
      {
        titulo: "Direito Constitucional - Art. 5º e 6º",
        feito: false
      }
    ],
    Terça: [
      {
        titulo: "Governança de TI - ITIL 4",
        feito: false
      }
    ],
    Quarta: [
      {
        titulo: "Direito Administrativo - Atos",
        feito: false
      }
    ],
    Quinta: [
      {
        titulo: "Raciocínio Lógico - Condicional",
        feito: false
      }
    ],
    Sexta: [
      {
        titulo: "Revisão de Flashcards + Questões",
        feito: false
      }
    ],
    Sábado: [
      {
        titulo: "Simulado Cronometrado",
        feito: false
      }
    ]
  },

  flashcardsProgresso: {},
  flashcardsCustom: [],
  flashcardsRevisados: {}
};

// =========================================
// METADADOS DAS TELAS
// =========================================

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

// =========================================
// APLICAÇÃO PRINCIPAL
// =========================================

window.App = {

  state: null,

  _toastTimer: null,

  // =======================================
  // CARREGAR DADOS
  // =======================================

  loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};

      this.state = {
        ...DEFAULT_STATE,
        ...parsed,

        respostas:
          parsed.respostas &&
          typeof parsed.respostas === "object" &&
          !Array.isArray(parsed.respostas)
            ? parsed.respostas
            : {},

        simulados: Array.isArray(parsed.simulados)
          ? parsed.simulados
          : [],

        diasAtivos: Array.isArray(parsed.diasAtivos)
          ? parsed.diasAtivos
          : [],

        concursos: Array.isArray(parsed.concursos)
          ? parsed.concursos
          : [],

        pomodoros: Number(parsed.pomodoros) || 0,

        pomodoroCiclos:
          Number(parsed.pomodoroCiclos ?? parsed.pomodoros) || 0,

        pomodoroHistorico:
          Array.isArray(parsed.pomodoroHistorico)
            ? parsed.pomodoroHistorico
            : [],

        minutosFoco: Number(parsed.minutosFoco) || 0,

        cronograma: {
          ...DEFAULT_STATE.cronograma,
          ...(parsed.cronograma || {})
        },

        flashcardsProgresso:
          parsed.flashcardsProgresso &&
          typeof parsed.flashcardsProgresso === "object"
            ? parsed.flashcardsProgresso
            : {},

        flashcardsCustom:
          Array.isArray(parsed.flashcardsCustom)
            ? parsed.flashcardsCustom
            : [],

        flashcardsRevisados:
          parsed.flashcardsRevisados &&
          typeof parsed.flashcardsRevisados === "object"
            ? parsed.flashcardsRevisados
            : {}
      };

      // Mantém os dois contadores sincronizados.
      this.state.pomodoros = this.state.pomodoroCiclos;

    } catch (erro) {
      console.error("Erro ao carregar os dados:", erro);

      this.state = JSON.parse(
        JSON.stringify(DEFAULT_STATE)
      );
    }

    this.touchToday();

    return this.state;
  },

  // =======================================
  // SALVAR DADOS
  // =======================================

  saveState() {
    try {
      if (!this.state) return false;

      // Sincronizar contador Pomodoro.
      this.state.pomodoros =
        Number(this.state.pomodoroCiclos) || 0;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(this.state)
      );

      this.updateTopbar();

      return true;

    } catch (erro) {
      console.error("Erro ao salvar os dados:", erro);

      this.toast("Não foi possível salvar os dados.");

      return false;
    }
  },

  // =======================================
  // REGISTRAR DIA ATIVO
  // =======================================

  touchToday() {
    const now = new Date();

    const today =
      `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

    if (!this.state.diasAtivos.includes(today)) {
      this.state.diasAtivos.push(today);
    }
  },

  // =======================================
  // NOTIFICAÇÕES
  // =======================================

  toast(msg) {
    const el = document.getElementById("toast");

    if (!el) return;

    el.textContent = msg;
    el.hidden = false;

    clearTimeout(this._toastTimer);

    this._toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  },

  // =======================================
  // ATUALIZAR CABEÇALHO
  // =======================================

  updateTopbar() {
    if (!this.state) return;

    const streak = document.getElementById("pill-streak");
    const pomodoros = document.getElementById("pill-pomodoros");

    if (streak) {
      streak.textContent =
        `${this.state.diasAtivos.length} dias ativos`;
    }

    if (pomodoros) {
      pomodoros.textContent =
        `${this.state.pomodoroCiclos || 0} ciclos Pomodoro`;
    }
  },

  // =======================================
  // NAVEGAÇÃO ENTRE TELAS
  // =======================================

  switchView(viewName) {
    if (!VIEW_META[viewName]) {
      console.warn("Tela não encontrada:", viewName);
      return;
    }

    document.querySelectorAll(".nav-btn[data-view]")
      .forEach((btn) => {
        const active = btn.dataset.view === viewName;

        btn.classList.toggle("is-active", active);

        btn.setAttribute(
          "aria-selected",
          String(active)
        );
      });

    document.querySelectorAll(".view")
      .forEach((sec) => {
        const active = sec.id === `view-${viewName}`;

        sec.hidden = !active;

        sec.classList.toggle("is-active", active);
      });

    const meta = VIEW_META[viewName];

    const title = document.getElementById("view-title");
    const subtitle = document.getElementById("view-subtitle");

    if (title) {
      title.textContent = meta.title;
    }

    if (subtitle) {
      subtitle.textContent = meta.subtitle;
    }

    this.renderView(viewName);
  },

  // =======================================
  // CARREGAR MÓDULO DA TELA
  // =======================================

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

    const modulo = map[viewName];

    const container =
      document.getElementById(`view-${viewName}`);

    if (!container) {
      console.error(
        `Container da tela "${viewName}" não encontrado.`
      );
      return;
    }

    if (!modulo || typeof modulo.render !== "function") {
      container.innerHTML = `
        <div class="card">
          <h2>Módulo indisponível</h2>
          <p>
            Não foi possível carregar este módulo.
            Verifique se o arquivo JavaScript correspondente
            está incluído no index.html.
          </p>
        </div>
      `;

      console.error(
        `Módulo "${viewName}" não carregado.`
      );

      return;
    }

    try {
      modulo.render(container, this.state);

    } catch (erro) {
      console.error(
        `Erro ao renderizar ${viewName}:`,
        erro
      );

      container.innerHTML = `
        <div class="card">
          <h2>Erro ao carregar a tela</h2>
          <p>
            Ocorreu um problema ao abrir este módulo.
            Consulte o console do navegador para verificar
            o erro.
          </p>
        </div>
      `;
    }
  },

  // =======================================
  // EXPORTAR BACKUP
  // =======================================

  exportData() {
    const blob = new Blob(
      [JSON.stringify(this.state, null, 2)],
      {
        type: "application/json"
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "estudei-concurso-backup.json";

    document.body.appendChild(a);

    a.click();

    a.remove();

    URL.revokeObjectURL(url);

    this.toast("Backup JSON exportado.");
  },

  // =======================================
  // IMPORTAR BACKUP
  // =======================================

  async importData(file) {
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);

      if (
        !data ||
        typeof data !== "object" ||
        Array.isArray(data)
      ) {
        throw new Error("Formato de arquivo inválido.");
      }

      this.state = {
        ...DEFAULT_STATE,
        ...data,

        respostas:
          data.respostas &&
          typeof data.respostas === "object" &&
          !Array.isArray(data.respostas)
            ? data.respostas
            : {},

        simulados: Array.isArray(data.simulados)
          ? data.simulados
          : [],

        diasAtivos: Array.isArray(data.diasAtivos)
          ? data.diasAtivos
          : [],

        concursos: Array.isArray(data.concursos)
          ? data.concursos
          : [],

        pomodoros: Number(data.pomodoros) || 0,

        pomodoroCiclos:
          Number(data.pomodoroCiclos ?? data.pomodoros) || 0,

        pomodoroHistorico:
          Array.isArray(data.pomodoroHistorico)
            ? data.pomodoroHistorico
            : [],

        minutosFoco: Number(data.minutosFoco) || 0,

        cronograma: {
          ...DEFAULT_STATE.cronograma,
          ...(data.cronograma || {})
        },

        flashcardsProgresso:
          data.flashcardsProgresso &&
          typeof data.flashcardsProgresso === "object"
            ? data.flashcardsProgresso
            : {},

        flashcardsCustom:
          Array.isArray(data.flashcardsCustom)
            ? data.flashcardsCustom
            : [],

        flashcardsRevisados:
          data.flashcardsRevisados &&
          typeof data.flashcardsRevisados === "object"
            ? data.flashcardsRevisados
            : {}
      };

      this.state.pomodoros = this.state.pomodoroCiclos;

      this.touchToday();

      this.saveState();

      const activeBtn = document.querySelector(
        ".nav-btn.is-active[data-view]"
      );

      this.renderView(
        activeBtn?.dataset.view || "progresso"
      );

      this.toast("Dados importados com sucesso.");

    } catch (erro) {
      console.error("Erro ao importar backup:", erro);

      this.toast("Arquivo JSON inválido.");
    }
  },

  // =======================================
  // INICIALIZAÇÃO
  // =======================================

  init() {
    this.loadState();

    this.updateTopbar();

    // Navegação.
    document.querySelectorAll(".nav-btn[data-view]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          this.switchView(btn.dataset.view);
        });
      });

    // Exportar backup.
    const exportButton =
      document.getElementById("btn-export-data");

    exportButton?.addEventListener("click", () => {
      this.exportData();
    });

    // Importar backup.
    const importInput =
      document.getElementById("input-import-data");

    importInput?.addEventListener("change", async (e) => {
      const file = e.target.files?.[0];

      if (!file) return;

      await this.importData(file);

      e.target.value = "";
    });

    // Abrir tela inicial.
    this.switchView("progresso");

    console.log(
      "Estudei Concurso inicializado com sucesso."
    );
  }
};

// =========================================
// EXECUTAR A APLICAÇÃO
// =========================================

document.addEventListener("DOMContentLoaded", () => {
  window.App.init();
});
