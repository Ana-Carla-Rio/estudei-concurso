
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

  const aula1 = {
    titulo: "Interpretação de dados e gráficos",
    objetivo: "Aprender a interpretar tabelas, comparar valores, identificar tendências e calcular variações percentuais.",
    conteudo: [
      {
        titulo: "1. O que é interpretação de dados?",
        texto: "Interpretar dados significa analisar informações organizadas para compreender uma situação, identificar padrões e chegar a conclusões fundamentadas. Em provas, é importante distinguir o que os dados realmente mostram daquilo que seria apenas uma suposição."
      },
      {
        titulo: "2. Como interpretar uma tabela?",
        texto: "Observe primeiro o título, as unidades de medida, o período analisado e as categorias. Depois compare os valores e procure diferenças, maiores valores, menores valores e tendências."
      },
      {
        titulo: "3. Como interpretar gráficos?",
        texto: "No gráfico de barras, compare categorias. No gráfico de linhas, observe a evolução ao longo do tempo. No gráfico de setores, analise a participação de cada parte no total. Sempre confira os eixos e a escala."
      },
      {
        titulo: "4. Variação percentual",
        texto: "A variação percentual mede quanto um valor aumentou ou diminuiu em relação ao valor inicial."
      }
    ],
    tabela: [
      { mes: "Janeiro", valor: 120 },
      { mes: "Fevereiro", valor: 150 },
      { mes: "Março", valor: 135 },
      { mes: "Abril", valor: 180 }
    ],
    questoes: [
      {
        pergunta: "Observe os dados de janeiro a abril. Em qual mês ocorreu o maior volume?",
        opcoes: ["Janeiro", "Fevereiro", "Março", "Abril"],
        correta: 3,
        explicacao: "Abril apresentou 180 unidades, o maior valor da tabela."
      },
      {
        pergunta: "Qual foi o aumento percentual de janeiro para fevereiro?",
        opcoes: ["15%", "20%", "25%", "30%"],
        correta: 2,
        explicacao: "A diferença foi 150 - 120 = 30. Dividindo 30 por 120 e multiplicando por 100, temos 25%."
      },
      {
        pergunta: "Qual foi a variação de fevereiro para março?",
        opcoes: ["Aumento de 10%", "Queda de 10%", "Queda de 15%", "Aumento de 15%"],
        correta: 1,
        explicacao: "A redução foi de 15 unidades. 15 ÷ 150 × 100 = 10% de queda."
      }
    ]
  };

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

  window.ModuloConcursos = {
    render(root, state) {
      state.concursos = state.concursos || [];
      state.aulasConcluidas = state.aulasConcluidas || {};
      state.respostasAulas = state.respostasAulas || {};

      if (!state.concursos.some(c => c.id === concursoInicial.id)) {
        state.concursos.unshift({ ...concursoInicial });
        window.App.saveState();
      }

      this.root = root;
      this.state = state;
      this.renderPainel();
    },

    renderPainel() {
      const concluidas = Object.values(this.state.aulasConcluidas)
        .filter(Boolean).length;

      this.root.innerHTML = `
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

        <section class="card">
          <h2>Meu progresso</h2>
          <p>${concluidas} aulas concluídas</p>
          <div class="progress-track">
            <div class="progress-fill" style="width:${Math.min(concluidas / 40 * 100, 100)}%"></div>
          </div>
          <p class="muted">O progresso será atualizado conforme novas aulas forem concluídas.</p>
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
              <button class="subject-card" type="button" data-subject="${i}">
                <span class="subject-number">${String(i + 1).padStart(2, "0")}</span>
                <h3>${esc(nome)}</h3>
                <span class="subject-action">Abrir disciplina →</span>
              </button>
            `).join("")}
          </div>
        </section>
      `;

      this.root.querySelectorAll("[data-subject]").forEach(button => {
        button.addEventListener("click", () => {
          this.openSubject(Number(button.dataset.subject));
        });
      });
    },

    openSubject(index) {
      const nome = concursoInicial.disciplinas[index];
      const lista = temas[index];

      this.root.innerHTML = `
        <button class="btn btn-ghost" id="btn-voltar">← Voltar às disciplinas</button>

        <section class="card subject-detail">
          <span class="contest-tag">SP-ÁGUAS 2026</span>
          <h2>${esc(nome)}</h2>
          <p class="muted">Área de estudos da disciplina.</p>
        </section>

        <section class="card">
          <h2>Conteúdo de estudo</h2>
          <p class="muted">Selecione um tópico para abrir a aula disponível.</p>

          <div class="topic-list">
            ${lista.map((tema, i) => {
              const concluida = Boolean(this.state.aulasConcluidas[`${index}-${i}`]);
              const disponivel = index === 0 && i === 0;

              return `
                <button class="topic-item topic-button"
                  type="button" data-topic="${i}">
                  <span class="topic-number">${String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>${esc(tema)}</strong>
                    <p class="muted">
                      ${disponivel
                        ? (concluida ? "Aula concluída ✓" : "Aula disponível • Teoria e exercícios")
                        : "Conteúdo em preparação"}
                    </p>
                  </div>
                  <span class="topic-arrow">→</span>
                </button>
              `;
            }).join("")}
          </div>
        </section>
      `;

      this.root.querySelector("#btn-voltar")
        .addEventListener("click", () => this.renderPainel());

      this.root.querySelectorAll("[data-topic]").forEach(button => {
        button.addEventListener("click", () => {
          const topic = Number(button.dataset.topic);

          if (index === 0 && topic === 0) {
            this.openAula1();
          } else {
            window.App.toast("Esta aula será disponibilizada em uma próxima etapa.");
          }
        });
      });
    },

    openAula1() {
      const a = aula1;
      const key = "0-0";
      const concluida = Boolean(this.state.aulasConcluidas[key]);

      this.root.innerHTML = `
        <button class="btn btn-ghost" id="btn-voltar-aula">← Voltar à disciplina</button>

        <section class="card lesson-header">
          <span class="contest-tag">AULA 01 • PENSAMENTO ANALÍTICO</span>
          <h2>${a.titulo}</h2>
          <p>${a.objetivo}</p>

          <div class="lesson-completion">
            <span class="pill ${concluida ? "pill-mint" : "pill-lavender"}">
              ${concluida ? "Aula concluída ✓" : "Em andamento"}
            </span>
            <button class="btn" id="btn-concluir-aula" type="button">
              ${concluida ? "Marcar como não concluída" : "Concluir aula"}
            </button>
          </div>
        </section>

        <section class="card lesson-content">
          <h2>Material teórico</h2>
          ${a.conteudo.map(item => `
            <article class="lesson-section">
              <h3>${item.titulo}</h3>
              <p>${item.texto}</p>
            </article>
          `).join("")}

          <h3>Fórmula: variação percentual</h3>
          <div class="formula-box">
            Variação (%) = ((Valor final - Valor inicial) ÷ Valor inicial) × 100
          </div>

          <h3>Exemplo prático</h3>
          <p>Um sistema registrou 120 solicitações em janeiro e 150 em fevereiro.</p>
          <p>Variação = ((150 - 120) ÷ 120) × 100 = <strong>25% de aumento.</strong></p>
        </section>

        <section class="card">
          <h2>Exemplo de dados</h2>
          <p class="muted">Volume mensal de solicitações registradas (dados fictícios para aprendizagem).</p>

          <div class="table-responsive">
            <table class="lesson-table">
              <thead><tr><th>Mês</th><th>Quantidade</th></tr></thead>
              <tbody>
                ${a.tabela.map(item => `
                  <tr><td>${item.mes}</td><td>${item.valor}</td></tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="card lesson-quiz">
          <h2>Teste seus conhecimentos</h2>
          <p class="muted">Responda às três questões para verificar sua compreensão.</p>

          ${a.questoes.map((q, i) => {
            const resposta = this.state.respostasAulas[`${key}-${i}`];
            const respondida = resposta !== undefined;
            const correta = resposta === q.correta;

            return `
              <article class="quiz-question" data-question="${i}">
                <h3>Questão ${i + 1}</h3>
                <p>${q.pergunta}</p>
                <div class="option-list">
                  ${q.opcoes.map((op, j) => `
                    <button type="button" class="option-btn
                      ${respondida && j === q.correta ? "is-correct" : ""}
                      ${respondida && j === resposta && !correta ? "is-wrong" : ""}"
                      data-answer="${j}" data-q="${i}"
                      ${respondida ? "disabled" : ""}>
                      ${String.fromCharCode(65 + j)}. ${op}
                    </button>
                  `).join("")}
                </div>
                <div class="quiz-feedback" id="feedback-${i}" ${respondida ? "" : "hidden"}>
                  <strong>${correta ? "Resposta correta!" : "Resposta incorreta."}</strong>
                  <p>${q.explicacao}</p>
                  ${!correta ? `<p>Alternativa correta: ${String.fromCharCode(65 + q.correta)}.</p>` : ""}
                </div>
              </article>
            `;
          }).join("")}

          <div class="quiz-result" id="quiz-result">
            Resultado: ${a.questoes.filter((q, i) =>
              this.state.respostasAulas[`${key}-${i}`] === q.correta
            ).length} acertos de ${a.questoes.filter((q, i) =>
              this.state.respostasAulas[`${key}-${i}`] !== undefined
            ).length} questões respondidas.
          </div>
        </section>
      `;

      this.root.querySelector("#btn-voltar-aula")
        .addEventListener("click", () => this.openSubject(0));

      this.root.querySelector("#btn-concluir-aula")
        .addEventListener("click", () => {
          this.state.aulasConcluidas[key] =
            !this.state.aulasConcluidas[key];

          window.App.saveState();
          this.openAula1();

          window.App.toast(
            this.state.aulasConcluidas[key]
              ? "Aula concluída! Progresso salvo."
              : "Aula voltou para em andamento."
          );
        });

      this.root.querySelectorAll("[data-answer]").forEach(button => {
        button.addEventListener("click", () => {
          const qi = Number(button.dataset.q);
          const ai = Number(button.dataset.answer);
          const question = a.questoes[qi];

          this.state.respostasAulas[`${key}-${qi}`] = ai;

          window.App.saveState();
          this.openAula1();
        });
      });
    }
  };
})();
