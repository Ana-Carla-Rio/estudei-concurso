(() => {
  const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));

  window.ModuloConcursos = {
    render(root, state) {
      const items = state.concursos || [];
      root.innerHTML = `
        <div class="section-heading">
          <div><h2>Concursos cadastrados</h2><p class="muted">Organize cada edital com sua banca, cargo e disciplinas.</p></div>
        </div>
        <form id="form-concurso" class="card contest-form">
          <h3>Adicionar concurso</h3>
          <div class="form-grid">
            <label>Concurso / órgão<input name="nome" required placeholder="Ex.: Ministério da Saúde"></label>
            <label>Banca examinadora<input name="banca" required placeholder="Ex.: Instituto Avalia"></label>
            <label>Cargo<input name="cargo" placeholder="Ex.: Analista de TI"></label>
            <label>Edital<input name="edital" placeholder="Ex.: Edital nº 1/2026"></label>
            <label>Ano<input name="ano" type="number" min="1900" max="2100" placeholder="2026"></label>
            <label>Situação<select name="status"><option>Em preparação</option><option>Inscrição aberta</option><option>Inscrição encerrada</option><option>Prova realizada</option><option>Concluído</option></select></label>
            <label class="form-wide">Disciplinas e conteúdos (separe por linha)<textarea name="disciplinas" rows="4" placeholder="Legislação do SUS&#10;Português&#10;Conhecimentos específicos"></textarea></label>
          </div>
          <div class="form-actions"><button class="btn" type="submit">Salvar concurso</button></div>
        </form>
        <div class="section-heading list-heading"><div><h2>Minha lista</h2><p class="muted">${items.length} concurso(s) cadastrado(s)</p></div></div>
        <div class="contest-list">
          ${items.length ? items.map((item) => `
            <article class="card contest-card">
              <div class="contest-card-top"><div><h3>${esc(item.nome)}</h3><p class="muted">${esc(item.cargo || "Cargo não informado")} · ${esc(item.ano || "Ano não informado")}</p></div><span class="pill pill-lavender">${esc(item.status)}</span></div>
              <div class="contest-meta"><span><b>Banca:</b> ${esc(item.banca)}</span><span><b>Edital:</b> ${esc(item.edital || "Não informado")}</span></div>
              ${item.disciplinas?.length ? `<div class="subject-tags">${item.disciplinas.map(d => `<span class="subject-tag">${esc(d)}</span>`).join("")}</div>` : ""}
              <div class="form-actions"><button class="btn btn-ghost btn-sm" type="button" data-delete="${esc(item.id)}">Excluir</button></div>
            </article>`).join("") : '<div class="card empty-state">Nenhum concurso cadastrado. Use o formulário acima para começar.</div>'}
        </div>`;

      root.querySelector("#form-concurso").addEventListener("submit", (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const nome = String(form.get("nome") || "").trim();
        const banca = String(form.get("banca") || "").trim();
        if (!nome || !banca) return;
        const disciplinas = String(form.get("disciplinas") || "").split("\n").map(v => v.trim()).filter(Boolean);
        state.concursos = state.concursos || [];
        state.concursos.push({
          id: (window.crypto?.randomUUID?.() || `c-${Date.now()}`),
          nome, banca, cargo: String(form.get("cargo") || "").trim(),
          edital: String(form.get("edital") || "").trim(),
          ano: String(form.get("ano") || "").trim(),
          status: String(form.get("status") || "Em preparação"), disciplinas
        });
        window.App.saveState();
        this.render(root, state);
        window.App.toast("Concurso cadastrado.");
      });
      root.querySelectorAll("[data-delete]").forEach(button => {
        button.addEventListener("click", () => {
          state.concursos = (state.concursos || []).filter(item => item.id !== button.dataset.delete);
          window.App.saveState();
          this.render(root, state);
          window.App.toast("Concurso removido.");
        });
      });
    }
  };
})();
