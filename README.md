# Estudei Concurso

Plataforma web estática para estudos de concursos públicos, pronta para **GitHub Pages**, com estética **pastel** limpa e módulos integrados:

- **Questões:** banco filtrável por banca/disciplina, resolução com gabarito e comentário.
- **Simulados:** provas cronometradas com pontuação, taxa de acerto e revisão por disciplina.
- **Progresso:** KPIs, barras por matéria e histórico salvo em `localStorage` (com exportação/importação JSON).
- **Cronograma:** grade semanal editável com marcação de conclusão.
- **Flashcards:** revisão ativa com virada de cartão e fila de dificuldade.
- **Pomodoro:** temporizador configurável (foco, pausa curta, pausa longa) com registro automático de ciclos no progresso.

## Publicação no GitHub Pages

1. Crie um repositório (ex.: `estudei-concurso`) na conta `Ana-Carla-Rio`.
2. Envie os arquivos desta pasta para a branch `main`.
3. Em **Settings > Pages**, selecione **Deploy from a branch** -> `main` / `/ (root)`.

## Estrutura do projeto

- `index.html`: layout principal e navegação entre módulos.
- `css/styles.css`: paleta pastel, tipografia e componentes responsivos.
- `js/app.js`: estado central, persistência em `localStorage`, navegação e import/export.
- `js/modules/questoes.js`: módulo de questões e filtros.
- `js/modules/simulados.js`: simulado cronometrado e relatório final.
- `js/modules/progresso.js`: métricas e desempenho por disciplina.
- `js/modules/cronograma.js`: cronograma semanal interativo.
- `js/modules/flashcards.js`: baralho de revisão ativa.
- `js/modules/pomodoro.js`: timer Pomodoro e log de sessões.
- `data/banco-questoes.js`: questões iniciais de exemplo (Direito Constitucional, Administrativo, RLM, Informática/Governança TI).
- `data/flashcards- iniciais.js`: cartões iniciais de revisão.
