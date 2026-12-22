
(function () {
  const BARALHO_PADRAO = [
    {
      id: "fc-1",
      disciplina: "Direito Constitucional",
      frente: "Art. 37, caput da CF/88 — Princípios expressos",
      verso: "LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência."
    },
    {
      id: "fc-2",
      disciplina: "Direito Administrativo",
      frente: "Autotutela administrativa (Súmulas 346 e 473 do STF)",
      verso: "A Administração pode anular seus próprios atos por ilegalidade e revogá-los por conveniência ou oportunidade."
    },
    {
      id: "fc-3",
      disciplina: "Legislação (Licitações)",
      frente: "Lei 14.133/2021 — Bens e serviços comuns",
      verso: "Modalidade obrigatória: Pregão."
    },
    {
      id: "fc-4",
      disciplina: "Legislação (LGPD)",
      frente: "Art. 6º, III — Princípio da necessidade",
      verso: "Limitação do tratamento de dados ao mínimo necessário para a realização de suas finalidades."
    },
    {
      id: "fc-5",
      disciplina: "Governança de TI",
      frente: "ITIL 4 — Incidente vs. Problema",
      verso: "Incidente é a interrupção não planejada; Problema é a causa raiz de um ou mais incidentes."
    },
    {
      id: "fc-6",
      disciplina: "Governança de TI",
      frente: "COBIT 2019 — Domínio APO",
      verso: "APO = Alinhar, Planejar e Organizar (estratégia, arquitetura, riscos e portfólio de TI)."
    },
    {
      id: "fc-7",
      disciplina: "Banco de Dados & SQL",
      frente: "WHERE vs. HAVING",
      verso: "WHERE filtra linhas antes do GROUP BY; HAVING filtra grupos após a agregação."
    },
    {
      id: "fc-8",
      disciplina: "Segurança da Informação",
      frente: "Integridade vs. MFA",
      verso: "Integridade garante que o dado não foi alterado sem autorização; MFA combina fatores distintos (conhecimento, posse, inerência)."
    },
    {
      id: "fc-9",
      disciplina: "Gestão de Projetos",
      frente: "EAP / WBS",
      verso: "Decomposição hierárquica do escopo do trabalho em pacotes entregáveis verificáveis."
    },
    {
      id: "fc-10",
      disciplina: "Raciocínio Lógico",
      frente: "Negação de p → q e contrapositiva",
      verso: "Negação: p ^ ~q (regra do MANÉ). Contrapositiva (equivalente): ~q → ~p."
    }
  ];

  const uiState = {
    disciplinaFiltro: "TODAS",
    indice: 0,
    mostrarVerso: false,
    mostrarForm: false
  };

  function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (caractere) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[caractere]);
  }

  function garantirEstado(state) {
    const safeState = state || window.App?.state || {};

    if (
      !safeState.flashcardsProgresso ||
      typeof safeState.flashcardsProgresso !== "object" ||
      Array.isArray(safeState.flashcardsProgresso)
    ) {
      safeState.flashcardsProgresso = {};
    }

    if (!Array.isArray(safeState.flashcardsCustom)) {
      safeState.flashcardsCustom = [];
    }

    return safeState;
  }

  function obterBaralho(safeState) {
    return [...BARALHO_PADRAO, ...safeState.flashcardsCustom];
  }

  function rotuloDominio(nivel) {
    if (nivel === "facil") {
      return { texto: "Dominado", cls: "pill-mint" };
    }

    if (nivel === "bom") {
      return { texto: "Em consolidação", cls: "pill-sky" };
    }

    if (nivel === "dificil") {
      return { texto: "Revisar logo", cls: "pill-peach" };
    }

    return { texto: "Novo", cls: "pill-lavender" };
  }

  function render(container, state) {
    if (!container) return;

    const safeState = garantirEstado(state);
    const baralhoCompleto = obterBaralho(safeState);

    const disciplinas = [
      "TODAS",
      ...new Set(baralhoCompleto.map((c) => c.disciplina))
    ];

    if (!disciplinas.includes(uiState.disciplinaFiltro)) {
      uiState.disciplinaFiltro = "TODAS";
    }

    const filtrados = uiState.disciplinaFiltro === "TODAS"
      ? baralhoCompleto
      : baralhoCompleto.filter(
          (c) => c.disciplina === uiState.disciplinaFiltro
        );

    if (uiState.indice >= filtrados.length) {
      uiState.indice = 0;
    }

    const cardAtual = filtrados[uiState.indice] || null;

    const progAtual = cardAtual
      ? safeState.flashcardsProgresso[cardAtual.id]
      : null;

    const dominio = rotuloDominio(progAtual?.nivel);

    const dominadosCount = baralhoCompleto.filter(
      (c) => safeState.flashcardsProgresso[c.id]?.nivel === "facil"
    ).length;

    const revisarCount = baralhoCompleto.filter(
      (c) => safeState.flashcardsProgresso[c.id]?.nivel === "dificil"
    ).length;

    container.innerHTML = `
      <div class="grid-kpi" style="margin-bottom:16px;">

        <div class="card card-pastel-lavender">
          <div class="kpi-label">Total de cartões</div>
          <div class="kpi-value">${baralhoCompleto.length}</div>
        </div>

        <div class="card card-pastel-mint">
          <div class="kpi-label">Dominados</div>
          <div class="kpi-value">${dominadosCount}</div>
        </div>

        <div class="card card-pastel-peach">
          <div class="kpi-label">Para revisar</div>
          <div class="kpi-value">${revisarCount}</div>
        </div>

      </div>

      <div
        class="toolbar"
        style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"
      >

        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">

          <select id="fc-disc" aria-label="Filtrar flashcards por disciplina">
            ${disciplinas.map((d) => `
              <option
                value="${escaparHTML(d)}"
                ${d === uiState.disciplinaFiltro ? "selected" : ""}
              >
                ${escaparHTML(d)}
              </option>
            `).join("")}
          </select>

          <button class="btn btn-ghost btn-sm" id="fc-prev" type="button">
            Anterior
          </button>

          <button class="btn btn-ghost btn-sm" id="fc-next" type="button">
            Próximo
          </button>

          <span class="pill pill-sky">
            ${filtrados.length ? `${uiState.indice + 1}/${filtrados.length}` : "0/0"}
          </span>

        </div>

        <button class="btn btn-mint btn-sm" id="fc-toggle-form" type="button">
          ${uiState.mostrarForm ? "Fechar formulário" : "+ Novo cartão"}
        </button>

      </div>

      ${uiState.mostrarForm ? `
        <article class="card" style="margin-bottom:16px;">

          <h2 style="margin:0 0 10px;font-size:1.05rem;">
            Criar flashcard
          </h2>

          <div style="display:grid;gap:10px;">

            <input
              id="fc-new-disc"
              type="text"
              maxlength="100"
              placeholder="Disciplina (ex.: Direito Administrativo)"
              value="${uiState.disciplinaFiltro !== "TODAS"
                ? escaparHTML(uiState.disciplinaFiltro)
                : ""}"
            />

            <input
              id="fc-new-frente"
              type="text"
              maxlength="300"
              placeholder="Frente (pergunta, artigo ou conceito)"
            />

            <textarea
              id="fc-new-verso"
              rows="3"
              maxlength="2000"
              placeholder="Verso (resposta objetiva ou resumo)"
            ></textarea>

            <div style="display:flex;gap:8px;justify-content:flex-end;">

              <button
                class="btn btn-mint btn-sm"
                id="fc-save-card"
                type="button"
              >
                Salvar cartão
              </button>

            </div>

          </div>
        </article>
      ` : ""}

      ${cardAtual ? `
        <article class="card">

          <div
            style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;"
          >

            <div style="display:flex;gap:6px;flex-wrap:wrap;">

              <span class="pill pill-lavender">
                ${escaparHTML(cardAtual.disciplina)}
              </span>

              <span class="pill ${dominio.cls}">
                ${dominio.texto}
              </span>

            </div>

            <span class="muted" style="font-size:0.85rem;">
              Revisões: ${progAtual?.repeticoes || 0}
            </span>

          </div>

          <div
            style="padding:18px;border-radius:var(--radius-sm);background:var(--bg-canvas);border:1px solid var(--border-soft);margin-bottom:14px;"
          >

            <div
              class="muted"
              style="font-size:0.8rem;text-transform:uppercase;letter-spacing:0.04em;margin-bottom:6px;"
            >
              ${uiState.mostrarVerso ? "Verso / Resposta" : "Frente / Pergunta"}
            </div>

            <p style="margin:0;font-size:1.12rem;font-weight:600;white-space:pre-wrap;">
              ${escaparHTML(
                uiState.mostrarVerso
                  ? cardAtual.verso
                  : cardAtual.frente
              )}
            </p>

          </div>

          <div
            style="display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;align-items:center;"
          >

            <button class="btn btn-ghost" id="fc-flip" type="button">
              ${uiState.mostrarVerso ? "Mostrar frente" : "Virar cartão"}
            </button>

            <div style="display:flex;gap:8px;flex-wrap:wrap;">

              <button
                class="btn btn-ghost btn-sm"
                data-avaliar="dificil"
                type="button"
              >
                Errei / Difícil
              </button>

              <button
                class="btn btn-ghost btn-sm"
                data-avaliar="bom"
                type="button"
              >
                Bom
              </button>

              <button
                class="btn btn-mint btn-sm"
                data-avaliar="facil"
                type="button"
              >
                Acertei / Fácil
              </button>

            </div>

          </div>

        </article>
      ` : `
        <div class="card">
          Nenhum flashcard encontrado para este filtro.
        </div>
      `}
    `;

    // FILTRO POR DISCIPLINA
    container.querySelector("#fc-disc")?.addEventListener("change", (e) => {
      uiState.disciplinaFiltro = e.target.value;
      uiState.indice = 0;
      uiState.mostrarVerso = false;
      render(container, safeState);
    });

    // CARTÃO ANTERIOR
    container.querySelector("#fc-prev")?.addEventListener("click", () => {
      if (!filtrados.length) return;

      uiState.indice =
        (uiState.indice - 1 + filtrados.length) % filtrados.length;

      uiState.mostrarVerso = false;
      render(container, safeState);
    });

    // PRÓXIMO CARTÃO
    container.querySelector("#fc-next")?.addEventListener("click", () => {
      if (!filtrados.length) return;

      uiState.indice = (uiState.indice + 1) % filtrados.length;

      uiState.mostrarVerso = false;
      render(container, safeState);
    });

    // VIRAR CARTÃO
    container.querySelector("#fc-flip")?.addEventListener("click", () => {
      uiState.mostrarVerso = !uiState.mostrarVerso;
      render(container, safeState);
    });

    // ABRIR E FECHAR FORMULÁRIO
    container.querySelector("#fc-toggle-form")?.addEventListener("click", () => {
      uiState.mostrarForm = !uiState.mostrarForm;
      render(container, safeState);
    });

    // SALVAR NOVO CARTÃO
    container.querySelector("#fc-save-card")?.addEventListener("click", () => {
      const disc = (
        container.querySelector("#fc-new-disc")?.value || "Geral"
      ).trim();

      const frente = (
        container.querySelector("#fc-new-frente")?.value || ""
      ).trim();

      const verso = (
        container.querySelector("#fc-new-verso")?.value || ""
      ).trim();

      if (!frente || !verso) {
        window.alert("Preencha a frente e o verso do cartão.");
        return;
      }

      safeState.flashcardsCustom.push({
        id: `fc-custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        disciplina: disc || "Geral",
        frente,
        verso
      });

      uiState.disciplinaFiltro = "TODAS";
      uiState.indice = safeState.flashcardsCustom.length
        ? obterBaralho(safeState).length - 1
        : 0;

      uiState.mostrarForm = false;
      uiState.mostrarVerso = false;

      window.App?.saveState?.();
      render(container, safeState);
    });

    // AVALIAR CARTÃO E SALVAR PROGRESSO
    container.querySelectorAll("[data-avaliar]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!cardAtual) return;

        const nivel = btn.dataset.avaliar;

        const anterior =
          safeState.flashcardsProgresso[cardAtual.id] || {
            repeticoes: 0
          };

        safeState.flashcardsProgresso[cardAtual.id] = {
          nivel,
          repeticoes: (anterior.repeticoes || 0) + 1,
          ultimaRevisao: new Date().toISOString()
        };

        window.App?.saveState?.();

        uiState.mostrarVerso = false;

        if (filtrados.length > 1) {
          uiState.indice =
            (uiState.indice + 1) % filtrados.length;
        }

        render(container, safeState);
      });
    });
  }

  window.ModuloFlashcards = { render };
  window.renderFlashcards = render;

})();
