
(function () {
  "use strict";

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

  function obterApostilas() {
    return Array.isArray(window.APOSTILAS_BIBLIOTECA)
      ? window.APOSTILAS_BIBLIOTECA
      : [];
  }

  function obterCapitulos(apostila) {
    return Array.isArray(apostila.capitulos)
      ? apostila.capitulos
      : Array.isArray(apostila.modulos)
        ? apostila.modulos
        : [];
  }

  function obterSecoes(capitulo) {
    return Array.isArray(capitulo.secoes)
      ? capitulo.secoes
      : [];
  }

  function garantirEstado(state) {
    if (!state.bibliotecaConcluidos ||
        typeof state.bibliotecaConcluidos !== "object" ||
        Array.isArray(state.bibliotecaConcluidos)) {
      state.bibliotecaConcluidos = {};
    }

    if (!state.bibliotecaExercicios ||
        typeof state.bibliotecaExercicios !== "object" ||
        Array.isArray(state.bibliotecaExercicios)) {
      state.bibliotecaExercicios = {};
    }
  }

  function salvar(state) {
    window.App.state = state;
    window.App.saveState();
  }

  function chaveCapitulo(apostila, capitulo) {
    return apostila.id + "::" + capitulo.id;
  }

  // =========================================
  // TELA PRINCIPAL
  // =========================================

  function render(container, state) {
    if (!container) return;

    const safeState = state || window.App.state || {};
    garantirEstado(safeState);

    const apostilas = obterApostilas();

    if (!apostilas.length) {
      container.innerHTML = `
        <section class="card">
          <h2>Biblioteca de Estudos</h2>
          <p>Nenhuma apostila foi encontrada.</p>
          <p class="muted">
            Verifique o arquivo modules/apostilas-sp-aguas.js.
          </p>
        </section>
      `;
      return;
    }

    const totalCapitulos = apostilas.reduce(
      (total, apostila) =>
        total + obterCapitulos(apostila).length,
      0
    );

    const totalConcluidos = Object.values(
      safeState.bibliotecaConcluidos
    ).filter(Boolean).length;

    container.innerHTML = `
      <section class="card card-pastel-lavender"
        style="margin-bottom:18px;">

        <h2 style="margin-top:0;">
          Minha Biblioteca de Estudos
        </h2>

        <p>
          Apostilas, teoria, exemplos práticos e exercícios
          organizados por concurso e disciplina.
        </p>

        <div class="grid-kpi">
          <div>
            <div class="kpi-label">Apostilas</div>
            <div class="kpi-value">${apostilas.length}</div>
          </div>

          <div>
            <div class="kpi-label">Capítulos</div>
            <div class="kpi-value">${totalCapitulos}</div>
          </div>

          <div>
            <div class="kpi-label">Concluídos</div>
            <div class="kpi-value">${totalConcluidos}</div>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Apostilas disponíveis</h2>

        ${apostilas.map(function (apostila) {
          const capitulos = obterCapitulos(apostila);

          const concluidos = capitulos.filter(function (capitulo) {
            return safeState.bibliotecaConcluidos[
              chaveCapitulo(apostila, capitulo)
            ];
          }).length;

          const percentual = capitulos.length
            ? Math.round(concluidos / capitulos.length * 100)
            : 0;

          return `
            <article class="card"
              style="margin:14px 0;border:1px solid var(--border-soft);">

              <span class="pill pill-lavender">
                ${esc(apostila.orgao || "Material de estudos")}
              </span>

              ${apostila.eixo
                ? `<span class="pill pill-sky">${esc(apostila.eixo)}</span>`
                : ""}

              <h3>${esc(apostila.titulo)}</h3>

              ${apostila.subtitulo
                ? `<p class="muted">${esc(apostila.subtitulo)}</p>`
                : ""}

              <p class="muted">
                ${capitulos.length} capítulos
                ${apostila.banca ? " · Banca " + esc(apostila.banca) : ""}
              </p>

              <div class="progress-track">
                <div class="progress-fill"
                  style="width:${percentual}%;"></div>
              </div>

              <small class="muted">
                ${concluidos} de ${capitulos.length} concluídos
                (${percentual}%)
              </small>

              <div style="margin-top:16px;">
                <button type="button"
                  class="btn btn-primary"
                  data-abrir-apostila="${esc(apostila.id)}">
                  Abrir apostila
                </button>
              </div>
            </article>
          `;
        }).join("")}
      </section>
    `;

    container.querySelectorAll("[data-abrir-apostila]")
      .forEach(function (botao) {
        botao.addEventListener("click", function () {
          abrirApostila(
            container,
            safeState,
            botao.dataset.abrirApostila,
            0
          );
        });
      });
  }

  // =========================================
  // ABRIR APOSTILA
  // =========================================

  function abrirApostila(container, state, apostilaId, indice) {
    const apostila = obterApostilas().find(
      item => item.id === apostilaId
    );

    if (!apostila) {
      window.App.toast("Apostila não encontrada.");
      return;
    }

    const capitulos = obterCapitulos(apostila);

    if (!capitulos.length) {
      window.App.toast("Esta apostila não possui capítulos.");
      return;
    }

    const indiceAtual = Math.max(
      0,
      Math.min(indice, capitulos.length - 1)
    );

    const capitulo = capitulos[indiceAtual];
    const chave = chaveCapitulo(apostila, capitulo);

    const concluido = Boolean(
      state.bibliotecaConcluidos[chave]
    );

    const secoes = obterSecoes(capitulo);

    const ultimo = indiceAtual === capitulos.length - 1;

    container.innerHTML = `
      <section class="card card-pastel-lavender"
        style="margin-bottom:16px;">

        <button type="button"
          class="btn btn-ghost btn-sm"
          id="voltar-biblioteca">
          ← Voltar à Biblioteca
        </button>

        <h2 style="margin-top:18px;">
          ${esc(apostila.titulo)}
        </h2>

        <p class="muted">
          ${esc(apostila.orgao || "")}
          ${apostila.banca ? " · " + esc(apostila.banca) : ""}
        </p>

        <div class="progress-track">
          <div class="progress-fill"
            style="width:${((indiceAtual + 1) / capitulos.length) * 100}%;"></div>
        </div>

        <small class="muted">
          Capítulo ${indiceAtual + 1} de ${capitulos.length}
        </small>
      </section>

      <section class="card" style="margin-bottom:16px;">

        <h2>${esc(capitulo.titulo)}</h2>

        ${capitulo.subtitulo
          ? `<p class="muted">${esc(capitulo.subtitulo)}</p>`
          : ""}

        ${capitulo.resumoCurto
          ? `
            <div style="
              padding:12px;
              border-radius:10px;
              background:var(--surface-muted, #f1f1f5);
              margin:14px 0;
            ">
              <strong>Resumo do capítulo</strong>
              <p style="margin-bottom:0;">
                ${esc(capitulo.resumoCurto)}
              </p>
            </div>
          `
          : ""}

        ${secoes.map(renderSecao).join("")}

        <hr style="margin:24px 0;border:0;border-top:1px solid var(--border-soft);">

        <label style="
          display:flex;
          gap:10px;
          align-items:center;
          cursor:pointer;
        ">
          <input type="checkbox"
            id="capitulo-concluido"
            ${concluido ? "checked" : ""}>

          <strong>Marcar este capítulo como estudado</strong>
        </label>
      </section>

      ${ultimo ? renderExercicios(apostila, state) : ""}

      <div style="
        display:flex;
        justify-content:space-between;
        gap:12px;
        flex-wrap:wrap;
        margin:18px 0;
      ">

        <button type="button"
          class="btn btn-ghost"
          id="capitulo-anterior"
          ${indiceAtual === 0 ? "disabled" : ""}>
          ← Capítulo anterior
        </button>

        <button type="button"
          class="btn btn-primary"
          id="capitulo-proximo"
          ${ultimo ? "disabled" : ""}>
          Próximo capítulo →
        </button>
      </div>
    `;

    container.querySelector("#voltar-biblioteca")
      .addEventListener("click", function () {
        render(container, state);
      });

    container.querySelector("#capitulo-concluido")
      .addEventListener("change", function (event) {
        state.bibliotecaConcluidos[chave] =
          event.target.checked;

        salvar(state);

        window.App.toast(
          event.target.checked
            ? "Capítulo concluído!"
            : "Conclusão removida."
        );

        abrirApostila(
          container,
          state,
          apostilaId,
          indiceAtual
        );
      });

    container.querySelector("#capitulo-anterior")
      .addEventListener("click", function () {
        abrirApostila(
          container,
          state,
          apostilaId,
          indiceAtual - 1
        );
      });

    container.querySelector("#capitulo-proximo")
      .addEventListener("click", function () {
        abrirApostila(
          container,
          state,
          apostilaId,
          indiceAtual + 1
        );
      });

    conectarExercicios(container, apostila, state);
  }

  // =========================================
  // RENDERIZAR SEÇÕES
  // =========================================

  function renderSecao(secao) {
    let html = `<section style="margin:22px 0;">`;

    if (secao.heading) {
      html += `<h3>${esc(secao.heading)}</h3>`;
    }

    // Formato da apostila Banco de Dados
    if (Array.isArray(secao.paragrafos)) {
      html += secao.paragrafos.map(function (p) {
        return `<p style="line-height:1.8;">${esc(p)}</p>`;
      }).join("");
    }

    if (Array.isArray(secao.lista)) {
      html += `
        <ul style="line-height:1.9;padding-left:24px;">
          ${secao.lista.map(item =>
            `<li>${esc(item)}</li>`
          ).join("")}
        </ul>
      `;
    }

    // Formato da nova apostila
    if (secao.texto) {
      html += `<p style="line-height:1.8;">${esc(secao.texto)}</p>`;
    }

    if (Array.isArray(secao.bullets)) {
      html += `
        <ul style="line-height:1.9;padding-left:24px;">
          ${secao.bullets.map(item =>
            `<li>${esc(item)}</li>`
          ).join("")}
        </ul>
      `;
    }

    if (secao.alertaFgv) {
      html += `
        <div style="
          margin:16px 0;
          padding:14px;
          border-left:4px solid #9b72cf;
          border-radius:8px;
          background:var(--surface-muted, #f1f1f5);
        ">
          <strong>Atenção — FGV</strong>
          <p style="margin-bottom:0;">
            ${esc(secao.alertaFgv)}
          </p>
        </div>
      `;
    }

    if (secao.codigo || secao.codigoSql) {
      html += `
        <div style="margin:16px 0;">
          <strong>Exemplo prático</strong>
          <pre style="
            overflow-x:auto;
            padding:16px;
            border-radius:10px;
            background:var(--surface-muted, #f1f1f5);
            white-space:pre-wrap;
          "><code>${esc(secao.codigo || secao.codigoSql)}</code></pre>
        </div>
      `;
    }

    if (secao.tabela) {
      html += `
        <div style="overflow-x:auto;margin:16px 0;">
          <table style="width:100%;border-collapse:collapse;">
            <thead>
              <tr>
                ${(secao.tabela.colunas || []).map(coluna => `
                  <th style="
                    padding:12px;
                    text-align:left;
                    border:1px solid var(--border-soft);
                  ">${esc(coluna)}</th>
                `).join("")}
              </tr>
            </thead>

            <tbody>
              ${(secao.tabela.linhas || []).map(linha => `
                <tr>
                  ${linha.map(celula => `
                    <td style="
                      padding:12px;
                      border:1px solid var(--border-soft);
                    ">${esc(celula)}</td>
                  `).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    html += `</section>`;

    return html;
  }

  // =========================================
  // EXERCÍCIOS
  // =========================================

  function renderExercicios(apostila, state) {
    const exercicios = apostila.exercicios || [];

    if (!exercicios.length) return "";

    return `
      <section class="card" id="biblioteca-exercicios">

        <h2>Exercícios de fixação</h2>

        <p class="muted">
          Teste seus conhecimentos sobre esta apostila.
        </p>

        ${exercicios.map(function (questao, indice) {
          const chave = apostila.id + "::" + questao.id;

          const respostaSalva =
            state.bibliotecaExercicios[chave];

          return `
            <article style="
              padding:18px 0;
              border-bottom:1px solid var(--border-soft);
            ">

              <h3>
                ${esc(questao.enunciado)}
              </h3>

              <div style="
                display:grid;
                gap:10px;
                margin-top:14px;
              ">

                ${questao.opcoes.map(function (opcao, i) {
                  return `
                    <label style="
                      display:flex;
                      gap:10px;
                      align-items:flex-start;
                      cursor:pointer;
                    ">
                      <input type="radio"
                        name="questao-${esc(questao.id)}"
                        value="${i}"
                        ${Number(respostaSalva?.resposta) === i
                          ? "checked"
                          : ""}>

                      <span>${esc(opcao)}</span>
                    </label>
                  `;
                }).join("")}
              </div>

              <button type="button"
                class="btn btn-ghost btn-sm"
                style="margin-top:12px;"
                data-corrigir="${esc(questao.id)}">
                Conferir resposta
              </button>

              <div id="resultado-${esc(questao.id)}"
                style="margin-top:10px;"
                aria-live="polite">

                ${respostaSalva?.corrigida
                  ? renderResultado(questao, respostaSalva)
                  : ""}
              </div>
            </article>
          `;
        }).join("")}
      </section>
    `;
  }

  function renderResultado(questao, resposta) {
    return `
      <p style="font-weight:700;">
        ${resposta.acertou
          ? "Resposta correta!"
          : "Resposta incorreta."}
      </p>

      <p class="muted">
        Alternativa correta:
        ${esc(questao.opcoes[questao.correta])}
      </p>

      ${questao.comentario
        ? `<p>${esc(questao.comentario)}</p>`
        : ""}
    `;
  }

  // =========================================
  // CORRIGIR EXERCÍCIOS
  // =========================================

  function conectarExercicios(container, apostila, state) {
    container.querySelectorAll("[data-corrigir]")
      .forEach(function (botao) {
        botao.addEventListener("click", function () {
          const id = botao.dataset.corrigir;

          const questao = (apostila.exercicios || []).find(
            item => item.id === id
          );

          if (!questao) return;

          const selecionada = container.querySelector(
            `input[name="questao-${id}"]:checked`
          );

          const resultado = container.querySelector(
            "#resultado-" + id
          );

          if (!selecionada) {
            resultado.innerHTML = `
              <p style="color:#b45309;">
                Selecione uma alternativa antes de conferir.
              </p>
            `;
            return;
          }

          const resposta = Number(selecionada.value);
          const acertou = resposta === questao.correta;

          const chave = apostila.id + "::" + questao.id;

          state.bibliotecaExercicios[chave] = {
            resposta: resposta,
            corrigida: true,
            acertou: acertou
          };

          salvar(state);

          resultado.innerHTML = renderResultado(
            questao,
            state.bibliotecaExercicios[chave]
          );
        });
      });
  }

  // =========================================
  // EXPORTAR MÓDULO
  // =========================================

  window.ModuloBiblioteca = {
    render: render
  };

})();
