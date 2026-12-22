
(() => {
  const concursoInicial = {
    id: "sp-aguas-2026",
    nome: "SP-Águas 2026",
    banca: "FGV",
    cargo: "Analista de Suporte à Regulação de Recursos Hídricos I — TI e Ciência de Dados",
    prova: "31/01/2027",
    disciplinas: [
      "Pensamento Analítico, Quantitativo e Ciência de Dados",
      "Gestão e Regulação de Recursos Hídricos e Legislação Aplicada",
      "Fundamentos do Estado, Direito Administrativo e Ética",
      "Transformação e Mentalidade Digital",
      "Engenharia de Dados, Bancos de Dados e SQL",
      "Ciência de Dados, Modelagem e Automação Regulatória",
      "BI e Governança de Dados",
      "Infraestrutura de TI, Integração e Segurança da Informação"
    ]
  };

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[c]));

  const temas = [
    [
      "Interpretação e análise de dados",
      "Raciocínio lógico e quantitativo",
      "Estatística descritiva",
      "Probabilidade",
      "Indicadores e análise crítica"
    ],
    [
      "Política Nacional de Recursos Hídricos",
      "Lei nº 9.433/1997",
      "Sistema Nacional de Gerenciamento de Recursos Hídricos",
      "Instrumentos de gestão das águas",
      "Regulação e fiscalização"
    ],
    [
      "Princípios fundamentais do Estado",
      "Administração Pública",
      "Direito Administrativo",
      "Atos e poderes administrativos",
      "Ética no serviço público"
    ],
    [
      "Transformação digital",
      "Governo digital",
      "Inovação e tecnologia",
      "Gestão de processos",
      "Automação de serviços"
    ],
    [
      "Modelagem de dados",
      "Banco de dados relacional",
      "SQL",
      "Consultas e operações",
      "ETL e integração de dados"
    ],
    [
      "Fundamentos de Ciência de Dados",
      "Análise e preparação de dados",
      "Modelagem e algoritmos",
      "Automação de processos",
      "Aplicações de dados na regulação"
    ],
    [
      "Business Intelligence",
      "Indicadores e KPIs",
      "Dashboards",
      "Governança de dados",
      "Qualidade e integridade dos dados"
    ],
    [
      "Infraestrutura de TI",
      "Redes e sistemas",
      "Integração de sistemas e APIs",
      "Segurança da Informação",
      "Gestão de acessos e proteção de dados"
    ]
  ];

  window.ModuloConcursos = {
    disciplinaAtual: null,

    render(root, state) {
      state.concursos = state.concursos || [];

      if (!state.concursos.some(c => c.id === concursoInicial.id)) {
        state.concursos.unshift({ ...concursoInicial });
        window.App.saveState();
      }

      this.root = root;
      this.state = state;
      this.renderPainel();
    },

    renderPainel() {
      const root = this.root;

      root.innerHTML = `
        <section class="card contest-highlight">
          <span class="contest-tag">MEU PRIMEIRO CONCURSO</span>
          <h2>SP-Águas 2026</h2>
          <p>Analista de Suporte à Regulação de Recursos Hídricos I</p>

          <div class="contest-info-grid">
            <div><span>Banca</span><strong>FGV</strong></div>
            <div><span>Data informada</span><strong>31/01/2027</strong></div>
            <div><span>Disciplinas</span><strong>8 matérias</strong></div>
          </div>
        </section>

        <section class="subjects-section">
          <div class="section-heading">
            <div>
              <h2>Disciplinas do concurso</h2>
              <p class="muted">Escolha uma matéria para iniciar seus estudos.</p>
            </div>
            <span class="pill pill-lavender">8 disciplinas</span>
          </div>

          <div class="subject-grid">
            ${concursoInicial.disciplinas.map((nome, i) => `
              <button class="subject-card"
                type="button"
                data-subject="${i}">
                <span class="subject-number">
                  ${String(i + 1).padStart(2, "0")}
                </span>
                <h3>${esc(nome)}</h3>
                <span class="subject-action">Abrir disciplina →</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;

      root.querySelectorAll("[data-subject]").forEach(button => {
        button.addEventListener("click", () => {
          this.openSubject(Number(button.dataset.subject));
        });
      });
    },

    openSubject(index) {
      this.disciplinaAtual = index;

      const nome = concursoInicial.disciplinas[index];
      const lista = temas[index];

      this.root.innerHTML = `
        <button class="btn btn-ghost" id="btn-voltar">
          ← Voltar às disciplinas
        </button>

        <section class="card subject-detail">
          <span class="contest-tag">SP-ÁGUAS 2026</span>
          <h2>${esc(nome)}</h2>
          <p class="muted">
            Área de estudos da disciplina.
          </p>
        </section>

        <section class="card">
          <h2>Conteúdo de estudo</h2>
          <p class="muted">
            Tópicos iniciais para organização. A confirmação do conteúdo oficial
            depende da conferência do edital.
          </p>

          <div class="topic-list">
            ${lista.map((tema, i) => `
              <article class="topic-item">
                <span class="topic-number">${String(i + 1).padStart(2, "0")}</span>
                <div>
                  <strong>${esc(tema)}</strong>
                  <p class="muted">Material de estudo a desenvolver</p>
                </div>
              </article>
            `).join("")}
          </div>
        </section>

        <section class="study-tools-grid">
          <article class="card">
            <span class="study-tool-icon">📖</span>
            <h3>Aulas e teoria</h3>
            <p class="muted">Área para explicações e materiais didáticos.</p>
            <span class="pill pill-lavender">Em preparação</span>
          </article>

          <article class="card">
            <span class="study-tool-icon">✍️</span>
            <h3>Questões</h3>
            <p class="muted">Área para exercícios com correção comentada.</p>
            <span class="pill pill-lavender">Em preparação</span>
          </article>

          <article class="card">
            <span class="study-tool-icon">🗂️</span>
            <h3>Flashcards</h3>
            <p class="muted">Área para revisar conceitos importantes.</p>
            <span class="pill pill-lavender">Em preparação</span>
          </article>
        </section>
      `;

      this.root.querySelector("#btn-voltar")
        .addEventListener("click", () => this.renderPainel());
    }
  };
})();
