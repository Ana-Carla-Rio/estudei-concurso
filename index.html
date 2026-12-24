(() => {
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));

  window.ModuloConcursos = {
    render(root, state) {
      const items = state.concursos || [];

      root.innerHTML = `
        <div class="card">
          <h2>Adicionar concurso</h2>
          <p class="muted">Cadastre seus concursos e organize as disciplinas.</p>

          <form id="form-concurso">
            <p><label>Concurso / órgão
              <input name="nome" required value="SP-Águas 2026">
            </label></p>

            <p><label>Banca examinadora
              <input name="banca" required placeholder="Informe a banca">
            </label></p>

            <p><label>Cargo
              <input name="cargo" value="Analista de Suporte à Regulação de Recursos Hídricos I — TI e Ciência de Dados">
            </label></p>

            <p><label>Edital
              <input name="edital" placeholder="Número do edital">
            </label></p>

            <p><label>Ano
              <input name="ano" type="number" value="2026">
            </label></p>

            <p><label>Disciplinas
              <textarea name="disciplinas" rows="5" placeholder="Uma disciplina por linha"></textarea>
            </label></p>

            <button class="btn" type="submit">Salvar concurso</button>
          </form>
        </div>

        <h2>Meus concursos</h2>

        <div class="contest-list">
          ${items.length ? items.map(item => `
            <article class="card">
              <h3>${esc(item.nome)}</h3>
              <p><b>Cargo:</b> ${esc(item.cargo)}</p>
              <p><b>Banca:</b> ${esc(item.banca)}</p>
              <p><b>Edital:</b> ${esc(item.edital || "Não informado")}</p>
              <p><b>Disciplinas:</b></p>
              <ul>
                ${(item.disciplinas || []).map(d => `<li>${esc(d)}</li>`).join("")}
              </ul>
              <button class="btn btn-ghost btn-sm" data-delete="${esc(item.id)}">Excluir</button>
            </article>
          `).join("") : '<div class="card">Nenhum concurso cadastrado.</div>'}
        </div>
      `;

      root.querySelector("#form-concurso").addEventListener("submit", event => {
        event.preventDefault();

        const form = new FormData(event.currentTarget);

        state.concursos = state.concursos || [];

        state.concursos.push({
          id: String(Date.now()),
          nome: form.get("nome").trim(),
          banca: form.get("banca").trim(),
          cargo: form.get("cargo").trim(),
          edital: form.get("edital").trim(),
          ano: form.get("ano"),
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
            item => item.id !== button.dataset.delete
          );

          window.App.saveState();
          this.render(root, state);
          window.App.toast("Concurso removido.");
        });
      });
    }
  };
})();
