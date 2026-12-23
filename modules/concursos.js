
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

  function dataParaNumero(data) {
    if (!data || !/^\d{2}\/\d{2}\/\d{4}$/.test(data)) {
      return Number.MAX_SAFE_INTEGER;
    }

    const partes = data.split("/");
    return Number(partes[2] + partes[1] + partes[0]);
  }

  function ordenarConcursos(concursos) {
    return [...concursos].sort(function (a, b) {
      return dataParaNumero(a.janelaProva) -
        dataParaNumero(b.janelaProva);
    });
  }

  function normalizarResposta(raw, questao) {
    if (raw === undefined || raw === null) return null;

    if (typeof raw === "number") {
      return {
        escolhida: raw,
        correta: raw === questao.correta
      };
    }

    if (
      typeof raw === "object" &&
      typeof raw.escolhida === "number"
    ) {
      return {
        escolhida: raw.escolhida,
        correta: typeof raw.correta === "boolean"
          ? raw.correta
          : raw.escolhida === questao.correta
      };
    }

    return null;
  }

  function aulaEmPreparacao(aula) {
    if (!aula) return true;

    return aula.emPreparacao === true ||
      aula.status === "em_preparacao" ||
      !aula.titulo ||
      !String(aula.titulo).trim();
  }

  function calcularDesempenhoQuestoes(concurso, banco, respostas) {
    const pesos = Array.isArray(concurso.pesos)
      ? concurso.pesos
      : [];

    const relacionadas = banco.filter(function (questao) {
      return pesos.some(function (peso) {
        return peso.disciplina === questao.disciplina ||
          peso.disciplina.includes(questao.disciplina) ||
          questao.disciplina.includes(peso.disciplina);
      });
    });

    let feitas = 0;
    let acertos = 0;

    relacionadas.forEach(function (questao) {
      const resposta = normalizarResposta(
        respostas[questao.id],
        questao
      );

      if (!resposta) return;

      feitas++;

      if (resposta.correta) acertos++;
    });

    return {
      feitas: feitas,
      total: relacionadas.length,
      acertos: acertos,
      erros: feitas - acertos,
      pct: feitas
        ? Math.round((acertos / feitas) * 100)
        : 0
    };
  }

  const localState = {
    abertoId: null,
    container: null,
    state: null
  };

  function renderDocumentos(concurso) {
    const documentos = Array.isArray(concurso.documentos)
      ? concurso.documentos
      : [];

    if (!documentos.length) {
      return `
        <section style="margin:16px 0;">
          <h3>Editais e documentos oficiais</h3>
          <p class="muted">
            Nenhum documento cadastrado até o momento.
          </p>
        </section>
      `;
    }

    return `
      <section style="margin:16px 0;">
        <h3>Editais e documentos oficiais</h3>

        <div style="display:flex;flex-direction:column;gap:9px;">
          ${documentos.map(function (documento) {
            if (!documento.url) return "";

            return `
              <div style="
                display:flex;
                align-items:center;
                justify-content:space-between;
                gap:12px;
                flex-wrap:wrap;
                padding:11px;
                border:1px solid var(--border-soft);
                border-radius:var(--radius-sm);
              ">
                <div>
                  <strong>
                    ${esc(documento.nome || "Documento oficial")}
                  </strong>

                  <div>
                    <small class="muted">
                      ${esc(documento.tipo || "Documento")}
                    </small>
                  </div>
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
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderCargos(concurso) {
    const cargos = Array.isArray(concurso.cargos)
      ? concurso.cargos
      : [];

    if (!cargos.length) return "";

    return `
      <section style="margin:14px 0;">
        <h3>Cargos acompanhados</h3>

        <div style="display:grid;gap:8px;">
          ${cargos.map(function (cargo) {
            return `
              <div style="
                padding:11px;
                border:1px solid var(--border-soft);
                border-radius:var(--radius-sm);
              ">
                <strong>${esc(cargo.cargo || "Cargo")}</strong>

                ${cargo.escolaridade ? `
                  <div class="muted">
                    ${esc(cargo.escolaridade)}
                  </div>
                ` : ""}

                ${cargo.dataProva ? `
                  <div style="margin-top:5px;">
                    <span class="pill pill-sky">
                      Prova: ${esc(cargo.dataProva)}
                    </span>
                  </div>
                ` : ""}
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function renderCartao(concurso, state, banco, respostas, detalhe) {
    const aulas = Array.isArray(concurso.aulas)
      ? concurso.aulas
      : [];

    const disponiveis = aulas.filter(function (aula) {
      return !aulaEmPreparacao(aula);
    });

    const concluidas = disponiveis.filter(function (aula) {
      return Boolean(
        state.aulasConcluidas[
          concurso.id + ":" + aula.id
        ]
      );
    }).length;

    const pctAulas = disponiveis.length
      ? Math.round((concluidas / disponiveis.length) * 100)
      : 0;

    const estatisticas = calcularDesempenhoQuestoes(
      concurso,
      banco,
      respostas
    );

    return `
      <article class="card" data-concurso-card="${esc(concurso.id)}">

        <div style="
          display:flex;
          justify-content:space-between;
          align-items:flex-start;
          gap:12px;
          flex-wrap:wrap;
          margin-bottom:12px;
        ">
          <div>
            <h2 style="margin:0;font-size:1.3rem;">
              ${esc(concurso.orgao)}
            </h2>

            <p class="muted" style="margin:5px 0;">
              <strong>Cargo:</strong>
              ${esc(concurso.cargo || "A confirmar")}
            </p>
          </div>

          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="pill pill-lavender">
              ${esc(concurso.banca || "Banca a confirmar")}
            </span>

            <span class="pill pill-sky">
              Prova: ${esc(concurso.janelaProva || "Data a confirmar")}
            </span>

            <span class="pill pill-peach">
              Prioridade: ${esc(concurso.prioridade || "Média")}
            </span>
          </div>
        </div>

        ${renderCargos(concurso)}

        <p class="muted">
          <strong>Foco atual:</strong>
          ${esc(concurso.focoAtual || "Em definição")}
        </p>

        ${renderDocumentos(concurso)}

        <div class="grid-kpi" style="margin:15px 0;">

          <div class="card card-pastel-mint" style="padding:12px;">
            <div class="kpi-label">Aulas concluídas</div>

            <strong style="font-size:1.2rem;">
              ${concluidas}/${disponiveis.length}
            </strong>

            <div class="progress-track">
              <div class="progress-fill"
                style="width:${pctAulas}%">
              </div>
            </div>

            <small>${pctAulas}% concluído</small>
          </div>

          <div class="card card-pastel-sky" style="padding:12px;">
            <div class="kpi-label">Aproveitamento em questões</div>

            <strong style="font-size:1.2rem;">
              ${estatisticas.pct}%
            </strong>

            <div class="progress-track">
              <div class="progress-fill"
                style="width:${estatisticas.pct}%">
              </div>
            </div>

            <small>
              ${estatisticas.acertos} acertos de
              ${estatisticas.feitas} respondidas
            </small>
          </div>

        </div>

        <section style="margin-bottom:16px;">
          <h3>Disciplinas e pesos</h3>

          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            ${(concurso.pesos || []).map(function (peso) {
              return `
                <span class="pill pill-lavender">
                  ${esc(peso.disciplina)} · ${esc(peso.peso)}%
                </span>
              `;
            }).join("")}
          </div>

          <small class="muted">
            Pesos utilizados no planejamento de estudos.
          </small>
        </section>

        <section style="margin-bottom:16px;">
          <h3>
            Aulas cadastradas
            (${concluidas}/${disponiveis.length} concluídas)
          </h3>

          ${aulas.length ? `
            <div style="display:grid;gap:9px;">
              ${aulas.map(function (aula, indice) {
                const idAula = aula.id || "aula-" + indice;
                const chave = concurso.id + ":" + idAula;
                const emPreparacao = aulaEmPreparacao(aula);
                const marcada =
                  !emPreparacao &&
                  Boolean(state.aulasConcluidas[chave]);

                if (emPreparacao) {
                  return `
                    <div style="
                      padding:10px;
                      border:1px dashed var(--border-soft);
                      border-radius:var(--radius-sm);
                    ">
                      <strong>
                        ${esc(aula.disciplina || "Geral")}:
                      </strong>

                      ${esc(aula.titulo || "Aula sem título")}

                      <span class="pill pill-peach">
                        Conteúdo em preparação
                      </span>
                    </div>
                  `;
                }

                return `
                  <label style="
                    display:flex;
                    align-items:center;
                    gap:9px;
                    cursor:pointer;
                    padding:7px 2px;
                  ">
                    <input
                      type="checkbox"
                      data-aula-chave="${esc(chave)}"
                      ${marcada ? "checked" : ""}
                    />

                    <span style="
                      ${marcada
                        ? "text-decoration:line-through;opacity:.6;"
                        : ""}
                    ">
                      <strong>
                        ${esc(aula.disciplina || "Geral")}:
                      </strong>

                      ${esc(aula.titulo)}
                    </span>
                  </label>
                `;
              }).join("")}
            </div>
          ` : `
            <p class="muted">
              Nenhuma aula cadastrada.
              Conteúdo em preparação.
            </p>
          `}
        </section>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          ${detalhe
            ? `
              <button
                class="btn btn-ghost btn-sm"
                id="btn-voltar-concursos"
                type="button"
              >
                ← Voltar para todos os concursos
              </button>
            `
            : `
              <button
                class="btn btn-mint btn-sm"
                data-abrir-concurso="${esc(concurso.id)}"
                type="button"
              >
                Abrir concurso →
              </button>
            `
          }
        </div>

      </article>
    `;
  }

  function render(container, state) {
    if (!container) return;

    const safeState = state || window.App?.state || {};

    safeState.aulasConcluidas =
      safeState.aulasConcluidas || {};

    safeState.respostas =
      safeState.respostas || {};

    safeState.respostasBanco =
      safeState.respostasBanco || {};

    localState.container = container;
    localState.state = safeState;

    const concursosOriginais =
      Array.isArray(window.CONCURSOS_ALVO)
        ? window.CONCURSOS_ALVO
        : [];

    const concursos = ordenarConcursos(concursosOriginais);

    if (!concursos.length) {
      container.innerHTML = `
        <section class="card">
          <h2>Nenhum concurso cadastrado</h2>
          <p>
            Verifique se o arquivo dados-concursos.js
            foi carregado corretamente.
          </p>
        </section>
      `;
      return;
    }

    const banco = Array.isArray(window.BANCO_QUESTOES)
      ? window.BANCO_QUESTOES
      : [];

    const respostas = {
      ...safeState.respostas,
      ...safeState.respostasBanco
    };

    const concursoAberto = localState.abertoId
      ? concursos.find(function (concurso) {
          return concurso.id === localState.abertoId;
        })
      : null;

    if (concursoAberto) {
      container.innerHTML = `
        <div style="display:grid;gap:14px;">
          ${renderCartao(
            concursoAberto,
            safeState,
            banco,
            respostas,
            true
          )}
        </div>
      `;
    } else {
      container.innerHTML = `
        <section class="card">
          <h2>Meus concursos</h2>

          <p class="muted">
            Concursos organizados pela data da prova,
            da mais próxima para a mais distante.
          </p>

          <span class="pill pill-lavender">
            ${concursos.length} concursos cadastrados
          </span>
        </section>

        <div class="schedule-grid"
          style="
            grid-template-columns:repeat(
              auto-fit,
              minmax(300px,1fr)
            );
            gap:16px;
          "
        >
          ${concursos.map(function (concurso) {
            return renderCartao(
              concurso,
              safeState,
              banco,
              respostas,
              false
            );
          }).join("")}
        </div>
      `;
    }

    container.querySelectorAll("[data-abrir-concurso]")
      .forEach(function (botao) {
        botao.addEventListener("click", function () {
          localState.abertoId =
            botao.dataset.abrirConcurso;

          render(container, safeState);
        });
      });

    container.querySelector(
      "#btn-voltar-concursos"
    )?.addEventListener("click", function () {
      localState.abertoId = null;
      render(container, safeState);
    });

    container.querySelectorAll(
      "input[data-aula-chave]"
    ).forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        safeState.aulasConcluidas[
          checkbox.dataset.aulaChave
        ] = checkbox.checked;

        window.App?.saveState?.();

        render(container, safeState);
      });
    });
  }

  window.ModuloConcursos = {
    render: render
  };

  window.renderConcursos = render;

})();
