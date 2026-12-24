window.ModuloProgresso = {
  render(container, state) {
    const banco = window.BANCO_QUESTOES || [];
    const respostas = Object.values(state.respostas || {});
    const acertos = respostas.filter((r) => r.correta).length;
    const taxa = respostas.length ? Math.round((acertos / respostas.length) * 100) : 0;

    const disciplinas = [...new Set(banco.map((q) => q.disciplina))];
    const linhas = disciplinas.map((disc) => {
      const qs = banco.filter((q) => q.disciplina === disc);
      const feitas = qs.filter((q) => state.respostas[q.id]);
      const certas = feitas.filter((q) => state.respostas[q.id].correta).length;
      const pct = feitas.length ? Math.round((certas / feitas.length) * 100) : 0;
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;gap:12px;">
            <strong>${disc}</strong>
            <span class="pill pill-sky">${certas}/${feitas.length} acertos (${pct}%)</span>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join("");

    container.innerHTML = `
      <div class="grid-kpi">
        <div class="card card-pastel-mint">
          <div class="kpi-label">Questões respondidas</div>
          <div class="kpi-value">${respostas.length}/${banco.length}</div>
        </div>
        <div class="card card-pastel-peach">
          <div class="kpi-label">Taxa de acerto</div>
          <div class="kpi-value">${taxa}%</div>
        </div>
        <div class="card card-pastel-sky">
          <div class="kpi-label">Minutos de foco</div>
          <div class="kpi-value">${state.minutosFoco} min</div>
        </div>
        <div class="card card-pastel-rose">
          <div class="kpi-label">Simulados concluídos</div>
          <div class="kpi-value">${state.simulados.length}</div>
        </div>
      </div>
      <div style="display:grid;gap:12px;">${linhas}</div>
    `;
  }
};
