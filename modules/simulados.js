
(function () {
  "use strict";

  const DISCIPLINA_MAP = {
    "Legislação (LGPD & Licitações)": [
      "Legislação (LGPD)",
      "Legislação (Licitações)"
    ],
    "Governança de TI & Controles": ["Governança de TI"],
    "Governança de TI": ["Governança de TI"],
    "Direito Constitucional": ["Direito Constitucional"],
    "Direito Administrativo": ["Direito Administrativo"],
    "Raciocínio Lógico": ["Raciocínio Lógico"],
    "Banco de Dados & SQL": ["Banco de Dados & SQL"],
    "Segurança da Informação": ["Segurança da Informação"],
    "Gestão de Projetos": ["Gestão de Projetos"],
    "Legislação (LGPD)": ["Legislação (LGPD)"],
    "Legislação (Licitações)": ["Legislação (Licitações)"]
  };

  const sessao = {
    concursoId: "TODOS",
    quantidade: 10,
    minutos: 20,
    emAndamento: false,
    finalizado: false,
    questoes: [],
    indice: 0,
    respostas: {},
    segundosRestantes: 0,
    timerId: null,
    finalizando: false
  };

  function resolverDisciplinas(nome) {
    return DISCIPLINA_MAP[nome] || [nome];
  }

  function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, (caractere) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    })[caractere]);
  }

  function embaralhar(lista) {
    const copia = [...lista];

    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }

    return copia;
  }

  function formatarTempo(segundos) {
    const total = Math.max(0, Number(segundos) || 0);
    const minutos = String(Math.floor(total / 60)).padStart(2, "0");
    const segundosRestantes = String(total % 60).padStart(2, "0");

    return `${minutos}:${segundosRestantes}`;
  }

  function pararTimer() {
    if (sessao.timerId !== null) {
      clearInterval(sessao.timerId);
      sessao.timerId = null;
    }
  }

  function obterEstado(state) {
    return state || window.App?.state || {};
  }

  function obterConcursos() {
    return Array.isArray(window.CONCURSOS_ALVO)
      ? window.CONCURSOS_ALVO
      : [];
  }

  function obterBanco() {
    return Array.isArray(window.BANCO_QUESTOES)
      ? window.BANCO_QUESTOES.filter((q) =>
          q &&
          q.id !== undefined &&
          Array.isArray(q.opcoes) &&
          typeof q.correta === "number"
        )
      : [];
  }

  function salvarEstado() {
    window.App?.saveState?.();
  }

  function calcularResumo(concursoAtivo) {
    const total = sessao.questoes.length;

    let acertos = 0;
    let erros = 0;
    let emBranco = 0;

    const porDisciplina = {};

    sessao.questoes.forEach((questao) => {
      const disciplina = questao.disciplina || "Sem disciplina";

      if (!porDisciplina[disciplina]) {
        porDisciplina[disciplina] = {
          acertos: 0,
          erros: 0,
          emBranco: 0,
          total: 0
        };
      }

      const resultado = porDisciplina[disciplina];
      resultado.total++;

      const escolha = sessao.respostas[questao.id];

      if (typeof escolha !== "number") {
        emBranco++;
        resultado.emBranco++;
      } else if (escolha === questao.correta) {
        acertos++;
        resultado.acertos++;
      } else {
        erros++;
        resultado.erros++;
      }
    });

    const aproveitamento = total
      ? Math.round((acertos / total) * 100)
      : 0;

    const nota = total
      ? ((acertos / total) * 10).toFixed(1)
      : "0.0";

    let scorePonderado = null;

    if (
      concursoAtivo &&
      Array.isArray(concursoAtivo.pesos) &&
      concursoAtivo.pesos.length
    ) {
      let soma = 0;
      let pesosUsados = 0;

      concursoAtivo.pesos.forEach((peso) => {
        const disciplinas = resolverDisciplinas(peso.disciplina);

        let acertosDisciplina = 0;
        let totalDisciplina = 0;

        disciplinas.forEach((nome) => {
          const dados = porDisciplina[nome];

          if (dados) {
            acertosDisciplina += dados.acertos;
            totalDisciplina += dados.total;
          }
        });

        if (totalDisciplina > 0) {
          soma +=
            (acertosDisciplina / totalDisciplina) *
            100 *
            Number(peso.peso || 0);

          pesosUsados += Number(peso.peso || 0);
        }
      });

      if (pesosUsados > 0) {
        scorePonderado = Math.round(soma / pesosUsados);
      }
    }

    return {
      total,
      acertos,
      erros,
      emBranco,
      aproveitamento,
      nota,
      scorePonderado,
      porDisciplina
    };
  }

  function salvarEFinalizar(container, state) {
    if (sessao.finalizado || sessao.finalizando) return;

    sessao.finalizando = true;
    pararTimer();

    sessao.emAndamento = false;
    sessao.finalizado = true;

    const safeState = obterEstado(state);
    const concursos = obterConcursos();

    const concursoAtivo = concursos.find(
      (c) => c.id === sessao.concursoId
    ) || null;

    const resumo = calcularResumo(concursoAtivo);

    if (!safeState.respostas || typeof safeState.respostas !== "object") {
      safeState.respostas = {};
    }

    sessao.questoes.forEach((questao) => {
      const escolha = sessao.respostas[questao.id];

      if (typeof escolha === "number") {
        safeState.respostas[questao.id] = {
          escolhida: escolha,
          correta: escolha === questao.correta
        };
      }
    });

    if (!Array.isArray(safeState.simulados)) {
      safeState.simulados = [];
    }

    safeState.simulados.unshift({
      id: `sim-${Date.now()}`,
      data: new Date().toLocaleString("pt-BR"),
      concursoId: sessao.concursoId,
      concursoNome: concursoAtivo
        ? concursoAtivo.orgao
        : "Todos os concursos",
      total: resumo.total,
      acertos: resumo.acertos,
      erros: resumo.erros,
      emBranco: resumo.emBranco,
      nota: resumo.nota,
      aproveitamento: resumo.aproveitamento,
      scorePonderado: resumo.scorePonderado
    });

    safeState.simulados = safeState.simulados.slice(0, 30);

    salvarEstado();

    sessao.finalizando = false;
    render(container, safeState);
  }

  function iniciar(container, state) {
    pararTimer();

    const safeState = obterEstado(state);
    const banco = obterBanco();
    const concursos = obterConcursos();

    const concursoAtivo = concursos.find(
      (c) => c.id === sessao.concursoId
    ) || null;

    let elegiveis = banco;

    if (
      concursoAtivo &&
      Array.isArray(concursoAtivo.pesos) &&
      concursoAtivo.pesos.length
    ) {
      const permitidas = [
        ...new Set(
          concursoAtivo.pesos.flatMap((p) =>
            resolverDisciplinas(p.disciplina)
          )
        )
      ];

      elegiveis = banco.filter((questao) =>
        permitidas.includes(questao.disciplina)
      );

      if (!elegiveis.length) {
        container.innerHTML = `
          <article class="card">
            <h2>Questões não encontradas</h2>
            <p>
              Ainda não existem questões cadastradas para as
              disciplinas deste concurso.
            </p>
            <button class="btn btn-ghost" id="sim-voltar">
              Voltar
            </button>
          </article>
        `;

        container.querySelector("#sim-voltar")?.addEventListener(
          "click",
          () => render(container, safeState)
        );

        return;
      }
    }

    if (!elegiveis.length) {
      container.innerHTML = `
        <article class="card">
          Nenhuma questão disponível no banco de questões.
        </article>
      `;
      return;
    }

    const quantidade = Math.max(
      1,
      Math.min(Number(sessao.quantidade) || 10, elegiveis.length)
    );

    sessao.questoes = embaralhar(elegiveis).slice(0, quantidade);
    sessao.indice = 0;
    sessao.respostas = {};
    sessao.emAndamento = true;
    sessao.finalizado = false;
    sessao.finalizando = false;
    sessao.segundosRestantes =
      Math.max(1, Number(sessao.minutos) || 20) * 60;

    render(container, safeState);

    sessao.timerId = setInterval(() => {
      if (!sessao.emAndamento) {
        pararTimer();
        return;
      }

      sessao.segundosRestantes--;

      const timer = container.querySelector("#sim-timer");

      if (timer) {
        timer.textContent = formatarTempo(sessao.segundosRestantes);
      }

      if (sessao.segundosRestantes <= 0) {
        salvarEFinalizar(container, safeState);
      }
    }, 1000);
  }

  function renderQuestao(container, state) {
    const questao = sessao.questoes[sessao.indice];

    if (!questao) return;

    const escolha = sessao.respostas[questao.id];
    const respondidas = Object.keys(sessao.respostas).length;

    container.innerHTML = `
      <div class="toolbar"
        style="justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <span class="pill pill-lavender">
            Questão ${sessao.indice + 1}/${sessao.questoes.length}
          </span>

          <span class="pill pill-sky">
            ${respondidas} respondida(s)
          </span>

          <span class="pill pill-peach" id="sim-timer">
            ${formatarTempo(sessao.segundosRestantes)}
          </span>
        </div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm"
            id="sim-prev" type="button">
            Anterior
          </button>

          <button class="btn btn-ghost btn-sm"
            id="sim-next" type="button">
            Próxima
          </button>

          <button class="btn btn-mint btn-sm"
            id="sim-finish" type="button">
            Finalizar e corrigir
          </button>
        </div>
      </div>

      <article class="card">
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <span class="pill pill-lavender">
            ${escaparHTML(questao.disciplina)}
          </span>

          <span class="pill pill-mint">
            ${escaparHTML(questao.banca)} · ${escaparHTML(questao.ano)}
          </span>
        </div>

        <h2 style="font-size:1.1rem;margin:0 0 12px;">
          ${escaparHTML(questao.enunciado)}
        </h2>

        <div class="option-list">
          ${questao.opcoes.map((opcao, indice) => `
            <button
              class="option-btn ${escolha === indice ? "is-selected" : ""}"
              data-op="${indice}"
              type="button">
              ${String.fromCharCode(65 + indice)}.
              ${escaparHTML(opcao)}
            </button>
          `).join("")}
        </div>
      </article>

      <div class="toolbar" style="justify-content:space-between;">
        <span class="muted">
          Você pode voltar às questões antes de finalizar.
        </span>

        <span class="muted">
          Tempo restante: ${formatarTempo(sessao.segundosRestantes)}
        </span>
      </div>
    `;

    container.querySelector("#sim-prev")?.addEventListener("click", () => {
      sessao.indice = Math.max(0, sessao.indice - 1);
      render(container, state);
    });

    container.querySelector("#sim-next")?.addEventListener("click", () => {
      sessao.indice = Math.min(
        sessao.questoes.length - 1,
        sessao.indice + 1
      );

      render(container, state);
    });

    container.querySelector("#sim-finish")?.addEventListener("click", () => {
      const respondidas = Object.keys(sessao.respostas).length;
      const faltando = sessao.questoes.length - respondidas;

      if (
        faltando > 0 &&
        !window.confirm(
          `Você deixou ${faltando} questão(ões) em branco. Deseja finalizar?`
        )
      ) {
        return;
      }

      salvarEFinalizar(container, state);
    });

    container.querySelectorAll("[data-op]").forEach((botao) => {
      botao.addEventListener("click", () => {
        sessao.respostas[questao.id] = Number(botao.dataset.op);
        render(container, state);
      });
    });
  }

  function renderResultado(container, state) {
    const concursos = obterConcursos();

    const concursoAtivo = concursos.find(
      (c) => c.id === sessao.concursoId
    ) || null;

    const resumo = calcularResumo(concursoAtivo);

    const disciplinas = Object.entries(resumo.porDisciplina);

    container.innerHTML = `
      <div class="grid-kpi" style="margin-bottom:16px;">

        <div class="card card-pastel-mint">
          <div class="kpi-label">Nota</div>
          <div class="kpi-value">${resumo.nota} / 10</div>
        </div>

        <div class="card card-pastel-sky">
          <div class="kpi-label">Aproveitamento</div>
          <div class="kpi-value">${resumo.aproveitamento}%</div>
        </div>

        <div class="card card-pastel-peach">
          <div class="kpi-label">Acertos / Erros</div>
          <div class="kpi-value">${resumo.acertos} / ${resumo.erros}</div>
        </div>

        <div class="card card-pastel-lavender">
          <div class="kpi-label">
            ${resumo.scorePonderado !== null ? "Nota ponderada" : "Em branco"}
          </div>

          <div class="kpi-value">
            ${resumo.scorePonderado !== null
              ? `${resumo.scorePonderado}%`
              : resumo.emBranco}
          </div>
        </div>
      </div>

      <article class="card" style="margin-bottom:16px;">
        <h2 style="font-size:1.1rem;margin:0 0 12px;">
          Desempenho por disciplina
        </h2>

        <div style="display:grid;gap:12px;">
          ${disciplinas.map(([disciplina, dados]) => {
            const percentual = dados.total
              ? Math.round((dados.acertos / dados.total) * 100)
              : 0;

            return `
              <div>
                <div style="
                  display:flex;
                  justify-content:space-between;
                  gap:8px;
                  flex-wrap:wrap;
                  margin-bottom:5px;
                ">
                  <strong>${escaparHTML(disciplina)}</strong>

                  <span class="pill ${
                    percentual < 70 ? "pill-peach" : "pill-mint"
                  }">
                    ${dados.acertos}/${dados.total} (${percentual}%)
                  </span>
                </div>

                <div class="progress-track">
                  <div class="progress-fill"
                    style="width:${percentual}%">
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </article>

      <div class="toolbar" style="margin-bottom:16px;">
        <button class="btn btn-mint" id="sim-novo" type="button">
          Fazer novo simulado
        </button>
      </div>

      <h2 style="font-size:1.15rem;margin-bottom:12px;">
        Correção das questões
      </h2>

      <div style="display:grid;gap:12px;">
        ${sessao.questoes.map((questao, indice) => {
          const escolha = sessao.respostas[questao.id];
          const respondeu = typeof escolha === "number";
          const acertou = respondeu && escolha === questao.correta;

          return `
            <article class="card">
              <div style="
                display:flex;
                justify-content:space-between;
                gap:8px;
                flex-wrap:wrap;
                margin-bottom:8px;
              ">
                <strong>
                  Questão ${indice + 1} ·
                  ${escaparHTML(questao.disciplina)}
                </strong>

                <span class="pill ${
                  acertou ? "pill-mint" : "pill-peach"
                }">
                  ${acertou ? "Acerto" : respondeu ? "Erro" : "Em branco"}
                </span>
              </div>

              <p>${escaparHTML(questao.enunciado)}</p>

              <p class="muted">
                <strong>Sua resposta:</strong>
                ${
                  respondeu
                    ? escaparHTML(questao.opcoes[escolha])
                    : "Não respondida"
                }
              </p>

              <p class="muted">
                <strong>Gabarito:</strong>
                ${escaparHTML(questao.opcoes[questao.correta])}
              </p>

              <p class="muted">
                <strong>Comentário:</strong>
                ${escaparHTML(questao.comentario || "Sem comentário cadastrado.")}
              </p>
            </article>
          `;
        }).join("")}
      </div>
    `;

    container.querySelector("#sim-novo")?.addEventListener("click", () => {
      sessao.finalizado = false;
      sessao.emAndamento = false;
      sessao.finalizando = false;
      sessao.questoes = [];
      sessao.respostas = {};

      render(container, state);
    });
  }

  function renderConfiguracao(container, state) {
    const banco = obterBanco();
    const concursos = obterConcursos();

    const safeState = obterEstado(state);

    const historico = Array.isArray(safeState.simulados)
      ? safeState.simulados
      : [];

    container.innerHTML = `
      <article class="card" style="margin-bottom:16px;">
        <h2 style="font-size:1.15rem;margin:0 0 12px;">
          Configurar simulado
        </h2>

        <div class="toolbar"
          style="margin-bottom:12px;flex-wrap:wrap;">

          <select id="sim-concurso" aria-label="Escolher concurso">
            <option value="TODOS"
              ${sessao.concursoId === "TODOS" ? "selected" : ""}>
              Todos os concursos (${banco.length} questões)
            </option>

            ${concursos.map((concurso) => `
              <option
                value="${escaparHTML(concurso.id)}"
                ${concurso.id === sessao.concursoId ? "selected" : ""}>
                ${escaparHTML(concurso.orgao)}
              </option>
            `).join("")}
          </select>

          <select id="sim-qtd" aria-label="Quantidade de questões">
            ${[5, 10, 15, 20].map((numero) => `
              <option value="${numero}"
                ${sessao.quantidade === numero ? "selected" : ""}>
                ${numero} questões
              </option>
            `).join("")}
          </select>

          <select id="sim-tempo" aria-label="Tempo do simulado">
            ${[10, 20, 30, 45].map((minutos) => `
              <option value="${minutos}"
                ${sessao.minutos === minutos ? "selected" : ""}>
                ${minutos} minutos
              </option>
            `).join("")}
          </select>

          <button class="btn btn-mint" id="sim-start" type="button">
            Iniciar simulado
          </button>
        </div>

        <p class="muted" style="margin:0;">
          Banco atual: <strong>${banco.length} questões</strong>.
          As questões serão selecionadas aleatoriamente.
          Ao finalizar, o sistema fará a correção e salvará o resultado.
        </p>
      </article>

      <article class="card">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          gap:8px;
          margin-bottom:12px;
          flex-wrap:wrap;
        ">
          <h2 style="font-size:1.1rem;margin:0;">
            Histórico de simulados (${historico.length})
          </h2>

          ${historico.length
            ? `<button class="btn btn-ghost btn-sm"
                id="sim-limpar-hist" type="button">
                Limpar histórico
              </button>`
            : ""}
        </div>

        ${
          historico.length
            ? `
              <div style="display:grid;gap:10px;">
                ${historico.map((item) => `
                  <div style="
                    display:flex;
                    justify-content:space-between;
                    align-items:center;
                    gap:12px;
                    padding:10px 12px;
                    border:1px solid var(--border-soft);
                    border-radius:var(--radius-sm);
                    background:var(--bg-canvas);
                    flex-wrap:wrap;
                  ">
                    <div>
                      <strong>${escaparHTML(item.concursoNome)}</strong>

                      <div class="muted" style="font-size:0.85rem;">
                        ${escaparHTML(item.data)} ·
                        ${item.acertos}/${item.total} acertos ·
                        ${item.erros} erros ·
                        ${item.emBranco} em branco
                      </div>
                    </div>

                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <span class="pill pill-sky">
                        Nota ${escaparHTML(item.nota)}
                      </span>

                      <span class="pill pill-mint">
                        ${item.aproveitamento}%
                      </span>

                      ${
                        item.scorePonderado !== null
                          ? `<span class="pill pill-lavender">
                              Ponderado ${item.scorePonderado}%
                            </span>`
                          : ""
                      }
                    </div>
                  </div>
                `).join("")}
              </div>
            `
            : `
              <p class="muted" style="margin:0;">
                Nenhum simulado concluído ainda.
              </p>
            `
        }
      </article>
    `;

    container.querySelector("#sim-concurso")?.addEventListener(
      "change",
      (evento) => {
        sessao.concursoId = evento.target.value;
      }
    );

    container.querySelector("#sim-qtd")?.addEventListener(
      "change",
      (evento) => {
        sessao.quantidade = Number(evento.target.value);
      }
    );

    container.querySelector("#sim-tempo")?.addEventListener(
      "change",
      (evento) => {
        sessao.minutos = Number(evento.target.value);
      }
    );

    container.querySelector("#sim-start")?.addEventListener(
      "click",
      () => iniciar(container, safeState)
    );

    container.querySelector("#sim-limpar-hist")?.addEventListener(
      "click",
      () => {
        if (!window.confirm("Deseja apagar todo o histórico de simulados?")) {
          return;
        }

        safeState.simulados = [];
        salvarEstado();
        render(container, safeState);
      }
    );
  }

  function render(container, state) {
    if (!container) return;

    const safeState = obterEstado(state);

    if (sessao.emAndamento && sessao.questoes.length) {
      renderQuestao(container, safeState);
      return;
    }

    if (sessao.finalizado && sessao.questoes.length) {
      renderResultado(container, safeState);
      return;
    }

    renderConfiguracao(container, safeState);
  }

  window.ModuloSimulados = {
    render
  };

  window.renderSimulados = render;

})();
