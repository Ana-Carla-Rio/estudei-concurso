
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

  function render(container) {
    if (!container) return;

    const concursos = Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];

    const documentos = [];

    concursos.forEach(function (concurso) {
      const lista = Array.isArray(concurso.documentos)
        ? concurso.documentos
        : [];

      lista.forEach(function (documento) {
        if (!documento.url) return;

        documentos.push({
          concurso: concurso.orgao,
          banca: concurso.banca || "Não informada",
          nome: documento.nome || "Documento oficial",
          tipo: documento.tipo || "Documento",
          url: documento.url
        });
      });
    });

    container.innerHTML = `
      <section class="card card-pastel-lavender"
        style="margin-bottom:16px;">

        <h2 style="margin-top:0;">
          Biblioteca de Estudos
        </h2>

        <p>
          Reúna editais e documentos oficiais utilizados
          na sua preparação.
        </p>

        <div class="grid-kpi">
          <div>
            <div class="kpi-label">Concursos cadastrados</div>
            <div class="kpi-value">${concursos.length}</div>
          </div>

          <div>
            <div class="kpi-label">Documentos disponíveis</div>
            <div class="kpi-value">${documentos.length}</div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Documentos oficiais</h2>

        <p class="muted">
          Materiais organizados por concurso e banca.
        </p>

        ${documentos.length ? `
          <div style="display:grid;gap:12px;">

            ${documentos.map(function (documento) {
              return `
                <article style="
                  padding:14px;
                  border:1px solid var(--border-soft);
                  border-radius:var(--radius-sm);
                ">

                  <div style="
                    display:flex;
                    justify-content:space-between;
                    gap:12px;
                    flex-wrap:wrap;
                  ">

                    <div>
                      <strong>
                        ${esc(documento.nome)}
                      </strong>

                      <p class="muted" style="margin:5px 0;">
                        ${esc(documento.concurso)}
                        · ${esc(documento.banca)}
                      </p>

                      <small class="muted">
                        ${esc(documento.tipo)}
                      </small>
                    </div>

                    <a
                      class="btn btn-ghost btn-sm"
                      href="${esc(documento.url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Abrir documento ↗
                    </a>

                  </div>
                </article>
              `;
            }).join("")}

          </div>
        ` : `
          <p class="muted">
            Nenhum documento cadastrado.
          </p>
        `}
      </section>

      <section class="card" style="margin-top:16px;">
        <h2>Matérias compartilhadas</h2>

        <p>
          Os conteúdos comuns ficam cadastrados uma única vez
          na área Matérias. O progresso é acompanhado naquela seção.
        </p>

        <button
          class="btn btn-mint"
          id="biblioteca-ir-materias"
          type="button"
        >
          Abrir matérias →
        </button>
      </section>
    `;

    container.querySelector("#biblioteca-ir-materias")
      ?.addEventListener("click", function () {
        window.App?.switchView("materias");
      });
  }

  window.ModuloBiblioteca = {
    render: render
  };
})();
