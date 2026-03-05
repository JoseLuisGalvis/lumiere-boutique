// src/styles/globalStyles.js

export const GLOBAL_CSS = `
  :root {
    --color-bg:       #faf8f4;
    --color-surface:  #f0ede6;
    --color-card:     #ffffff;
    --color-border:   #e8e2d9;
    --color-accent:   #4a5e4a;
    --color-gold:     #c9a84c;
    --color-text:     #1a1a1a;
    --color-muted:    #8a8078;
    --color-white:    #ffffff;
    --color-success:  #4a5e4a;
    --font-display:   'Cormorant Garamond', serif;
    --font-body:      'Jost', sans-serif;
    --font-mono:      'Space Mono', monospace;
    --radius-sm:  6px;
    --radius-md:  12px;
    --radius-lg:  24px;
    --transition: 0.3s cubic-bezier(0.4,0,0.2,1);
    --spacing-section: 100px;
    --shadow-sm: 0 2px 12px rgba(74,94,74,0.08);
    --shadow-md: 0 8px 32px rgba(74,94,74,0.12);
    --shadow-lg: 0 20px 60px rgba(74,94,74,0.16);
  }
  *, *::before, *::after { box-sizing:border-box; }
  html { scroll-behavior:smooth; }
  body { background:var(--color-bg); color:var(--color-text); font-family:var(--font-body); margin:0; overflow-x:hidden; }
  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-track { background:var(--color-surface); }
  ::-webkit-scrollbar-thumb { background:var(--color-gold); border-radius:2px; }

  /* ── BUTTONS ── */
  .btn-primary-ls {
    background: var(--color-accent);
    color: var(--color-white);
    border: none;
    padding: 14px 36px;
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all var(--transition);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-primary-ls:hover { background:#3a4e3a; transform:translateY(-2px); box-shadow:var(--shadow-md); }
  .btn-primary-ls:disabled { opacity:0.4; cursor:not-allowed; transform:none; }

  .btn-outline-ls {
    background: transparent;
    color: var(--color-accent);
    border: 1.5px solid var(--color-accent);
    padding: 14px 36px;
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all var(--transition);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-outline-ls:hover { background:var(--color-accent); color:var(--color-white); transform:translateY(-2px); }

  .btn-gold {
    background: var(--color-gold);
    color: var(--color-white);
    border: none;
    padding: 14px 36px;
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.85rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all var(--transition);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-gold:hover { background:#b8973b; transform:translateY(-2px); box-shadow:var(--shadow-md); }

  .btn-wa {
    background: #25D366;
    color: #fff;
    border: none;
    padding: 14px 28px;
    font-family: var(--font-body);
    font-weight: 500;
    font-size: 0.85rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    border-radius: var(--radius-lg);
    cursor: pointer;
    transition: all var(--transition);
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  .btn-wa:hover { background:#1ebe5d; transform:translateY(-2px); }

  /* ── NAVBAR ── */
  .ls-nav {
    position: fixed; top:0; left:0; right:0; z-index:1000;
    padding: 0 2.5rem; height: 70px;
    display: flex; align-items:center; justify-content:space-between;
    background: rgba(250,248,244,0.95);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--color-border);
    transition: all var(--transition);
  }
  .ls-nav.scrolled { height:58px; box-shadow:var(--shadow-sm); }
  .ls-logo {
    font-family: var(--font-display);
    font-size: 1.6rem;
    font-weight: 600;
    color: var(--color-accent);
    letter-spacing: 2px;
    text-decoration: none;
    font-style: italic;
  }
  .ls-logo span { color:var(--color-gold); font-style:normal; }
  .nav-links-ls a {
    color: var(--color-muted);
    text-decoration: none;
    font-size: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    margin-left: 2.5rem;
    transition: color var(--transition);
    cursor: pointer;
  }
  .nav-links-ls a:hover { color:var(--color-accent); }
  .btn-nav-ls {
    background: var(--color-accent) !important;
    color: var(--color-white) !important;
    padding: 9px 22px !important;
    border-radius: var(--radius-lg) !important;
    font-weight: 600 !important;
    margin-left: 2rem !important;
  }
  .btn-nav-ls:hover { background:var(--color-gold) !important; color:var(--color-white) !important; }
  .hamburger-ls { display:none; flex-direction:column; gap:5px; background:none; border:none; cursor:pointer; padding:4px; }
  .hamburger-ls span { display:block; width:22px; height:1.5px; background:var(--color-accent); transition:all var(--transition); }

  /* ── SECTION COMMONS ── */
  .ls-section { padding: var(--spacing-section) 0; }
  .section-label-ls {
    font-family: var(--font-mono);
    font-size: 0.65rem;
    letter-spacing: 0.25em;
    text-transform: uppercase;
    color: var(--color-gold);
    display: block;
    margin-bottom: 0.75rem;
  }
  .section-title-ls {
    font-family: var(--font-display);
    font-size: clamp(2.8rem, 5vw, 5rem);
    font-weight: 600;
    font-style: italic;
    line-height: 1.05;
    color: var(--color-text);
    margin-bottom: 1rem;
  }
  .section-title-ls.light { color: var(--color-white); }
  .section-sub-ls { color:var(--color-white); font-size:1.2rem; text-shadow: 1px 2px 2px #000; max-width:500px; line-height:1.8; }

  /* ── HERO ── */
  .ls-hero {
    padding-top: 70px;
    position: relative;
    overflow: hidden;
  }
  .hero-badge-ls {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(201,168,76,0.1);
    border: 1px solid rgba(201,168,76,0.3);
    border-radius: var(--radius-lg);
    padding: 6px 16px;
    font-size: 0.72rem;
    font-family: var(--font-mono);
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--color-gold);
    margin-bottom: 1.75rem;
  }
  .hero-badge-ls span { width:6px; height:6px; border-radius:50%; background:var(--color-gold); animation:pulse-dot 2s infinite; }
  .hero-title-ls {
    font-family: var(--font-display);
    font-size: clamp(3.5rem, 9vw, 8rem);
    font-weight: 600;
    font-style: italic;
    line-height: 0.95;
    color: var(--color-text);
    margin-bottom: 1.75rem;
  }
  .hero-title-ls em { font-style:normal; color:var(--color-accent); display:block; }
  .hero-title-ls span { color:var(--color-gold); }
  .hero-desc-ls { font-size:1.05rem; color:var(--color-muted); max-width:460px; line-height:1.8; margin-bottom:2.5rem; }
  .hero-stats-ls {
    display: flex; gap:2.5rem; margin-top:3rem;
    padding-top: 2rem; border-top:1px solid var(--color-border);
  }
  .hero-stat-num-ls { font-family:var(--font-display); font-size:2.8rem; font-style:italic; color:var(--color-accent); line-height:1; }
  .hero-stat-label-ls { font-size:0.72rem; color:var(--color-muted); text-transform:uppercase; letter-spacing:0.1em; }
  .hero-visual-ls {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .hero-circle {
    width: 460px; height: 460px;
    border-radius: 50%;
    background: linear-gradient(135deg, rgba(74,94,74,0.08) 0%, rgba(201,168,76,0.12) 100%);
    border: 1px solid var(--color-border);
    display: flex; align-items:center; justify-content:center;
    position: relative;
  }
  .hero-circle::before {
    content:'';
    position:absolute; inset:20px;
    border-radius:50%;
    border: 1px solid rgba(201,168,76,0.2);
  }
  .hero-circle::after {
    content:'✂️';
    font-size: 5rem;
  }
  .hero-float-badge {
    position: absolute;
    background: var(--color-white);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: 10px 16px;
    box-shadow: var(--shadow-md);
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--color-accent);
    white-space: nowrap;
  }

  /* ── MARQUEE ── */
  .ls-marquee { background:var(--color-accent); color:var(--color-white); overflow:hidden; white-space:nowrap; padding:12px 0; }
  .ls-marquee-inner { display:inline-flex; animation:marquee-ls 22s linear infinite; }
  .ls-marquee-item { font-family:var(--font-display); font-size:1.2rem; font-style:italic; letter-spacing:2px; padding:0 2.5rem; display:inline-flex; align-items:center; gap:1rem; }
  .ls-marquee-dot { width:5px; height:5px; border-radius:50%; background:var(--color-gold); flex-shrink:0; }

  /* ── SERVICE CARDS ── */
  .ls-services-bg { background:var(--color-surface); }
  .service-card-ls {
    background: var(--color-white);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: 2rem 1.75rem;
    height: 100%;
    transition: all var(--transition);
    position: relative;
    overflow: hidden;
    cursor: default;
  }
  /* ── SERVICE CARDS ── */
  .service-card-ls {
    background: rgba(255,255,255,0.4);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: var(--radius-md);
    padding: 2rem 1.75rem;
    height: 100%;
    transition: all var(--transition);
    position: relative;
    overflow: hidden;
    cursor: default;
  }

  .service-card-ls:hover {
    transform: translateY(-4px);
    box-shadow: 0 20px 60px rgba(74,94,74,0.15);
  }

  /* ── GLASS SHINE REAL ── */
  .service-card-ls::before {
    content: "";
    position: absolute;
    top: 0;
    left: -50%;
    width: 200%;
    height: 100%;
    background: linear-gradient(
      120deg,
      transparent 35%,
      rgba(255,255,255,0.25) 50%,
      transparent 65%
    );
    transform: translateX(-100%);
    transition: transform 0.9s ease;
    pointer-events: none;
  }

  .service-card-ls:hover::before {
    transform: translateX(100%);
  }
  .service-icon-ls { font-size:2rem; margin-bottom:1rem; display:block; }
  .service-title-ls { font-family:var(--font-display); font-size:1.3rem; font-style:italic; font-weight:600; color:var(--color-text); margin-bottom:0.5rem; }
  .service-desc-ls  { font-size: 1rem; color:var(--color-muted); line-height:1.7; margin-bottom:1.25rem; }
  .service-meta-ls  { display:flex; justify-content:space-between; align-items:center; padding-top:1rem; border-top:1px solid var(--color-border); }
  .service-price-ls    { font-family:var(--font-mono); font-size:0.78rem; color:var(--color-accent); font-weight:700; }
  .service-duration-ls { font-size:0.72rem; color:var(--color-muted); font-family:var(--font-mono); }

  /* ── BOOKING WIZARD ── */
  .ls-turnera-bg { background:var(--color-bg); }
  .ls-wizard {
    background: var(--color-white);
    border: 1px solid var(--color-border);
    border-radius: var(--radius-md);
    overflow: hidden;
    box-shadow: var(--shadow-lg);
  }
  .ls-steps {
    display: flex;
    border-bottom: 1px solid var(--color-border);
    background: var(--color-surface);
    overflow-x: auto;
    scrollbar-width: none;
  }
  .ls-steps::-webkit-scrollbar { display:none; }
  .ls-step-indicator {
    flex:1; min-width:140px;
    padding: 1.25rem 1.5rem;
    display: flex; align-items:center; gap:12px;
    border-right: 1px solid var(--color-border);
    opacity: 0.45;
    transition: all var(--transition);
  }
  .ls-step-indicator:last-child { border-right:none; }
  .ls-step-indicator.active { opacity:1; background:var(--color-white); }
  .ls-step-indicator.done   { opacity:0.75; }
  .ls-step-num {
    width: 30px; height:30px; border-radius:50%;
    border: 1.5px solid var(--color-border);
    display: flex; align-items:center; justify-content:center;
    font-family: var(--font-mono); font-size:0.68rem;
    flex-shrink: 0; transition: all var(--transition);
    color: var(--color-muted);
  }
  .ls-step-indicator.active .ls-step-num { border-color:var(--color-gold); color:var(--color-gold); }
  .ls-step-indicator.done   .ls-step-num { background:var(--color-accent); border-color:var(--color-accent); color:#fff; }
  .ls-step-label { font-size:0.72rem; font-weight:600; text-transform:uppercase; letter-spacing:0.08em; color:var(--color-muted); }
  .ls-step-indicator.active .ls-step-label { color:var(--color-text); }
  .ls-wizard-body { padding:2.5rem; }
  .ls-step-title { font-family:var(--font-display); font-size:2rem; font-style:italic; color:var(--color-text); margin-bottom:0.25rem; }
  .ls-step-sub   { font-size:0.85rem; color:var(--color-muted); margin-bottom:2rem; }

  /* Grilla servicios wizard */
  .ls-service-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:0.75rem; }
  .ls-service-option {
    border: 1.5px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: 1rem 1.1rem;
    cursor: pointer;
    transition: all var(--transition);
    display: flex; align-items:flex-start; gap:10px;
    background: transparent; text-align:left; color:var(--color-text); width:100%;
  }
  .ls-service-option:hover    { border-color:var(--color-accent); background:rgba(74,94,74,0.04); }
  .ls-service-option.selected { border-color:var(--color-accent); background:rgba(74,94,74,0.07); }
  .ls-option-icon  { font-size:1.25rem; flex-shrink:0; }
  .ls-option-name  { font-family:var(--font-display); font-size:1rem; font-style:italic; font-weight:600; }
  .ls-option-price { font-size:0.9rem; color:var(--color-muted); font-family:var(--font-mono); margin-top:2px; }

  /* Grilla profesionales */
  .ls-pro-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(160px,1fr)); gap:0.75rem; margin-top:1.5rem; }
  .ls-pro-option {
    border: 1.5px solid var(--color-border);
    border-radius: var(--radius-md);
    padding: 1.25rem 1rem;
    cursor: pointer;
    transition: all var(--transition);
    background: transparent; text-align:center; color:var(--color-text); width:100%;
  }
  .ls-pro-option:hover    { border-color:var(--color-gold); background:rgba(201,168,76,0.04); }
  .ls-pro-option.selected { border-color:var(--color-gold); background:rgba(201,168,76,0.08); }
  .ls-pro-emoji  { font-size:2rem; display:block; margin-bottom:0.5rem; }
  .ls-pro-name   { font-family:var(--font-display); font-size:1rem; font-style:italic; font-weight:600; display:block; }
  .ls-pro-role   { font-size:0.7rem; color:var(--color-muted); display:block; margin-top:2px; }
  .ls-pro-exp    { font-size:0.68rem; color:var(--color-gold); font-family:var(--font-mono); display:block; margin-top:4px; }

.ls-pro-icon {
  display: block;
  margin-bottom: 0.6rem;
  color: var(--color-gold);  /* esto debe llegar al SVG via currentColor */
}

  .ls-pro-icon svg {
    width: 26px;
    height: 26px;
  }
  /* Calendario */
  .ls-date-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:6px; margin-bottom:2rem; }
  .ls-day-header { font-size:0.62rem; text-align:center; color:var(--color-muted); font-family:var(--font-mono); text-transform:uppercase; padding-bottom:6px; }
  .ls-date-cell {
    aspect-ratio:1; display:flex; align-items:center; justify-content:center;
    border: 1.5px solid transparent;
    border-radius: var(--radius-sm);
    cursor: pointer; transition:all var(--transition);
    font-size:0.85rem; background:transparent; color:var(--color-text); padding:0;
  }
  .ls-date-cell:hover:not(:disabled) { border-color:var(--color-accent); color:var(--color-accent); }
  .ls-date-cell.selected { background:var(--color-accent); color:#fff; font-weight:700; border-color:var(--color-accent); }
  .ls-date-cell:disabled { opacity:0.2; cursor:not-allowed; }

  /* Horarios */
  .ls-time-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(88px,1fr)); gap:8px; }
  .ls-time-slot {
    border: 1.5px solid var(--color-border); border-radius:var(--radius-sm);
    padding:10px 8px; text-align:center; cursor:pointer;
    font-family:var(--font-mono); font-size:0.78rem;
    transition:all var(--transition); background:transparent; color:var(--color-text);
  }
  .ls-time-slot:hover:not(.unavailable) { border-color:var(--color-accent); color:var(--color-accent); }
  .ls-time-slot.selected    { background:var(--color-accent); color:#fff; font-weight:700; border-color:var(--color-accent); }
  .ls-time-slot.unavailable { opacity:0.2; cursor:not-allowed; text-decoration:line-through; }

  /* Campos */
  .ls-field { margin-bottom:1rem; }
  .ls-label { display:block; font-size:0.72rem; font-weight:600; text-transform:uppercase; letter-spacing:0.1em; color:var(--color-muted); margin-bottom:6px; }
  .ls-input {
    width:100%; background:var(--color-surface);
    border:1.5px solid var(--color-border);
    border-radius:var(--radius-sm); padding:12px 14px;
    color:var(--color-text); font-family:var(--font-body);
    font-size:0.9rem; transition:all var(--transition); outline:none;
  }
  .ls-input:focus { border-color:var(--color-accent); background:rgba(74,94,74,0.04); box-shadow:0 0 0 3px rgba(74,94,74,0.08); }
  .ls-input::placeholder { color:var(--color-muted); opacity:0.6; }
  .ls-textarea { resize:vertical; min-height:110px; }

  /* Confirmación */
  .ls-confirm-box {
    background: rgba(74,94,74,0.05);
    border: 1.5px solid rgba(74,94,74,0.2);
    border-radius: var(--radius-md);
    padding: 2rem; margin-bottom:1.5rem;
  }
  .ls-confirm-row { display:flex; align-items:center; gap:10px; padding:10px 0; border-bottom:1px solid var(--color-border); font-size:0.9rem; }
  .ls-confirm-row:last-child { border-bottom:none; }
  .ls-confirm-label { color:var(--color-muted); font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; min-width:100px; font-family:var(--font-mono); }
  .ls-confirm-val   { color:var(--color-text); font-weight:500; }
  .ls-send-options  { display:grid; grid-template-columns:1fr 1fr; gap:0.75rem; }

/* ── TEAM ── */
  .team-card {
    background: rgba(255,255,255,0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: var(--radius-md);
    padding: 2.5rem 2rem;
    text-align: center;
    transition: all var(--transition);
    height: 100%;
  }
  .team-card:hover { transform:translateY(-4px); box-shadow:0 20px 60px rgba(74,94,74,0.15); }
  .team-emoji  { font-size:3rem; display:block; margin-bottom:1rem; }
  .team-name   { font-family:var(--font-display); font-size:1.4rem; font-style:italic; font-weight:600; margin-bottom:4px; }
  .team-role   { font-size:0.78rem; color:var(--color-gold); font-weight:600; text-transform:uppercase; letter-spacing:0.1em; font-family:var(--font-mono); }
  .team-spec   { font-size:0.85rem; color:var(--color-muted); margin-top:8px; }
  .team-exp    { font-size:0.72rem; color:var(--color-muted); font-family:var(--font-mono); margin-top:4px; }

/* ── TESTIMONIALS ── */
  .testimonial-card-ls {
    background: rgba(255,255,255,0.6);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.8);
    border-radius: var(--radius-md);
    padding: 2rem;
    height: 100%;
    position: relative;
    transition: all var(--transition);
  }
  .testimonial-card-ls:hover { box-shadow:0 20px 60px rgba(74,94,74,0.15); transform:translateY(-2px); }
  .testimonial-card-ls::before { content:'"'; position:absolute; top:1rem; right:1.5rem; font-family:var(--font-display); font-size:5rem; font-style:italic; color:var(--color-gold); opacity:0.15; line-height:1; }
  .testimonial-stars-ls  { color:var(--color-gold); font-size:0.9rem; letter-spacing:2px; margin-bottom:1rem; }
  .testimonial-text-ls   { font-size:0.95rem; color:var(--color-muted); line-height:1.8; margin-bottom:1.5rem; font-style:italic; }
  .testimonial-author-ls { font-family:var(--font-display); font-size:1.1rem; font-style:italic; font-weight:600; color:var(--color-text); }
  .testimonial-service-ls{ font-size:0.72rem; color:var(--color-gold); font-family:var(--font-mono); text-transform:uppercase; letter-spacing:0.08em; }

  /* ── CONTACT ── */
  .ls-contact-bg { background:var(--color-surface); }
  .ls-contact-info-card { background:var(--color-white); border:1px solid var(--color-border); border-radius:var(--radius-md); padding:2rem; height:100%; }
  .ls-contact-form-card { background:var(--color-white); border:1px solid var(--color-border); border-radius:var(--radius-md); padding:2.5rem; }
  .ls-info-item { display:flex; gap:1rem; padding:1.25rem 0; border-bottom:1px solid var(--color-border); }
  .ls-info-item:last-child { border-bottom:none; padding-bottom:0; }
  .ls-info-icon  { font-size:1.25rem; flex-shrink:0; margin-top:2px; }
  .ls-info-label { font-size:0.65rem; text-transform:uppercase; letter-spacing:0.12em; color:var(--color-gold); font-family:var(--font-mono); margin-bottom:3px; }
  .ls-info-val   { font-size:0.95rem; font-weight:500; color:var(--color-text); }

  /* ── FOOTER ── */
  .ls-footer { background:var(--color-accent); color:var(--color-white); padding:3rem 0 1.5rem; }
  .ls-footer-logo { font-family:var(--font-display); font-size:2rem; font-style:italic; font-weight:600; color:var(--color-white); letter-spacing:2px; }
  .ls-footer-logo span { color:var(--color-gold); font-style:normal; }
  .ls-footer-tagline { font-size:0.8rem; color:rgba(255,255,255,0.6); margin-top:4px; font-style:italic; }
  .ls-footer-divider { border-color:rgba(255,255,255,0.15); margin:2rem 0 1rem; }
  .ls-footer-copy { font-size:0.72rem; color:rgba(255,255,255,0.5); font-family:var(--font-mono); }
  .ls-footer-link { color:rgba(255,255,255,0.7); text-decoration:none; font-size:1rem; margin-bottom:6px; display:block; transition:color var(--transition); }
  .ls-footer-link:hover { color:var(--color-gold); }
  .ls-footer-col-title { font-size:0.95rem; text-transform:uppercase; letter-spacing:0.15em; color:rgba(255,255,255,0.4); font-family:var(--font-mono); margin-bottom:0.75rem; }

  /* ── TOAST ── */
  .ls-toast {
    position:fixed; bottom:2rem; right:2rem; z-index:9999;
    background:var(--color-white); border:1px solid var(--color-border);
    border-left:4px solid var(--color-gold);
    border-radius:var(--radius-md);
    padding:1rem 1.5rem; max-width:340px;
    animation:toast-in-ls 0.3s ease;
    box-shadow:var(--shadow-lg);
  }
  .ls-toast-title { font-weight:700; color:var(--color-text); font-size:0.9rem; font-family:var(--font-display); font-style:italic; }
  .ls-toast-msg   { font-size:0.8rem; color:var(--color-muted); margin-top:3px; }

  /* ── SUCCESS ── */
  .ls-success-check {
    width:68px; height:68px; border-radius:50%;
    background:rgba(74,94,74,0.08);
    border:2px solid var(--color-accent);
    display:flex; align-items:center; justify-content:center;
    font-size:1.75rem; margin:0 auto 1.5rem;
    animation:pop-in-ls 0.4s cubic-bezier(0.34,1.56,0.64,1);
  }

  /* ── FAB ── */
  .ls-fab {
    position:fixed; bottom:1.75rem; left:1.75rem; z-index:990;
    width:54px; height:54px; border-radius:50%;
    background:#25D366; display:flex; align-items:center; justify-content:center;
    font-size:1.5rem; box-shadow:0 4px 20px rgba(37,211,102,0.35);
    text-decoration:none; transition:transform var(--transition);
  }
  .ls-fab:hover { transform:scale(1.1); }

  /* ── ANIMATIONS ── */
  @keyframes marquee-ls { from{transform:translateX(0)} to{transform:translateX(-50%)} }
  @keyframes toast-in-ls { from{transform:translateY(20px);opacity:0} to{transform:translateY(0);opacity:1} }
  @keyframes pop-in-ls   { from{transform:scale(0);opacity:0} to{transform:scale(1);opacity:1} }
  @keyframes pulse-dot   { 0%,100%{opacity:1} 50%{opacity:0.4} }
  @keyframes float       { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

  /* ── RESPONSIVE ── */
  @media(max-width:768px){
    .hamburger-ls{display:flex}
    .nav-links-ls{display:none}
    .nav-links-ls.open{
      display:flex; flex-direction:column;
      position:fixed; top:70px; left:0; right:0;
      background:rgba(250,248,244,0.38);
      backdrop-filter:blur(16px);
      padding:1.5rem 2rem;
      border-bottom:1px solid var(--color-border);
      z-index:999;
    }
    .nav-links-ls.open a{ margin-left:0; margin-bottom:1rem; font-size:0.9rem; }
    .btn-nav-ls{ margin-left:0 !important; }
    .hero-circle{ width:260px; height:260px; }
    .ls-wizard-body{ padding:1.5rem; }
    .ls-send-options{ grid-template-columns:1fr; }
    .ls-date-grid{ grid-template-columns:repeat(5,1fr); }
  }
  @media(max-width:576px){
    .ls-service-grid{ grid-template-columns:1fr; }
    .ls-pro-grid{ grid-template-columns:repeat(2,1fr); }
  }
    /*
 * globalStyles.booking.additions.css
 * ─────────────────────────────────────────────────────────────────
 * Parche responsive para la vista Booking.
 * Agregar al final del string GLOBAL_CSS en globalStyles.js
 * ─────────────────────────────────────────────────────────────────
 */

/* ── AOS: override de color para que use la paleta del proyecto ── */
[data-aos] {
  /* El color de los efectos AOS hereda la paleta — no override necesario */
}

/* ── Wizard body: padding adaptativo ── */
.ls-wizard-body {
  padding: clamp(1rem, 4vw, 2.5rem);
}

/* ── Calendario: en pantallas muy pequeñas reducir gap ── */
@media (max-width: 400px) {
  .ls-date-grid {
    gap: 3px;
  }
  .ls-date-cell {
    font-size: 0.75rem;
  }
  .ls-day-header {
    font-size: 0.55rem;
  }
}

/* ── Horarios: ya gestionados con row/col de BS5 en CalendarPicker,
   pero mantenemos el slot base responsive ── */
.ls-time-slot {
  padding: clamp(7px, 1.5vw, 10px) clamp(4px, 1vw, 8px);
  font-size: clamp(0.7rem, 1.5vw, 0.78rem);
}

/* ── Opciones de servicio: asegurar altura mínima cómoda en touch ── */
.ls-service-option {
  min-height: 64px;
}

/* ── Accordion del resumen (mobile/tablet) ── */
.accordion-button:not(.collapsed) {
  background: var(--color-surface) !important;
  color: var(--color-gold) !important;
  box-shadow: none !important;
}
.accordion-button::after {
  filter: sepia(1) saturate(3) hue-rotate(10deg); /* tiñe la flecha de Bootstrap al dorado */
}

/* ── Botones de acción: full-width en mobile ── */
@media (max-width: 575px) {
  .btn-primary-ls,
  .btn-outline-ls,
  .btn-gold,
  .btn-wa {
    padding: 12px 20px;
    font-size: 0.8rem;
    letter-spacing: 0.08em;
  }
}

/* ── Sticky sidebar desktop ── */
@media (min-width: 992px) {
  .ls-wizard .col-lg-4 {
    /* el sticky ya está inline en el componente */
  }
}

/* ── Progress bar nativa de Bootstrap override con paleta ── */
.progress {
  background-color: var(--color-border) !important;
}
.progress-bar {
  background: linear-gradient(90deg, var(--color-accent), var(--color-gold)) !important;
}

/* ── Responsive: success screen botones ── */
@media (max-width: 575px) {
  .ls-send-options {
    grid-template-columns: 1fr !important;
  }
}
  /*
 * globalStyles.about.additions.css
 * ────────────────────────────────────────────────────────────────
 * Agregar al final del string GLOBAL_CSS, después del bloque booking.
 * ────────────────────────────────────────────────────────────────
 */

/* ── Team card: padding adaptativo en mobile ── */
.team-card {
  padding: clamp(1.25rem, 3vw, 2.5rem) clamp(1rem, 2.5vw, 2rem);
}

/* ── Team name: tamaño fluido ── */
.team-name {
  font-size: clamp(1rem, 2.5vw, 1.4rem);
}

/* ── Team role, spec, exp: legibles en 2-col mobile ── */
.team-role { font-size: clamp(0.65rem, 1.5vw, 0.78rem); }
.team-spec { font-size: clamp(0.75rem, 1.8vw, 0.85rem); }

/* ── Feature card icon wrapper: no shrink en flex ── */
.service-card-ls .ls-feature-icon {
  flex-shrink: 0;
}

/* ── Overlay más opaco en mobile (texto más legible sobre foto) ── */
@media (max-width: 768px) {
  #nosotras > div:first-child {
    background: rgba(250,248,244,0.33) !important;
  }
  /* backgroundAttachment fixed no funciona bien en iOS — fallback */
  #nosotras {
    background-attachment: scroll !important;
  }
}

/* ── Stats: wrap limpio en xs ── */
@media (max-width: 400px) {
  #nosotras .d-flex.flex-wrap {
    gap: 1rem !important;
  }
}
  /*
 * globalStyles.about.additions
 * Agregar al final del string GLOBAL_CSS en globalStyles.js
 * ─────────────────────────────────────────────────────────
 */

/* ── About: overlay posicionado ── */
.ls-about-overlay {
  position: absolute;
  inset: 0;
  background: rgba(250,248,244,0.42);
  z-index: 0;
}

/* ── About: iOS no soporta background-attachment:fixed → fallback ── */
@media (max-width: 768px) {
  #nosotras {
    background-attachment: scroll !important;
  }
  .ls-about-overlay {
    background: rgba(250,248,244,0.53);
  }
}

/* ── Team section: fondo surface diferenciado ── */
.ls-team-bg {
  background: var(--color-surface);
}

/* ── Team card: padding adaptativo ── */
.team-card {
  padding: clamp(1.25rem, 3vw, 2.5rem) clamp(0.75rem, 2vw, 2rem);
}

/* ── Team typography: fluida ── */
.team-name { font-size: clamp(0.9rem, 2.5vw, 1.4rem); }
.team-role { font-size: clamp(0.62rem, 1.4vw, 0.78rem); }
.team-spec { font-size: clamp(0.72rem, 1.6vw, 0.85rem); }
/*
 * globalStyles.team-testimonials.additions
 * Agregar al final del string GLOBAL_CSS en globalStyles.js
 * ─────────────────────────────────────────────────────────
 */

/* ── Team: badge de experiencia ── */
.ls-exp-badge {
  display:       inline-block;
  background:    rgba(201,168,76,0.08);
  border:        1px solid rgba(201,168,76,0.22);
  border-radius: var(--radius-lg);
  padding:       4px 14px;
  font-size:     0.66rem;
  color:         var(--color-gold);
  font-family:   var(--font-mono);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  white-space:   nowrap;
}

/* ── Team: tipografía fluida ── */
.team-name { font-size: clamp(0.88rem, 2.2vw, 1.4rem); }
.team-role { font-size: clamp(0.62rem, 1.3vw, 0.78rem); }
.team-spec { font-size: clamp(0.72rem, 1.5vw, 0.85rem); }

/* ── Team: padding de card adaptativo ── */
.team-card {
  padding: clamp(1.25rem, 3vw, 2.5rem) clamp(0.75rem, 2vw, 2rem);
}

/* ── Testimonials: overlay posicionado ── */
.ls-testimonials-overlay {
  position: absolute;
  inset: 0;
  background: rgba(250,248,244,0.38);
  z-index: 0;
}

/* ── Testimonials: iOS fallback para parallax ── */
@media (max-width: 768px) {
  #testimonials {
    background-attachment: scroll !important;
  }
  .ls-testimonials-overlay {
    background: rgba(250,248,244,0.$2);
  }
}

/* ── Testimonial card: texto fluido ── */
.testimonial-text-ls {
  font-size: clamp(0.82rem, 1.8vw, 0.95rem);
  line-height: 1.8;
}
`;
