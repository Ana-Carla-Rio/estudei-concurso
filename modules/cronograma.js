window.ModuloCronograma = {
  render(container, state) {
    const dias = Object.keys(state.cronograma);
    container.innerHTML = `
      <div class="toolbar">
        <select id="cron-dia">
          ${dias.map((d) => `<option value="${d}">${d}</option>`).join("")}
        </select>
        <input id="cron-titulo" type="text" placeholder="Novo bloco de estudo..." style="flex:1;min-width:220px;" />
        <button class="btn btn-mint" id="cron-add" type="button">Adicionar</button>
      </div>
      <div class="schedule-grid">
        ${dias.map((dia) => `
          <div class="card">
            <h3 style="margin:0 0 10px;">${dia}</h3>
            <div style="display:grid;gap:8px;">
              ${(state.cronograma[dia] || []).map((item, idx) => `
                <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                  <input type="checkbox" data-dia="${dia}" data-idx="${idx}" ${item.feito ? "checked" : ""} />
                  <span style="${item.feito ? "text-decoration:line-through;opacity:0.65;" : ""}">${item.titulo}</span>
                </label>
              `).join("")}
            </div>
          </div>
        `).join("")}
      </div>
    `;

    container.querySelector("#cron-add")?.addEventListener("click", () => {
      const dia = container.querySelector("#cron-dia").value;
      const input = container.querySelector("#cron-titulo");
      const titulo = input.value.trim();
      if (!titulo) return;
      state.cronograma[dia].push({ titulo, feito: false });
      window.App.saveState();
      this.render(container, state);
    });

    container.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        const { dia, idx } = cb.dataset;
        state.cronograma[dia][Number(idx)].feito = cb.checked;
        window.App.saveState();
        this.render(container, state);
      });
    });
  }
};
