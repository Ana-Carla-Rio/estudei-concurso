
(function () {
  function esc(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, function (c) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[c];
    });
  }

  function obterConcursos() {
    return Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];
  }

  function obterMaterias() {
    return Array.isArray(window.MATERIAS_COMPARTILHADAS)
      ? window.MATERIAS_COMPARTILHADAS
      : [];
  }

  function garantirEstado(state) {
    if (!state.bibliotecaConcluidos ||
        typeof state.bibliotecaConcluidos !== "object" ||
        Array.isArray(state.bibliotecaConcluidos)) {
      state.bibliotecaConcluidos = {};
    }
  }

  function render(container, state) {
    if (!container) return;

    const safeState = state || window.App?.state || {};
    garantirEstado(safeState);

    const concursos = obterConcursos();
    const materias = obterMaterias();

    const selecionado = container.dataset.concursoSelecionado || "todos";

    const opcoes = concursos.map(function (c) {
      return `<option value="${esc(c.id)}"
        ${selecionado === c.id ? "selected" : ""}>
        ${esc(c.orgao)}
      </option>`;
    }).join("");

    const concursosFiltrados = selecionado === "todos"
      ? concursos
      : concursos.filter(c => c.id === selecionado);

    const materiasFiltradas = materias.filter(function (materia) {
      return selecionado === "todos" ||
        (materia.concursos || []).includes(selecionado);
    });

    let totalEspecificos = 0;
    let concluidosEspecificos = 0;

    concursosFiltrados.forEach(function (concurso) {
      (concurso.aulas || []).forEach(function (aula) {
        totalEspecificos++;
        if (safeState.bibliotecaConcluidos[
          concurso.id + "::" + aula.id
        ]) concluidosEspecificos++;
      });
    });

    const totalCompartilhados = materiasFiltradas.reduce(
      (total, materia) => total + (materia.topicos || []).length, 0
    );

    const docs = concursosFiltrados.flatMap(function (concurso) {
      return (concurso.documentos || [])
        .filter(doc => doc.url)
        .map(doc => ({
          ...doc,
          concurso: concurso.orgao,
          banca: concurso.banca || "Não informada"
        }));
    });

    container.innerHTML = `
      <section class="card card-pastel-lavender"
        style="margin-bottom:16px;">
        <h2 style="margin-top:0;">Minha Biblioteca de Estudos</h2>
        <p>Conteúdos compartilhados, preparação específica e documentos oficiais.</p>

        <label for="biblioteca-filtro"><strong>Selecionar concurso</strong></label>
        <select id="biblioteca-filtro" class="form-control"
          style="width:100%;max-width:520px;margin-top:8px;padding:10px;">
          <option value="todos" ${selecionado === "todos" ? "selected" : ""}>
            Todos os concursos
          </option>
          ${opcoes}
        </select>

        <div class="grid-kpi" style="margin-top:18px;">
          <div>
            <div class="kpi-label">Matérias compartilhadas</div>
            <div class="kpi-value">${materiasFiltradas.length}</div>
          </div>
          <div>
            <div class="kpi-label">Tópicos compartilhados</div>
            <div class="kpi-value">${totalCompartilhados}</div>
          </div>
          <div>
            <div class="kpi-label">Conteúdos específicos concluídos</div>
            <div class="kpi-value">${concluidosEspecificos}/${totalEspecificos}</div>
          </div>
          <div>
            <div class="kpi-label">Documentos oficiais</div>
            <div class="kpi-value">${docs.length}</div>
          </div>
        </div>
      </section>

      <section class="card" style="margin-bottom:16px;">
        <h2>1. Matérias compartilhadas</h2>
        <p class="muted">
          O progresso desses tópicos é compartilhado com a área Matérias.
        </p>

        ${materiasFiltradas.length ? materiasFiltradas.map(function (materia) {
          const topicos = materia.topicos || [];
          const concluidos = topicos.filter(t =>
            Boolean(safeState.materiasConcluidas?.[t.id])
          ).length;
          const percentual = topicos.length
            ? Math.round(concluidos / topicos.length * 100)
            : 0;

          return `
            <details style="border-bottom:1px solid var(--border-soft);padding:12px 0;">
              <summary style="cursor:pointer;font-weight:700;">
                ${esc(materia.nome)}
                <span class="pill pill-lavender">${percentual}%</span>
              </summary>
              <div class="progress-track" style="margin:10px 0;">
                <div class="progress-fill" style="width:${percentual}%;"></div>
              </div>
              ${topicos.map(function (topico) {
                const feito = Boolean(safeState.materiasConcluidas?.[topico.id]);
                return `
                  <p style="margin:8px 0;">
                    ${feito ? "✓" : "○"} ${esc(topico.titulo)}
                  </p>
                `;
              }).join("")}
              <button class="btn btn-ghost btn-sm"
                type="button" data-abrir-materias>
                Gerenciar progresso em Matérias
              </button>
            </details>
          `;
        }).join("") : `<p class="muted">Nenhuma matéria associada a este concurso.</p>`}
      </section>

      <section class="card" style="margin-bottom:16px;">
        <h2>2. Conteúdo específico por concurso</h2>
        <p class="muted">
          Marque cada aula ou tópico conforme concluir seus estudos.
        </p>

        ${concursosFiltrados.map(function (concurso) {
          const aulas = concurso.aulas || [];
          const concluidos = aulas.filter(a =>
            safeState.bibliotecaConcluidos[concurso.id + "::" + a.id]
          ).length;
          const percentual = aulas.length
            ? Math.round(concluidos / aulas.length * 100)
            : 0;

          return `
            <div style="margin:16px 0;padding:14px;border:1px solid var(--border-soft);border-radius:var(--radius-sm);">
              <h3 style="margin-top:0;">${esc(concurso.orgao)}</h3>
              <p class="muted">${esc(concurso.banca || "Banca não informada")}</p>
              <div class="progress-track">
                <div class="progress-fill" style="width:${percentual}%;"></div>
              </div>
              <small class="muted">${concluidos} de ${aulas.length} conteúdos concluídos · ${percentual}%</small>

              ${aulas.length ? aulas.map(function (aula) {
                const chave = concurso.id + "::" + aula.id;
                const feito = Boolean(safeState.bibliotecaConcluidos[chave]);

                return `
                  <label style="display:flex;gap:10px;align-items:flex-start;margin-top:12px;cursor:pointer;">
                    <input type="checkbox"
                      data-concurso-id="${esc(concurso.id)}"
                      data-aula-id="${esc(aula.id)}"
                      ${feito ? "checked" : ""}>
                    <span>
                      <strong style="${feito ? "text-decoration:line-through;opacity:.6;" : ""}">
                        ${esc(aula.titulo)}
                      </strong>
                      <small class="muted" style="display:block;">
                        ${esc(aula.disciplina || "Conteúdo específico")}
                      </small>
                    </span>
                  </label>
                `;
              }).join("") : `<p class="muted">Nenhuma aula cadastrada.</p>`}
            </div>
          `;
        }).join("")}
      </section>

      <section class="card">
        <h2>3. Editais e documentos oficiais</h2>
        ${docs.length ? docs.map(function (doc) {
          return `
            <article style="padding:12px 0;border-bottom:1px solid var(--border-soft);">
              <strong>${esc(doc.nome)}</strong>
              <p class="muted" style="margin:5px 0;">
                ${esc(doc.concurso)} · ${esc(doc.banca)} · ${esc(doc.tipo || "Documento")}
              </p>
              <a class="btn btn-ghost btn-sm"
                href="${esc(doc.url)}"
                target="_blank" rel="noopener noreferrer">
                Abrir documento ↗
              </a>
            </article>
          `;
        }).join("") : `<p class="muted">Nenhum documento cadastrado.</p>`}
      </section>
    `;

    container.querySelector("#biblioteca-filtro")
      ?.addEventListener("change", function (event) {
        container.dataset.concursoSelecionado = event.target.value;
        render(container, safeState);
      });

    container.querySelectorAll("[data-concurso-id]")
      .forEach(function (checkbox) {
        checkbox.addEventListener("change", function () {
          const chave =
            checkbox.dataset.concursoId + "::" +
            checkbox.dataset.aulaId;

          safeState.bibliotecaConcluidos[chave] = checkbox.checked;
          window.App?.saveState?.();
          render(container, safeState);
          window.App?.toast?.("Progresso da biblioteca atualizado.");
        });
      });

    container.querySelectorAll("[data-abrir-materias]")
      .forEach(function (botao) {
        botao.addEventListener("click", function () {
          window.App?.switchView("materias");
        });
      });
  }

  window.ModuloBiblioteca = { render: render };
})();
