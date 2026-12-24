<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Estudei Concurso</title>

  <style>
    :root {
      --bg-canvas: #fdf7fb;
      --bg-surface: #ffffff;
      --border-soft: #ead8ea;
      --text-main: #2b2133;
      --text-muted: #675873;
      --pastel-rose: #f6cfe3;
      --pastel-lavender: #dfd4f7;
      --pastel-sky: #cfe4f9;
      --pastel-mint: #d7f0e6;
      --pastel-peach: #fae0cf;
      --accent-bi: #b565a7;
      --radius-sm: 10px;
      --radius-md: 16px;
    }

    *, *::before, *::after {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
      background: linear-gradient(180deg, #fdf5fa, #f4f6fc);
      color: var(--text-main);
      min-height: 100vh;
    }

    .layout {
      display: grid;
      grid-template-columns: 235px minmax(0, 1fr);
      min-height: 100vh;
    }

    .sidebar {
      background: rgba(255, 255, 255, 0.94);
      border-right: 1px solid var(--border-soft);
      padding: 24px 15px;
      position: sticky;
      top: 0;
      height: 100vh;
      overflow-y: auto;
    }

    .brand {
      padding: 8px 10px 22px;
      border-bottom: 1px solid var(--border-soft);
      margin-bottom: 20px;
    }

    .brand h1 {
      font-size: 1.2rem;
      margin: 0;
    }

    .brand p {
      font-size: 0.78rem;
      color: var(--text-muted);
      margin: 5px 0 0;
    }

    .menu-label {
      color: var(--text-muted);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 1px;
      padding: 0 10px;
      margin: 20px 0 9px;
    }

    #app-nav {
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    #app-nav .btn {
      width: 100%;
      text-align: left;
      padding: 12px 13px;
      font-size: 0.91rem;
      border-radius: 11px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-main);
      cursor: pointer;
      transition: 0.2s ease;
    }

    #app-nav .btn:hover {
      background: var(--bg-canvas);
      border-color: var(--border-soft);
    }

    #app-nav .btn-mint {
      background: linear-gradient(
        135deg,
        var(--pastel-rose),
        var(--pastel-lavender),
        var(--pastel-sky)
      );
      border-color: #d7bce6;
      font-weight: 700;
    }

    .content-area {
      min-width: 0;
      overflow-x: hidden;
      padding: 24px;
    }

    header.site-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      padding: 17px 20px;
      margin-bottom: 20px;
      background: var(--bg-surface);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-md);
    }

    .site-title {
      margin: 0;
      font-size: 1.35rem;
    }

    .site-sub {
      margin: 4px 0 0;
      font-size: 0.88rem;
      color: var(--text-muted);
    }

    .card {
      background: var(--bg-surface);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-md);
      padding: 18px;
    }

    .card-pastel-mint {
      background: var(--pastel-mint);
    }

    .card-pastel-sky {
      background: var(--pastel-sky);
    }

    .card-pastel-peach {
      background: var(--pastel-peach);
    }

    .grid-kpi {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
    }

    .kpi-label {
      font-size: 0.82rem;
      color: var(--text-muted);
      font-weight: 600;
    }

    .kpi-value {
      font-size: 1.6rem;
      font-weight: 700;
      margin-top: 4px;
    }

    .muted {
      color: var(--text-muted);
    }

    .toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      align-items: center;
      margin-bottom: 14px;
    }

    select,
    input[type="text"],
    input[type="number"],
    input[type="time"],
    textarea {
      padding: 8px 10px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-soft);
      background: var(--bg-surface);
      color: var(--text-main);
      font-size: 0.92rem;
    }

    .btn {
      border: 1px solid var(--border-soft);
      border-radius: var(--radius-sm);
      padding: 8px 14px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      color: var(--text-main);
      background: var(--bg-surface);
    }

    .btn-sm {
      padding: 6px 11px;
      font-size: 0.84rem;
    }

    .btn-ghost {
      background: var(--bg-canvas);
    }

    .btn-mint {
      background: linear-gradient(
        135deg,
        var(--pastel-rose),
        var(--pastel-lavender),
        var(--pastel-sky)
      );
      border-color: #d7bce6;
    }

    .pill {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--text-main);
    }

    .pill-sky { background: var(--pastel-sky); }
    .pill-lavender { background: var(--pastel-lavender); }
    .pill-mint { background: var(--pastel-rose); }
    .pill-peach { background: var(--pastel-peach); }

    .progress-track {
      height: 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.65);
      overflow: hidden;
      margin-top: 8px;
    }

    .progress-fill {
      height: 100%;
      background: var(--accent-bi);
      transition: width 0.25s ease;
    }

    .option-list {
      display: grid;
      gap: 8px;
    }

    .option-btn {
      text-align: left;
      width: 100%;
      padding: 11px 14px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-soft);
      background: var(--bg-canvas);
      color: var(--text-main);
      cursor: pointer;
      font-size: 0.95rem;
    }

    .option-btn.is-correct {
      background: var(--pastel-mint);
      border-color: #7cc4a8;
      font-weight: 600;
    }

    .option-btn.is-wrong {
      background: var(--pastel-rose);
      border-color: #d982ad;
    }

    @media (max-width: 700px) {
      .layout {
        grid-template-columns: 145px minmax(0, 1fr);
      }

      .sidebar {
        padding: 15px 8px;
      }

      .brand {
        padding-left: 5px;
        padding-right: 5px;
      }

      .brand h1 {
        font-size: 1rem;
      }

      #app-nav .btn {
        font-size: 0.78rem;
        padding: 10px 8px;
      }

      .content-area {
        padding: 12px;
      }

      header.site-header {
        padding: 13px;
      }

      .site-title {
        font-size: 1.1rem;
      }

      .site-sub {
        font-size: 0.76rem;
      }

      .card {
        padding: 13px;
      }
    }

    @media (max-width: 420px) {
      .layout {
        grid-template-columns: 120px minmax(0, 1fr);
      }

      #app-nav .btn {
        font-size: 0.72rem;
        padding: 9px 6px;
      }

      .content-area {
        padding: 8px;
      }
    }
  </style>
</head>

<body>
  <div class="layout">
    <aside class="sidebar">
      <div class="brand">
        <h1>Estudei Concurso</h1>
        <p>Seu espaço de preparação</p>
      </div>

      <div class="menu-label">MENU PRINCIPAL</div>

      <nav id="app-nav" aria-label="Navegação principal"></nav>
    </aside>

    <div class="content-area">
      <header class="site-header">
        <div>
          <h1 class="site-title">Estudei Concurso</h1>
          <p class="site-sub">
            Foco inicial: MS / FNS — PSS 001/2026 (Cargo 402)
            · Demais alvos: SP Águas, TRT-4, CETESB e TRF-3
          </p>
        </div>
      </header>

      <main id="app-view"></main>
    </div>
  </div>

  <script src="modules/dados-concursos.js"></script>
  <script src="modules/concursos.js"></script>
  <script src="modules/banco-questoes.js"></script>
  <script src="modules/cronograma.js"></script>
  <script src="modules/simulados.js"></script>
  <script src="app.js"></script>
</body>
</html>
