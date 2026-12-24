window.ModuloPomodoro = {
  minutosBase: 25,
  restante: 25 * 60,
  intervalo: null,
  containerAtual: null,

  render(container, state) {
    this.containerAtual = container;
    const mm = String(Math.floor(this.restante / 60)).padStart(2, "0");
    const ss = String(this.restante % 60).padStart(2, "0");

    container.innerHTML = `
      <div class="card pomodoro-box">
        <span class="pill pill-peach">Foco Pomodoro</span>
        <div class="timer-readout">${mm}:${ss}</div>
        <div class="toolbar" style="justify-content:center;">
          <button class="btn btn-mint" id="pomo-start" type="button">Iniciar</button>
          <button class="btn btn-ghost" id="pomo-pause" type="button">Pausar</button>
          <button class="btn btn-ghost" id="pomo-reset" type="button">Resetar</button>
        </div>
        <div class="toolbar" style="justify-content:center;margin-top:8px;">
          <button class="btn btn-sm btn-ghost" data-min="25" type="button">25 min</button>
          <button class="btn btn-sm btn-ghost" data-min="50" type="button">50 min</button>
          <button class="btn btn-sm btn-ghost" data-min="5" type="button">Pausa 5 min</button>
        </div>
      </div>
    `;

    container.querySelector("#pomo-start")?.addEventListener("click", () => {
      if (this.intervalo) return;
      this.intervalo = setInterval(() => {
        if (this.restante > 0) {
          this.restante -= 1;
          const readout = this.containerAtual?.querySelector(".timer-readout");
          if (readout) {
            const m = String(Math.floor(this.restante / 60)).padStart(2, "0");
            const s = String(this.restante % 60).padStart(2, "0");
            readout.textContent = `${m}:${s}`;
          }
        } else {
          clearInterval(this.intervalo);
          this.intervalo = null;
          if (this.minutosBase >= 25) {
            state.pomodoros += 1;
            state.minutosFoco += this.minutosBase;
            window.App.saveState();
          }
          window.App.toast("Ciclo Pomodoro concluído.");
          this.restante = this.minutosBase * 60;
          this.render(this.containerAtual || container, state);
        }
      }, 1000);
    });

    container.querySelector("#pomo-pause")?.addEventListener("click", () => {
      clearInterval(this.intervalo);
      this.intervalo = null;
    });

    container.querySelector("#pomo-reset")?.addEventListener("click", () => {
      clearInterval(this.intervalo);
      this.intervalo = null;
      this.restante = this.minutosBase * 60;
      this.render(container, state);
    });

    container.querySelectorAll("[data-min]").forEach((btn) => {
      btn.addEventListener("click", () => {
        clearInterval(this.intervalo);
        this.intervalo = null;
        this.minutosBase = Number(btn.dataset.min);
        this.restante = this.minutosBase * 60;
        this.render(container, state);
      });
    });
  }
};
