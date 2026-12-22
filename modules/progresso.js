
(function () {
  function render(container, state) {
    if (!container) return;

    const respostas = state?.respostasBanco || {};
    const questoes = window.BANCO_QUESTOES || [];

    const disciplinas = {};

    let totalRespondidas = 0;
    let totalAcertos = 0;
    let totalErros = 0;

    questoes.forEach((questao) => {
      const resposta = respostas[questao.id];

      if (!resposta || typeof resposta.escolhida !== "number") {
        return;
      }

      const correta = resposta.escolhida === questao.correta;

      if (!disciplinas[questao.disciplina]) {
        disciplinas[questao.disciplina] = {
          respondidas: 0,
          acertos: 0,
          erros: 0
        };
      }

      const d = disciplinas[questao.disciplina];

      d.respondidas++;
      totalRespondidas++;

      if (correta) {
        d.acertos++;
        totalAcertos++;
      } else {
        d.erros++;
        totalErros++;
      }
    });

    const aproveitamento = totalRespondidas
      ? Math.round((totalAcertos / totalRespondidas) * 100)
      : 0;

    const desempenho = Object.entries(disciplinas)
      .map(([nome, dados]) => ({
        nome,
        ...dados,
        percentual: Math.round(
          (dados.acertos / dados.respondidas) * 100
        )
      }))
      .sort((a, b) => a.percentual - b.percentual);

    const maiorDificuldade = desempenho.filter(
      (d) => d.erros > 0
    );

    container.innerHTML = `
      <div class="grid-cards"
        style="
          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(180px,1fr));
          gap:16px;
          margin-bottom:20px;
        ">

        <div class="card">
          <p class="muted">Questões respondidas</p>
          <h2>${totalRespondidas}</h2>
        </div>

        <div class="card">
          <p class="muted">Acertos</p>
          <h2>${totalAcertos}</h2>
        </div>

        <div class="card">
          <p class="muted">Erros</p>
          <h2>${totalErros}</h2>
        </div>

        <div class="card">
          <p class="muted">Aproveitamento geral</p>
          <h2>${aproveitamento}%</h2>
        </div>

      </div>

      <div class="card" style="margin-bottom:20px">
        <h2>Desempenho por disciplina</h2>

        ${
          desempenho.length
            ? desempenho.map((d) => `
              <div style="margin:18px 0">

                <div style="
                  display:flex;
                  justify-content:space-between;
                  gap:10px;
                  flex-wrap:wrap;
                ">
                  <strong>${d.nome}</strong>
                  <span>${d.percentual}%</span>
                </div>

                <div style="
                  height:10px;
                  background:var(--border,#e5e7eb);
                  border-radius:20px;
                  overflow:hidden;
                  margin:8px 0;
                ">
                  <div style="
                    height:100%;
                    width:${d.percentual}%;
                    background:#438b78;
                    border-radius:20px;
                  "></div>
                </div>

                <small class="muted">
                  ${d.acertos} acertos · ${d.erros} erros
                  · ${d.respondidas} respondidas
                </small>

              </div>
            `).join("")
            : "<p class='muted'>Responda questões para visualizar seu desempenho.</p>"
        }
      </div>

      <div class="card">
        <h2>Disciplinas para revisar</h2>

        ${
          maiorDificuldade.length
            ? maiorDificuldade.map((d) => `
              <div style="
                display:flex;
                justify-content:space-between;
                gap:12px;
                padding:12px 0;
                border-bottom:1px solid var(--border,#e5e7eb);
              ">
                <span>${d.nome}</span>
                <strong>${d.erros} erro(s)</strong>
              </div>
            `).join("")
            : "<p class='muted'>Ainda não há erros registrados para revisar.</p>"
        }
      </div>
    `;
  }

  window.ModuloProgresso = { render };
})();
