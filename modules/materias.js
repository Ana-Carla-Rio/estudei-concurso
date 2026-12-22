
(function () {
  // =========================================
  // CADASTRO ÚNICO DE MATÉRIAS E TÓPICOS
  // =========================================

  window.MATERIAS_COMPARTILHADAS = [
    {
      id: "portugues",
      nome: "Português",
      concursos: ["sp-aguas", "cetesb", "trf3", "trt4", "saude-fns", "saude-admin", "tjsp"],
      topicos: [
        {
          id: "pt-interpretacao",
          titulo: "Interpretação de textos",
          resumo: [
            "Diferencie compreensão (o que está explícito no texto) de interpretação (o que se deduz logicamente).",
            "Atenção a palavras restritivas: apenas, somente, nunca, sempre, exceto."
          ],
          pegadinha: "Não extrapole além do que o texto autoriza com base em opinião pessoal."
        },
        { id: "pt-ortografia", titulo: "Ortografia", resumo: [], pegadinha: "" },
        { id: "pt-acentuacao", titulo: "Acentuação", resumo: [], pegadinha: "" },
        { id: "pt-classes", titulo: "Classes de palavras", resumo: [], pegadinha: "" },
        { id: "pt-concordancia", titulo: "Concordância verbal e nominal", resumo: [], pegadinha: "" },
        { id: "pt-regencia", titulo: "Regência", resumo: [], pegadinha: "" },
        { id: "pt-crase", titulo: "Crase", resumo: [], pegadinha: "" },
        { id: "pt-pontuacao", titulo: "Pontuação", resumo: [], pegadinha: "" },
        { id: "pt-redacao-oficial", titulo: "Redação oficial", resumo: [], pegadinha: "" }
      ]
    },
    {
      id: "direito-administrativo",
      nome: "Direito Administrativo",
      concursos: ["sp-aguas", "trf3", "trt4", "saude-fns", "saude-admin", "tjsp"],
      topicos: [
        {
          id: "da-atos-autotutela",
          titulo: "Atos administrativos e autotutela",
          resumo: [
            "Requisitos do ato: CO-FI-FO-MO-OB (Competência, Finalidade, Forma, Motivo, Objeto).",
            "Autotutela (Súmula 473 STF): anulação por ilegalidade (ex tunc) e revogação por mérito (ex nunc)."
          ],
          pegadinha: "O Judiciário não revoga ato discricionário legal por conveniência/oportunidade."
        },
        {
          id: "da-lai",
          titulo: "LAI (Lei 12.527/2011) e publicidade",
          resumo: [],
          pegadinha: ""
        }
      ]
    },
    {
      id: "legislacao-lgpd-licitacoes",
      nome: "Legislação (LGPD & Licitações)",
      concursos: ["sp-aguas", "saude-fns", "saude-admin", "tjsp"],
      topicos: [
        {
          id: "leg-14133-pregao",
          titulo: "Lei 14.133/2021 — Pregão e modalidades",
          resumo: [
            "Modalidades: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo.",
            "Pregão é obrigatório para bens e serviços comuns."
          ],
          pegadinha: "Tomada de preços e Convite não existem mais na Lei 14.133/2021."
        },
        {
          id: "leg-lgpd-principios",
          titulo: "LGPD — Princípios e papéis",
          resumo: [
            "Controlador decide sobre o tratamento; Operador executa em nome do controlador.",
            "Necessidade: limitar o tratamento ao mínimo necessário para a finalidade."
          ],
          pegadinha: "Não confunda necessidade (mínimo de dados) com adequação (compatibilidade)."
        }
      ]
    },
    {
      id: "governanca-ti",
      nome: "Governança de TI",
      concursos: ["sp-aguas", "cetesb", "trf3", "trt4"],
      topicos: [
        {
          id: "gov-itil4",
          titulo: "ITIL 4 — Incidentes vs. Problemas",
          resumo: [],
          pegadinha: ""
        },
        {
          id: "gov-cobit",
          titulo: "COBIT 2019 — Domínios EDM e APO",
          resumo: [],
          pegadinha: ""
        }
      ]
    },
    {
      id: "sql-dados",
      nome: "Banco de Dados & SQL",
      concursos: ["cetesb", "trt4", "saude-fns"],
      topicos: [
        {
          id: "sql-group-having",
          titulo: "GROUP BY, HAVING e propriedades ACID",
          resumo: [],
          pegadinha: ""
        }
      ]
    },
    {
      id: "raciocinio-logico",
      nome: "Raciocínio Lógico",
      concursos: ["sp-aguas", "trt4", "tjsp"],
      topicos: [
        {
          id: "rl-equivalencias",
          titulo: "Equivalências e negações lógicas",
          resumo: [
            "Equivalência de p -> q: ~q -> ~p (contrapositiva) ou ~p v q.",
            "Negação de p -> q: p ^ ~q (regra do MANÉ)."
          ],
          pegadinha: "A negação de 'Se p, então q' nunca é outro 'Se... então...'."
        }
      ]
    }
  ];

  // =========================================
  // FUNÇÕES AUXILIARES
  // =========================================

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

  function nomeConcurso(id) {
    const concurso = obterConcursos().find(function (item) {
      return item.id === id;
    });

    if (concurso) return concurso.orgao;

    if (id === "tjsp") return "TJSP (cadastro pendente)";

    return id;
  }

  function garantirEstado(state) {
    if (
      !state.materiasConcluidas ||
      typeof state.materiasConcluidas !== "object" ||
      Array.isArray(state.materiasConcluidas)
    ) {
      state.materiasConcluidas = {};
    }
  }

  // =========================================
  // RENDERIZAR UMA MATÉRIA
  // =========================================

  function renderMateria(materia, state) {
    const topicos = Array.isArray(materia.topicos)
      ? materia.topicos
      : [];

    const concluidos = topicos.filter(function (topico) {
      return Boolean(state.materiasConcluidas[topico.id]);
    }).length;

    const percentual = topicos.length
      ? Math.round((concluidos / topicos.length) * 100)
      : 0;

    const concursos = materia.concursos.map(nomeConcurso);

    return `
      <article class="card" style="margin-bottom:16px;">

        <div style="
          display:flex;
          justify-content:space-between;
          align-items:flex-start;
          gap:12px;
          flex-wrap:wrap;
        ">
          <div>
            <h2 style="margin:0 0 6px;">
              ${esc(materia.nome)}
            </h2>

            <p class="muted">
              Compartilhada entre ${materia.concursos.length}
              vínculos de concurso.
            </p>
          </div>

          <span class="pill pill-lavender">
            ${concluidos}/${topicos.length} tópicos
          </span>
        </div>

        <div class="progress-track">
          <div class="progress-fill"
            style="width:${percentual}%;">
          </div>
        </div>

        <small class="muted">
          ${percentual}% concluído
        </small>

        <details style="margin-top:16px;">
          <summary style="
            cursor:pointer;
            font-weight:600;
            padding:8px 0;
          ">
            Ver tópicos e concursos associados
          </summary>

          <div style="
            display:flex;
            flex-wrap:wrap;
            gap:7px;
            margin:12px 0;
          ">
            ${concursos.map(function (nome) {
              return `
                <span class="pill pill-sky">
                  ${esc(nome)}
                </span>
              `;
            }).join("")}
          </div>

          <div style="display:grid;gap:12px;margin-top:16px;">
            ${topicos.map(function (topico) {
              const marcado = Boolean(
                state.materiasConcluidas[topico.id]
              );

              return `
                <div style="
                  border:1px solid var(--border-soft);
                  border-radius:var(--radius-sm);
                  padding:13px;
                ">
                  <label style="
                    display:flex;
                    align-items:flex-start;
                    gap:10px;
                    cursor:pointer;
                  ">
                    <input
                      type="checkbox"
                      data-topico-id="${esc(topico.id)}"
                      ${marcado ? "checked" : ""}
                      style="margin-top:5px;"
                    />

                    <strong style="
                      ${marcado
                        ? "text-decoration:line-through;opacity:.6;"
                        : ""}
                    ">
                      ${esc(topico.titulo)}
                    </strong>
                  </label>

                  ${topico.resumo && topico.resumo.length ? `
                    <div style="margin:10px 0 0 27px;">
                      <strong class="muted">Resumo</strong>
                      <ul style="padding-left:18px;margin:5px 0;">
                        ${topico.resumo.map(function (item) {
                          return `<li>${esc(item)}</li>`;
                        }).join("")}
                      </ul>
                    </div>
                  ` : ""}

                  ${topico.pegadinha ? `
                    <div style="
                      margin:10px 0 0 27px;
                      padding:10px;
                      border-radius:var(--radius-sm);
                      background:var(--pastel-peach);
                      color:var(--pastel-peach-ink);
                    ">
                      <strong>Pegadinha de prova:</strong>
                      ${esc(topico.pegadinha)}
                    </div>
                  ` : ""}
                </div>
              `;
            }).join("")}
          </div>
        </details>

      </article>
    `;
  }

  // =========================================
  // RENDERIZAR TELA DE MATÉRIAS
  // =========================================

  function render(container, state) {
    if (!container) return;

    const safeState = state || window.App?.state || {};

    garantirEstado(safeState);

    const materias = window.MATERIAS_COMPARTILHADAS;

    if (!Array.isArray(materias) || !materias.length) {
      container.innerHTML = `
        <div class="card">
          <h2>Nenhuma matéria cadastrada</h2>
        </div>
      `;
      return;
    }

    const totalTopicos = materias.reduce(function (total, materia) {
      return total + materia.topicos.length;
    }, 0);

    const totalConcluidos = materias.reduce(function (total, materia) {
      return total + materia.topicos.filter(function (topico) {
        return Boolean(safeState.materiasConcluidas[topico.id]);
      }).length;
    }, 0);

    const percentualGeral = totalTopicos
      ? Math.round((totalConcluidos / totalTopicos) * 100)
      : 0;

    container.innerHTML = `
      <section class="card card-pastel-lavender"
        style="margin-bottom:18px;">

        <h2 style="margin-top:0;">
          Meu conteúdo programático
        </h2>

        <p>
          Cadastre e acompanhe cada matéria uma única vez.
          O progresso de um tópico é compartilhado entre
          todos os concursos associados.
        </p>

        <div class="grid-kpi">
          <div>
            <div class="kpi-label">Matérias</div>
            <div class="kpi-value">${materias.length}</div>
          </div>

          <div>
            <div class="kpi-label">Tópicos concluídos</div>
            <div class="kpi-value">
              ${totalConcluidos}/${totalTopicos}
            </div>
          </div>

          <div>
            <div class="kpi-label">Progresso geral</div>
            <div class="kpi-value">${percentualGeral}%</div>
          </div>
        </div>

        <div class="progress-track">
          <div class="progress-fill"
            style="width:${percentualGeral}%;">
          </div>
        </div>
      </section>

      <div style="display:grid;gap:14px;">
        ${materias.map(function (materia) {
          return renderMateria(materia, safeState);
        }).join("")}
      </div>
    `;

    // Salvar progresso compartilhado.
    container.querySelectorAll("[data-topico-id]")
      .forEach(function (checkbox) {
        checkbox.addEventListener("change", function () {
          const topicoId = checkbox.dataset.topicoId;

          safeState.materiasConcluidas[topicoId] =
            checkbox.checked;

          window.App?.saveState?.();

          render(container, safeState);

          window.App?.toast?.(
            checkbox.checked
              ? "Tópico marcado como estudado."
              : "Tópico desmarcado."
          );
        });
      });
  }

  window.ModuloMaterias = {
    render: render
  };

})();
