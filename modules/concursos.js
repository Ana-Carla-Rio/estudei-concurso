(() => {
  const concursoInicial = {
    id: "sp-aguas-2026",
    nome: "SP-Águas 2026",
    banca: "FGV",
    cargo: "Analista de Suporte à Regulação de Recursos Hídricos I — TI e Ciência de Dados",
    edital: "Edital oficial SP-Águas 2026",
    ano: "2026",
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

  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[c]));

  window.ModuloConcursos = {
    render(root, state) {
      state.concursos = state.concursos || [];

      // Cadastra automaticamente o primeiro concurso.
      if (!state.concursos.some(c => c.id === concursoInicial.id)) {
        state.concursos.unshift({ ...concursoInicial });
        window.App.saveState();
      }

      const items = state.concursos;

      root.innerHTML = `
        <div class="contest-dashboard">

          <section class="card contest-highlight">
            <div class="contest-header">
              <div>
                <span class="contest-tag">MEU PRIMEIRO CONCURSO</span>
                <h2>SP-Águas 2026</h2>
                <p>Preparação para Analista de Suporte à Regulação de Recursos Hídricos I</p>
              </div>
              <div class="contest-badge">FGV</div>
            </div>

            <div class="contest-info-grid">
              <div>
                <span>Data da prova</span>
                <strong>31/01/2027</strong>
              </div>
              <div>
                <span>Questões objetivas</span>
                <strong>70 questões</strong>
              </div>
              <div>
                <span>Questões discursivas</span>
                <strong>2 questões</strong>
              </div>
              <div>
                <span>Conhecimentos gerais</span>
                <strong>20 questões</strong>
              </div>
            </div>
          </section>

          <section class="card">
            <div class="section-heading">
              <div>
                <h2>Disciplinas do concurso</h2>
                <p class="muted">Selecione uma disciplina para organizar seus estudos.</p>
              </div>
              <span class="pill pill-lavender">8 disciplinas</span>
            </div>

            <div class="subject-grid">
              ${concursoInicial.disciplinas.map((d, i) => `
                <article class="subject-card">
                  <span class="subject-number">${String(i + 1).padStart(2, "0")}</span>
                  <h3>${esc(d)}</h3>
                  <span class="subject-status">Conteúdo a estudar</span>
                </article>
              `).join("")}
            </div>
          </section>

          <section class="card">
            <h2>Estrutura da prova</h2>
            <div class="exam-structure">
              <div>
                <strong>20</strong>
                <span>Conhecimentos gerais</span>
              </div>
              <div>
                <strong>50</strong>
                <span>Conhecimentos específicos</span>
              </div>
              <div>
                <strong>2</strong>
                <span>Questões discursivas</span>
              </div>
            </div>
          </section>

          <section class="card">
            <h2>Outros concursos</h2>
            <p class="muted">Você poderá adicionar outros concursos posteriormente.</p>

            ${items.filter(c => c.id !== concursoInicial.id).map(c => `
              <article class="subject-card">
                <h3>${esc(c.nome)}</h3>
                <p>${esc(c.cargo)}</p>
                <button class="btn btn-ghost btn-sm" data-delete="${esc(c.id)}">
                  Excluir
                </button>
              </article>
            `).join("") || '<p>Nenhum outro concurso cadastrado.</p>'}

            <details class="contest-add">
              <summary>Adicionar outro concurso</summary>

              <form id="form-concurso">
                <label>Concurso / órgão
                  <input name="nome" required>
                </label>

                <label>Banca
                  <input name="banca" required>
                </label>

                <label>Cargo
                  <input name="cargo">
                </label>

                <label>Edital
                  <input name="edital">
                </label>

                <label>Disciplinas (uma por linha)
                  <textarea name="disciplinas" rows="5"></textarea>
                </label>

                <button class="btn" type="submit">Salvar concurso</button>
              </form>
            </details>
          </section>

        </div>
      `;

      root.querySelector("#form-concurso")
        .addEventListener("submit", event => {
          event.preventDefault();

          const form = new FormData(event.currentTarget);

          state.concursos.push({
            id: String(Date.now()),
            nome: form.get("nome").trim(),
            banca: form.get("banca").trim(),
            cargo: form.get("cargo").trim(),
            edital: form.get("edital").trim(),
            disciplinas: form.get("disciplinas")
              .split("\n")
              .map(d => d.trim())
              .filter(Boolean)
          });

          window.App.saveState();
          this.render(root, state);
          window.App.toast("Concurso cadastrado!");
        });

      root.querySelectorAll("[data-delete]").forEach(button => {
        button.addEventListener("click", () => {
          state.concursos = state.concursos.filter(
            c => c.id !== button.dataset.delete
          );

          window.App.saveState();
          this.render(root, state);
        });
      });
    }
  };
})();
