// madu.log — interações: efeitos sonoros, digitação, terminal e filtros.
(() => {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- efeitos sonoros (WebAudio, sem arquivos) ---------- */
  let somLigado = true; // som ligado por padrão
  let ctx = null;

  const audio = () => {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };

  const tone = (f1, f2, dur, type, vol, delay = 0) => {
    const c = audio(); if (!c) return;
    const t = c.currentTime + delay, o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.02);
  };

  const noise = (dur, vol, freq) => {
    const c = audio(); if (!c) return;
    const n = Math.floor(c.sampleRate * dur), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
    s.buffer = buf; s.connect(f); f.connect(g); g.connect(c.destination); s.start();
  };

  const sfx = (name, force = false) => {
    if (!somLigado && !force) return;
    switch (name) {
      case 'pop': tone(520, 980, 0.09, 'sine', 0.12); break;
      case 'tick': tone(1800, 1400, 0.03, 'triangle', 0.05); break;
      case 'click': tone(900, 400, 0.06, 'square', 0.04); break;
      case 'key': noise(0.03, 0.25, 2600 + Math.random() * 800); break;
      case 'shutter': noise(0.05, 0.5, 1800); noise(0.09, 0.35, 900); break;
      case 'chime': tone(660, 660, 0.18, 'sine', 0.1); tone(990, 990, 0.3, 'sine', 0.08, 0.1); break;
      case 'err': tone(220, 140, 0.18, 'sawtooth', 0.04); break;
    }
  };

  const botaoSom = document.getElementById('som');
  const labelSom = document.getElementById('som-label');
  const pintarSom = () => {
    botaoSom.setAttribute('aria-pressed', String(somLigado));
    botaoSom.style.background = somLigado ? '#1E1B1F' : 'transparent';
    botaoSom.style.color = somLigado ? '#FBF3E4' : '#1E1B1F';
    labelSom.textContent = somLigado ? 'som ligado' : 'som desligado';
  };
  pintarSom();
  botaoSom.addEventListener('click', () => {
    somLigado = !somLigado;
    pintarSom();
    if (somLigado) sfx('chime', true);
  });

  // O navegador só libera áudio depois do primeiro clique, toque ou tecla.
  // Assim que a pessoa interage, o som (já ligado) começa a funcionar.
  const destravar = () => {
    if (somLigado) audio();
    ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.removeEventListener(ev, destravar, true));
  };
  ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => window.addEventListener(ev, destravar, true));

  document.querySelectorAll('[data-hover]').forEach((el) => {
    el.addEventListener('mouseenter', () => sfx(el.dataset.hover));
  });
  document.querySelectorAll('[data-click]').forEach((el) => {
    el.addEventListener('click', () => sfx(el.dataset.click));
  });

  /* ---------- header fixo, voltar ao topo e aba ativa ---------- */
  const topo = document.querySelector('.topo-fixo');
  const voltar = document.getElementById('voltar-topo');
  const aoRolar = () => {
    const y = window.scrollY;
    topo.classList.toggle('rolou', y > 8);
    voltar.classList.toggle('visivel', y > 700);
  };
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  const abas = document.querySelectorAll('.nav-abas a');
  const alvos = [...abas].map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        abas.forEach((a) => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + e.target.id)));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    alvos.forEach((el) => obs.observe(el));
  }

  /* ---------- digitação do $foco ---------- */
  const focos = ['dev full-stack.', 'infraestrutura.', 'automação.', 'observabilidade.'];
  const typed = document.getElementById('typed');
  if (reduce) {
    typed.textContent = focos.join(' · ');
  } else {
    let fi = 0, ci = 0, apagando = false;
    const tick = () => {
      const w = focos[fi];
      if (!apagando) {
        ci++;
        if (ci >= w.length) { apagando = true; typed.textContent = w; return setTimeout(tick, 1600); }
      } else {
        ci--;
        if (ci <= 0) { apagando = false; fi = (fi + 1) % focos.length; }
      }
      typed.textContent = w.slice(0, ci);
      setTimeout(tick, apagando ? 40 : 90);
    };
    tick();
  }

  /* ---------- terminal ---------- */
  const saidas = {
    help: 'comandos: whoami · ls · stack · contato · sudo · clear',
    whoami: 'Madu. Escrevo o código e cuido de onde ele roda.\nDev full-stack de origem, infra por escolha.',
    ls: 'fermenta/  pibot/  lidar-2d/  chat-ia/',
    stack: 'dev: Java Spring Vue React Vite TypeScript PostgreSQL\ninfra: Linux Docker n8n Prometheus Grafana Nginx Supabase Vercel',
    contato: 'eduardacremacarlos2016@gmail.com\nlinkedin.com/in/maria-eduarda-crema-carlos-673a13174\ngithub.com/MaduhCrema',
    sudo: 'permissão negada… mas topo uma conversa ✶'
  };
  const out = document.getElementById('term-out');
  const body = document.getElementById('term-body');
  const form = document.getElementById('term-form');
  const cli = document.getElementById('cli');

  const linha = (texto, cor) => {
    const d = document.createElement('div');
    d.style.color = cor;
    d.style.whiteSpace = 'pre-wrap';
    d.textContent = texto;
    out.appendChild(d);
  };

  const rodar = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') { out.replaceChildren(); sfx('click'); return; }
    const ok = Object.prototype.hasOwnProperty.call(saidas, cmd);
    linha('$ ' + raw, '#7BD88F');
    linha(ok ? saidas[cmd] : `comando não encontrado: ${raw} (tente help)`, ok ? '#E9D9C8' : '#F3A6C6');
    while (out.children.length > 14) out.firstElementChild.remove();
    body.scrollTop = body.scrollHeight;
    sfx(ok ? 'chime' : 'err');
  };

  form.addEventListener('submit', (e) => { e.preventDefault(); rodar(cli.value); cli.value = ''; });
  cli.addEventListener('input', () => sfx('key'));
  document.querySelectorAll('[data-cmd]').forEach((b) => b.addEventListener('click', () => rodar(b.dataset.cmd)));

  /* ---------- filtro de projetos ---------- */
  const chips = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('.grid-proj .card');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    cards.forEach((card) => { card.hidden = f !== 'todos' && card.dataset.area !== f; });
    sfx('click');
  }));

  /* cards sem link ainda não navegam */
  cards.forEach((card) => card.addEventListener('click', (e) => {
    if (card.getAttribute('href') === '#') { e.preventDefault(); sfx('shutter'); }
  }));
})();
