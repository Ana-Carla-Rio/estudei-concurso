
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
  aulasConcluidas: {},

  materiasConcluidas: {},

  // Progresso dos conteúdos da Biblioteca
  bibliotecaConcluidos: {},

  // Respostas dos exercícios da Biblioteca
  bibliotecaExercicios: {},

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
    subtitle: "Acompanhe concursos, bancas, cargos, editais e disciplinas."
  },

  materias: {
    title: "Matérias",
    subtitle: "Conteúdo programático e progresso compartilhado entre concursos."
  },

  biblioteca: {
    title: "Biblioteca de Estudos",
    subtitle: "Conteúdos compartilhados, preparação específica e documentos oficiais."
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
// FUNÇÃO AUXILIAR PARA VALIDAR OBJETOS
// =========================================

function isPlainObject(valor) {
  return (
    valor !== null &&
    typeof valor === "object" &&
    !Array.isArray(valor)
  );
}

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

      const dados = isPlainObject(parsed)
        ? parsed
        : {};

      this.state = {
        ...DEFAULT_STATE,
        ...dados,

        // QUESTÕES
        respostas: isPlainObject(dados.respostas)
          ? dados.respostas
          : {},

        // SIMULADOS
        simulados: Array.isArray(dados.simulados)
          ? dados.simulados
          : [],

        // DIAS ATIVOS
        diasAtivos: Array.isArray(dados.diasAtivos)
          ? dados.diasAtivos
          : [],

        // CONCURSOS
        concursos: Array.isArray(dados.concursos)
          ? dados.concursos
          : [],

        // AULAS CONCLUÍDAS
        aulasConcluidas: isPlainObject(dados.aulasConcluidas)
          ? dados.aulasConcluidas
          : {},

        // MATÉRIAS CONCLUÍDAS
        materiasConcluidas: isPlainObject(dados.materiasConcluidas)
          ? dados.materiasConcluidas
          : {},

        // PROGRESSO DA BIBLIOTECA
        bibliotecaConcluidos:
          isPlainObject(dados.bibliotecaConcluidos)
            ? dados.bibliotecaConcluidos
            : {},

        // RESPOSTAS DOS EXERCÍCIOS DA BIBLIOTECA
        bibliotecaExercicios:
          isPlainObject(dados.bibliotecaExercicios)
            ? dados.bibliotecaExercicios
            : {},

        // POMODORO
        pomodoros: Number(dados.pomodoros) || 0,

        pomodoroCiclos:
          Number(dados.pomodoroCiclos ?? dados.pomodoros) || 0,

        pomodoroHistorico:
          Array.isArray(dados.pomodoroHistorico)
            ? dados.pomodoroHistorico
            : [],

        minutosFoco: Number(dados.minutosFoco) || 0,

        // CRONOGRAMA
        cronograma: {
          ...DEFAULT_STATE.cronograma,

          ...(isPlainObject(dados.cronograma)
            ? dados.cronograma
            : {})
        },

        // FLASHCARDS
        flashcardsProgresso:
          isPlainObject(dados.flashcardsProgresso)
            ? dados.flashcardsProgresso
            : {},

        flashcardsCustom:
          Array.isArray(dados.flashcardsCustom)
            ? dados.flashcardsCustom
            : [],

        flashcardsRevisados:
          isPlainObject(dados.flashcardsRevisados)
            ? dados.flashcardsRevisados
            : {}
      };

      this.state.pomodoros = this.state.pomodoroCiclos;

    } catch (erro) {
      console.error(
        "Erro ao carregar os dados:",
        erro
      );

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

      this.state.pomodoros =
        Number(this.state.pomodoroCiclos) || 0;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(this.state)
      );

      this.updateTopbar();

      return true;

    } catch (erro) {
      console.error(
        "Erro ao salvar os dados:",
        erro
      );

      this.toast(
        "Não foi possível salvar os dados."
      );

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
      console.warn(
        "Tela não encontrada:",
        viewName
      );

      return;
    }

    document.querySelectorAll(".nav-btn[data-view]")
      .forEach((btn) => {
        const active = btn.dataset.view === viewName;

        btn.classList.toggle(
          "is-active",
          active
        );

        btn.setAttribute(
          "aria-selected",
          String(active)
        );
      });

    document.querySelectorAll(".view")
      .forEach((sec) => {
        const active = sec.id === `view-${viewName}`;

        sec.hidden = !active;

        sec.classList.toggle(
          "is-active",
          active
        );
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

      materias: window.ModuloMaterias,

      biblioteca: window.ModuloBiblioteca,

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

    if (
      !modulo ||
      typeof modulo.render !== "function"
    ) {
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
      modulo.render(
        container,
        this.state
      );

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
  // INICIALIZAÇÃO
  // =======================================

  init() {
    this.loadState();

    this.updateTopbar();

    document.querySelectorAll(".nav-btn[data-view]")
      .forEach((btn) => {
        btn.addEventListener("click", () => {
          this.switchView(btn.dataset.view);
        });
      });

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
