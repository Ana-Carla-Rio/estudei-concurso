
(() => {
  const dados = [
    ["Direito Constitucional","FGV",2025,"Segundo a Constituição Federal de 1988, são direitos sociais expressamente previstos no art. 6º, EXCETO:",["Educação, saúde e alimentação","Moradia, transporte e lazer","Propriedade privada ilimitada e herança compulsória","Trabalho, previdência social e proteção à maternidade"],2,"A propriedade privada não integra o rol do art. 6º."],
    ["Direito Administrativo","CEBRASPE",2025,"A autotutela administrativa permite que a Administração Pública anule seus próprios atos ilegais e revogue aqueles por conveniência ou oportunidade.",["Correto, respeitados os direitos adquiridos e o prazo decadencial quando cabível","Incorreto, pois apenas o Poder Judiciário pode anular atos administrativos"],0,"As Súmulas 346 e 473 do STF consagram a autotutela administrativa."],
    ["Governança de TI","FCC",2025,"No ITIL 4, qual prática gerencia incidentes para restaurar a operação normal do serviço o mais rápido possível?",["Gerenciamento de Mudanças","Gerenciamento de Incidentes","Gerenciamento de Capacidade","Gerenciamento de Portfólio"],1,"O Gerenciamento de Incidentes busca restaurar o serviço e minimizar impactos."],
    ["Raciocínio Lógico","VUNESP",2024,"A negação lógica de 'Se estudo todos os dias, então passo no concurso' é:",["Não estudo todos os dias e não passo no concurso","Estudo todos os dias e não passo no concurso","Se não estudo todos os dias, então não passo no concurso","Estudo todos os dias ou passo no concurso"],1,"A negação de p → q é p ∧ ¬q."],
    ["Governança de TI","FGV",2025,"No COBIT 2019, qual domínio concentra os processos de alinhamento estratégico, planejamento e organização da TI?",["EDM","APO","BAI","DSS"],1,"APO significa Alinhar, Planejar e Organizar."],
    ["Banco de Dados & SQL","CEBRASPE",2025,"Em SQL, qual cláusula filtra grupos retornados por uma operação GROUP BY?",["WHERE","HAVING","ORDER BY","DISTINCT"],1,"HAVING filtra grupos após a agregação."],
    ["Engenharia de Software","FCC",2025,"No Scrum, qual evento inspeciona o incremento e adapta o Product Backlog junto às partes interessadas?",["Daily Scrum","Sprint Planning","Sprint Review","Sprint Retrospective"],2,"A Sprint Review avalia o produto e o incremento."],
    ["Segurança da Informação","VUNESP",2025,"Qual princípio garante que os dados não foram alterados sem autorização?",["Confidencialidade","Integridade","Disponibilidade","Não repúdio"],1,"Integridade assegura que a informação permaneça exata e completa."],
    ["Legislação (LGPD)","FGV",2025,"O tratamento de dados pessoais pelo Poder Público deve observar, entre outros, o princípio da:",["Ocultação da base legal","Necessidade, limitando o tratamento ao mínimo necessário","Venda livre de bases cadastrais a terceiros","Dispensa automática de segurança técnica"],1,"O art. 6º, III, da LGPD define o princípio da necessidade."],
    ["Legislação (Licitações)","CEBRASPE",2025,"Segundo a Lei nº 14.133/2021, qual modalidade é obrigatória para aquisição de bens e serviços comuns?",["Concorrência","Pregão","Diálogo competitivo","Leilão"],1,"O pregão é a modalidade obrigatória para bens e serviços comuns."],
    ["Cloud & Arquitetura","FGV",2025,"Qual modelo de serviço de nuvem abstrai infraestrutura, runtime e provisionamento de servidores?",["IaaS","PaaS / Serverless","On-Premises","Colocation"],1,"PaaS e serverless abstraem parte da gestão da infraestrutura."],
    ["APIs & Integração","CEBRASPE",2025,"Em APIs RESTful, qual método HTTP é idempotente e normalmente utilizado para substituir integralmente um recurso?",["POST","PUT","CONNECT","TRACE"],1,"PUT é idempotente: repetir a requisição produz o mesmo estado final."],
    ["Banco de Dados & SQL","FCC",2025,"Na propriedade ACID, qual letra garante que transações concorrentes não interfiram indevidamente umas nas outras?",["A (Atomicidade)","C (Consistência)","I (Isolamento)","D (Durabilidade)"],2,"Isolamento controla a interação entre transações simultâneas."],
    ["Governança de TI","FGV",2025,"No ITIL 4, qual diferença básica existe entre Incidente e Problema?",["Incidente é a causa raiz; Problema é a interrupção temporária","Incidente é uma interrupção não planejada; Problema é a causa raiz de um ou mais incidentes","Não há diferença prática entre ambos","Problema ocorre apenas em ambientes de teste"],1,"Incidente trata da interrupção; Problema investiga sua causa."],
    ["Gestão de Projetos","CEBRASPE",2025,"A decomposição hierárquica do escopo do trabalho em um projeto é representada por:",["Matriz RACI","Estrutura Analítica do Projeto (EAP / WBS)","Burndown Chart","Diagrama de Ishikawa"],1,"A EAP/WBS organiza o escopo em pacotes de trabalho."],
    ["Direito Administrativo","FGV",2025,"Segundo a Lei de Acesso à Informação, a regra geral na Administração Pública é:",["O sigilo prévio","A publicidade e a transparência, sendo o sigilo exceção","A restrição a servidores estatutários","A cobrança obrigatória por consulta digital"],1,"A LAI estabelece a publicidade como regra e o sigilo como exceção."],
    ["Legislação (LGPD)","VUNESP",2025,"Qual figura atua como canal de comunicação entre controlador, titulares e ANPD?",["Operador","Encarregado (DPO)","Controlador Adjunto","Auditor Externo"],1,"O encarregado recebe reclamações e atua como canal de comunicação."],
    ["Segurança da Informação","CEBRASPE",2025,"A autenticação multifator combina fatores de categorias distintas, como:",["Duas senhas diferentes","Algo que o usuário sabe e algo que possui ou é","Dois logins consecutivos","Apenas bloqueio por IP"],1,"MFA combina fatores de conhecimento, posse e/ou inerência."],
    ["Direito Constitucional","FCC",2025,"São princípios expressos da Administração Pública no art. 37 da Constituição Federal:",["Legalidade, impessoalidade, moralidade, publicidade e eficiência","Soberania, cidadania, pluralismo, dignidade e livre iniciativa","Razoabilidade, proporcionalidade, autotutela, finalidade e continuidade","Economicidade, celeridade, isonomia, sigilo e supremacia"],0,"LIMPE representa os cinco princípios expressos do art. 37."],
    ["Raciocínio Lógico","FGV",2025,"A proposição p → q é logicamente equivalente à sua contrapositiva:",["q → p","¬p → ¬q","¬q → ¬p","p ∧ ¬q"],2,"A contrapositiva inverte a ordem e nega ambos os termos."]
  ];

  const banco = dados.map((q,i) => ({
    id: "q" + (i+1),
    disciplina: q[0],
    banca: q[1],
    ano: q[2],
    enunciado: q[3],
    opcoes: q[4],
    correta: q[5],
    comentario: q[6]
  }));

  const esc = s => String(s).replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));

  window.ModuloQuestoes = {
    render(root,state) {
      state.respostasBanco = state.respostasBanco || {};

      const disciplinas = [...new Set(banco.map(q=>q.disciplina))].sort();
      const respondidas = banco.filter(q=>state.respostasBanco[q.id] !== undefined);
      const acertos = respondidas.filter(q=>state.respostasBanco[q.id] === q.correta).length;
      const percentual = respondidas.length
        ? Math.round(acertos/respondidas.length*100) : 0;

      root.innerHTML = `
        <section class="card">
          <span class="contest-tag">BANCO DE QUESTÕES</span>
          <h2>Treine para seus concursos</h2>
          <p class="muted">20 questões • FGV, CEBRASPE, FCC e VUNESP</p>

          <div class="grid-kpi">
            <div class="card"><span>Respondidas</span><h2>${respondidas.length}/20</h2></div>
            <div class="card"><span>Acertos</span><h2>${acertos}</h2></div>
            <div class="card"><span>Aproveitamento</span><h2>${percentual}%</h2></div>
          </div>

          <label for="filtro-questoes">Filtrar disciplina</label>
          <select id="filtro-questoes" class="question-filter">
            <option value="">Todas as disciplinas</option>
            ${disciplinas.map(d=>`<option value="${esc(d)}">${esc(d)}</option>`).join("")}
          </select>

          <button class="btn btn-ghost" id="limpar-respostas" type="button">
            Limpar respostas
          </button>
        </section>

        <div id="lista-banco">
          ${banco.map((q,i)=>this.card(q,i,state)).join("")}
        </div>
      `;

      root.querySelector("#filtro-questoes").addEventListener("change",e=>{
        root.querySelectorAll("[data-disciplina]").forEach(el=>{
          el.hidden = !!e.target.value && el.dataset.disciplina !== e.target.value;
        });
      });

      root.querySelector("#limpar-respostas").addEventListener("click",()=>{
        if(!confirm("Deseja apagar todas as respostas?")) return;
        state.respostasBanco = {};
        window.App.saveState();
        this.render(root,state);
      });

      root.querySelectorAll("[data-responder]").forEach(btn=>{
        btn.addEventListener("click",()=>{
          state.respostasBanco[btn.dataset.responder] = Number(btn.dataset.opcao);
          window.App.saveState();
          this.render(root,state);
        });
      });
    },

    card(q,i,state) {
      const resposta = state.respostasBanco[q.id];
      const respondida = resposta !== undefined;
      const correta = resposta === q.correta;

      return `
        <section class="card quiz-question" data-disciplina="${esc(q.disciplina)}">
          <div class="section-heading">
            <span class="pill pill-lavender">${esc(q.disciplina)}</span>
            <span class="muted">${esc(q.banca)} • ${q.ano}</span>
          </div>

          <h3>Questão ${i+1}</h3>
          <p>${esc(q.enunciado)}</p>

          <div class="option-list">
            ${q.opcoes.map((op,j)=>`
              <button type="button"
                class="option-btn
                  ${respondida && j===q.correta ? "is-correct" : ""}
                  ${respondida && j===resposta && !correta ? "is-wrong" : ""}"
                data-responder="${q.id}"
                data-opcao="${j}"
                ${respondida ? "disabled" : ""}>
                ${String.fromCharCode(65+j)}. ${esc(op)}
              </button>
            `).join("")}
          </div>

          ${respondida ? `
            <div class="quiz-feedback">
              <strong>${correta ? "Resposta correta!" : "Resposta incorreta."}</strong>
              <p>${esc(q.comentario)}</p>
              <p>Gabarito: ${String.fromCharCode(65+q.correta)}.</p>
            </div>
          ` : ""}
        </section>
      `;
    }
  };
})();
