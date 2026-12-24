window.ModuloFlashcards = {
  idx: 0,
  virado: false,

  render(container, state) {
    const cards = window.FLASHCARDS_INICIAIS || [];
    const card = cards[this.idx % cards.length];
    container.innerHTML = `
      <div class="flashcard-stage">
        <div class="flashcard" id="fc-card" role="button" tabindex="0">
          <div>
            <span class="pill pill-sky">${card.disciplina}</span>
            <p style="font-size:1.2rem;font-weight:600;margin:14px 0 0;">
              ${this.virado ? card.verso : card.frente}
            </p>
            <small style="opacity:0.75;display:block;margin-top:14px;">Clique para virar</small>
          </div>
        </div>
        <div class="toolbar" style="justify-content:center;">
          <button class="btn btn-peach" id="fc-hard" type="button">Difícil</button>
          <button class="btn btn-mint" id="fc-easy" type="button">Dominei</button>
        </div>
      </div>
    `;

    container.querySelector("#fc-card")?.addEventListener("click", () => {
      this.virado = !this.virado;
      this.render(container, state);
    });

    const avancar = (nivel) => {
      state.flashcardsRevisados[card.id] = nivel;
      window.App.saveState();
      this.virado = false;
      this.idx = (this.idx + 1) % cards.length;
      this.render(container, state);
    };

    container.querySelector("#fc-hard")?.addEventListener("click", () => avancar("dificil"));
    container.querySelector("#fc-easy")?.addEventListener("click", () => avancar("facil"));
  }
};
