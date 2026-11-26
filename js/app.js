/* ==========================================================================
   29N · Guía de Presidencia de Mesa — Aplicación Interactiva Offline
   Zero dependencies · Safe storage fallback for iOS Quick Look / iCloud
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.GUIA_29N;
  if (!DATA) return;

  /* ------------------------------------------------------------------------
     1. Almacenamiento seguro (localStorage + fallback automático en memoria)
     ------------------------------------------------------------------------ */
  const MemoryFallback = Object.create(null);
  let storagePersistent = true;
  try {
    const testKey = '__guia29n_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
  } catch (err) {
    storagePersistent = false;
  }

  const SafeStore = {
    isPersistent: storagePersistent,
    get(key, fallback) {
      try {
        const raw = storagePersistent ? window.localStorage.getItem(key) : MemoryFallback[key];
        if (raw === null || raw === undefined) return fallback;
        return JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      MemoryFallback[key] = raw;
      if (storagePersistent) {
        try {
          window.localStorage.setItem(key, raw);
        } catch (e) {
          /* ignore quota errors */
        }
      }
    },
    getString(key) {
      try {
        return storagePersistent ? window.localStorage.getItem(key) : (MemoryFallback[key] || null);
      } catch (e) {
        return null;
      }
    },
    setString(key, value) {
      MemoryFallback[key] = value;
      if (storagePersistent) {
        try { window.localStorage.setItem(key, value); } catch (e) {}
      }
    },
    remove(key) {
      delete MemoryFallback[key];
      if (storagePersistent) {
        try { window.localStorage.removeItem(key); } catch (e) {}
      }
    }
  };

  /* ------------------------------------------------------------------------
     2. Estado de la aplicación
     ------------------------------------------------------------------------ */
  const defaultActas = {
    congreso: { censo: '', altas: '0', errores: '0', votCensados: '', votInterv: '0', sobres: '', candidaturas: '', blancos: '0', nulos: '0' },
    senado:   { censo: '', altas: '0', errores: '0', votCensados: '', votInterv: '0', sobres: '', candidaturas: '', blancos: '0', nulos: '0' }
  };

  const state = {
    tab: 'jornada',
    phaseId: detectRecommendedPhase(),
    toolId: 'puede-votar',
    sosFilter: 'todas',
    voteChamber: 'todas',
    tratoSubtab: 'accesibilidad',
    docsSubtab: 'documentos',
    actaChamber: 'congreso',
    voterPath: ['start'],
    voterVerdict: null,
    checks: SafeStore.get('guia29n_checks', {}),
    settings: Object.assign(
      { constituency: 'peninsula', mesaId: '', jezPhone: '', repInfo: '' },
      SafeStore.get('guia29n_settings', {})
    ),
    interruption: Object.assign(
      { runningSince: null, manualMinutes: 0, logs: [] },
      SafeStore.get('guia29n_interruption', {})
    ),
    actas: Object.assign(
      {
        congreso: Object.assign({}, defaultActas.congreso),
        senado: Object.assign({}, defaultActas.senado)
      },
      SafeStore.get('guia29n_actas', {})
    )
  };

  let timerIntervalId = null;

  /* ------------------------------------------------------------------------
     3. Utilidades
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function detectRecommendedPhase() {
    const now = new Date();
    const h = now.getHours();
    if (h < 9) return 'constitucion';
    if (h < 20) return 'votacion';
    if (h < 22) return 'escrutinio';
    return 'sobres';
  }

  function getConstituency() {
    return DATA.constituencies[state.settings.constituency] || DATA.constituencies.peninsula;
  }

  function formatMinutesAsClosingTime(totalMinutes) {
    const baseMinutes = 20 * 60 + Math.max(0, Math.round(totalMinutes));
    const h = Math.floor(baseMinutes / 60) % 24;
    const m = baseMinutes % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
  }

  function formatDuration(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function getTotalInterruptedMinutes() {
    let mins = Number(state.interruption.manualMinutes) || 0;
    for (const entry of state.interruption.logs) {
      mins += Number(entry.minutes) || 0;
    }
    if (state.interruption.runningSince) {
      const elapsedSec = Math.max(0, Math.floor((Date.now() - state.interruption.runningSince) / 1000));
      mins += Math.ceil(elapsedSec / 60);
    }
    return mins;
  }

  function saveChecks() { SafeStore.set('guia29n_checks', state.checks); }
  function saveSettings() { SafeStore.set('guia29n_settings', state.settings); }
  function saveInterruption() { SafeStore.set('guia29n_interruption', state.interruption); }
  function saveActas() { SafeStore.set('guia29n_actas', state.actas); }

  function updateHeaderStatus() {
    const el = document.getElementById('live-status-text');
    if (!el) return;
    const c = getConstituency();
    if (state.settings.mesaId && state.settings.mesaId.trim()) {
      el.textContent = state.settings.mesaId.trim() + ' · Senado máx. ' + c.senateMax;
    } else {
      el.textContent = c.shortLabel;
    }
  }

  /* ------------------------------------------------------------------------
     4. Render principal y enrutamiento por pestañas
     ------------------------------------------------------------------------ */
  const viewRoot = document.getElementById('view-root');

  function setTab(tabName, options) {
    state.tab = tabName;
    if (options && options.phaseId) state.phaseId = options.phaseId;
    if (options && options.toolId) state.toolId = options.toolId;
    if (options && options.sosFilter) state.sosFilter = options.sosFilter;
    if (options && options.tratoSubtab) state.tratoSubtab = options.tratoSubtab;
    if (options && options.docsSubtab) state.docsSubtab = options.docsSubtab;

    document.querySelectorAll('.nav-item').forEach((btn) => {
      if (btn.dataset.tab === tabName) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    renderCurrentView();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function renderCurrentView() {
    stopTimerTick();
    updateHeaderStatus();

    if (state.tab === 'jornada') {
      viewRoot.innerHTML = renderJornadaView();
    } else if (state.tab === 'asistentes') {
      viewRoot.innerHTML = renderAsistentesView();
      if (state.toolId === 'prorroga' && state.interruption.runningSince) {
        startTimerTick();
      }
    } else if (state.tab === 'sos') {
      viewRoot.innerHTML = renderSosView();
    } else if (state.tab === 'trato') {
      viewRoot.innerHTML = renderTratoView();
    } else if (state.tab === 'docs') {
      viewRoot.innerHTML = renderDocsView();
    }
  }

  /* ------------------------------------------------------------------------
     5. VISTA 1: JORNADA (4 FASES + CHECKLISTS)
     ------------------------------------------------------------------------ */
  function renderJornadaView() {
    const phase = DATA.phases.find((p) => p.id === state.phaseId) || DATA.phases[0];
    const c = getConstituency();
    const totalPaused = getTotalInterruptedMinutes();

    let html = '';

    // Status strip with Mesa shortcuts & live prorrogue warning if active
    html += '<div class="status-strip">';
    html += '<div><strong>29N · Cortes Generales 2026</strong><br><span style="color:var(--ink-muted)">' + escapeHtml(c.shortLabel) + '</span></div>';
    html += '<div class="status-strip-actions">';
    if (state.settings.jezPhone) {
      html += '<a class="btn btn-sm btn-secondary" href="tel:' + escapeHtml(state.settings.jezPhone.replace(/\s+/g, '')) + '">Llamar JEZ</a>';
    }
    html += '<button type="button" class="btn btn-sm btn-secondary" data-action="go-tool" data-tool="puede-votar">¿Puede votar?</button>';
    html += '</div></div>';

    if (totalPaused > 0) {
      html += '<div class="callout callout-warn"><strong>Prórroga activa registrada: +' + totalPaused + ' min</strong><span>Nueva hora estimada de cierre de esta Mesa: <strong>' + formatMinutesAsClosingTime(totalPaused) + '</strong>. <button type="button" class="term-link" data-action="go-tool" data-tool="prorroga">Ver calculadora</button></span></div>';
    }

    // Phase pills
    html += '<div class="pill-bar" role="tablist" aria-label="Fases de la jornada">';
    for (const p of DATA.phases) {
      const active = p.id === phase.id;
      html += '<button type="button" class="pill-btn' + (active ? ' active' : '') + '" role="tab" aria-selected="' + active + '" data-phase="' + p.id + '">';
      html += '<span>' + escapeHtml(p.shortTitle) + '</span>';
      html += '<span class="pill-time">' + escapeHtml(p.timeRange) + '</span>';
      html += '</button>';
    }
    html += '</div>';

    // Phase header
    html += '<section class="section-intro">';
    html += '<div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap"><span class="badge badge-brand">' + escapeHtml(phase.timeRange) + '</span>';
    html += '<span class="badge badge-congreso">Blanco: Congreso</span><span class="badge badge-senado">Sepia: Senado</span></div>';
    html += '<h1>' + escapeHtml(phase.title) + '</h1>';
    html += '<p>' + escapeHtml(phase.summary) + '</p>';
    html += '</section>';

    if (phase.calloutBanner) {
      html += '<div class="callout callout-' + phase.calloutBanner.type + '"><strong>' + escapeHtml(phase.calloutBanner.title) + '</strong><span>' + escapeHtml(phase.calloutBanner.text) + '</span></div>';
    }

    // Interactive checklist card (if phase has checklist)
    if (phase.checklist && phase.checklist.length) {
      const doneCount = phase.checklist.filter((item) => Boolean(state.checks[item.id])).length;
      const pct = Math.round((doneCount / phase.checklist.length) * 100);
      html += '<section class="card" data-checklist-card="' + escapeHtml(phase.id) + '">';
      html += '<div class="card-header"><div><h2 class="card-title">' + escapeHtml(phase.checklistTitle) + '</h2>';
      html += '<p class="card-subtitle">Toca cada elemento al completarlo (se guarda en el dispositivo).</p></div>';
      html += '<span class="badge ' + (doneCount === phase.checklist.length ? 'badge-ok' : 'badge-info') + '" data-checklist-badge>' + doneCount + ' / ' + phase.checklist.length + '</span></div>';
      html += '<div class="progress-row"><div class="progress-track"><div class="progress-fill" data-checklist-fill style="width:' + pct + '%"></div></div><span data-checklist-pct>' + pct + '%</span></div>';
      html += '<div class="checklist">';
      for (const item of phase.checklist) {
        const checked = Boolean(state.checks[item.id]);
        html += '<label class="check-row' + (checked ? ' is-done' : '') + '">';
        html += '<input type="checkbox" data-check-id="' + escapeHtml(item.id) + '"' + (checked ? ' checked' : '') + '>';
        html += '<span class="check-text"><span class="check-label">' + escapeHtml(item.label) + '</span>';
        if (item.note) html += '<span class="check-note">' + escapeHtml(item.note) + '</span>';
        html += '</span></label>';
      }
      html += '</div></section>';
    }

    // Envelopes 1, 2, 3 visual layout for Phase 4
    if (phase.envelopes) {
      html += '<div class="envelope-grid">';
      for (const env of phase.envelopes) {
        html += '<section class="envelope-card">';
        html += '<div class="envelope-flap"><strong>' + escapeHtml(env.number) + '</strong><span class="badge badge-brand">' + escapeHtml(env.dest) + '</span></div>';
        html += '<div class="envelope-body">';
        html += '<p style="font-size:0.84rem;color:var(--ink-muted)"><strong>Entrega:</strong> ' + escapeHtml(env.who) + '</p>';
        html += '<ul>';
        for (const it of env.items) {
          html += '<li>' + escapeHtml(it) + '</li>';
        }
        html += '</ul></div></section>';
      }
      html += '</div>';
    }

    // Quick tool shortcuts inside relevant phases
    if (phase.id === 'votacion') {
      html += '<div class="card" style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between">';
      html += '<div><strong>Herramientas rápidas para esta fase</strong><div class="card-subtitle">Resuelve dudas en segundos sin buscar en el manual.</div></div>';
      html += '<div style="display:flex;gap:0.45rem;flex-wrap:wrap">';
      html += '<button type="button" class="btn btn-sm btn-primary" data-action="go-tool" data-tool="puede-votar">¿Puede votar?</button>';
      html += '<button type="button" class="btn btn-sm btn-secondary" data-action="go-tool" data-tool="prorroga">Prórroga</button>';
      html += '</div></div>';
    } else if (phase.id === 'escrutinio') {
      html += '<div class="card" style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between">';
      html += '<div><strong>Herramientas de escrutinio</strong><div class="card-subtitle">Clasifica papeletas dudosas y valida el cuadre antes de escribir el acta.</div></div>';
      html += '<div style="display:flex;gap:0.45rem;flex-wrap:wrap">';
      html += '<button type="button" class="btn btn-sm btn-primary" data-action="go-tool" data-tool="clasificador">Válido / Blanco / Nulo</button>';
      html += '<button type="button" class="btn btn-sm btn-secondary" data-action="go-tool" data-tool="actas">Cuadre de Actas</button>';
      html += '</div></div>';
    }

    // Phase content blocks (Easy-read steps + expandable Official detail)
    for (const block of phase.blocks) {
      html += '<article class="card" id="' + escapeHtml(block.id) + '">';
      html += '<div class="card-header"><h2 class="card-title">' + escapeHtml(block.title) + '</h2>';
      if (block.badge) {
        html += '<span class="badge badge-' + escapeHtml(block.badgeType || 'brand') + '">' + escapeHtml(block.badge) + '</span>';
      }
      html += '</div>';
      html += '<ol class="step-list">';
      block.steps.forEach((step, idx) => {
        html += '<li class="step-item"><span class="step-num">' + (idx + 1) + '</span><span>' + escapeHtml(step) + '</span></li>';
      });
      html += '</ol>';
      if (block.callout) {
        html += '<div class="callout callout-' + escapeHtml(block.callout.type) + '" style="margin-top:0.75rem"><strong>' + escapeHtml(block.callout.title) + '</strong><span>' + escapeHtml(block.callout.text) + '</span></div>';
      }
      if (block.officialText) {
        html += '<details class="official-details">';
        html += '<summary><span>Detalle oficial / Normativa LOREG-JEC</span></summary>';
        html += '<div class="official-body"><p>' + escapeHtml(block.officialText) + '</p><span class="official-ref">' + escapeHtml(block.officialRef) + '</span></div>';
        html += '</details>';
      }
      html += '</article>';
    }

    // Rights banner at bottom of Phase 1
    if (phase.rightsBanner) {
      html += '<section class="card">';
      html += '<div class="card-header"><h2 class="card-title">' + escapeHtml(phase.rightsBanner.title) + '</h2><span class="badge badge-ok">Dieta 75 €</span></div>';
      html += '<ul>';
      for (const r of phase.rightsBanner.items) {
        html += '<li>' + escapeHtml(r) + '</li>';
      }
      html += '</ul></section>';
    }

    return html;
  }

  /* ------------------------------------------------------------------------
     6. VISTA 2: ASISTENTES INTERACTIVOS (4 HERRAMIENTAS)
     ------------------------------------------------------------------------ */
  function renderAsistentesView() {
    const tools = [
      { id: 'puede-votar', label: '¿Puede votar?' },
      { id: 'clasificador', label: 'Válido / Nulo' },
      { id: 'prorroga', label: 'Prórroga' },
      { id: 'actas', label: 'Cuadre Actas' }
    ];

    let html = '<section class="section-intro"><h1>Asistentes interactivos</h1><p>Herramientas de decisión y cálculo rápido para evitar errores en directo.</p></section>';
    html += '<div class="pill-bar" role="tablist" aria-label="Herramientas interactivas">';
    for (const t of tools) {
      const active = state.toolId === t.id;
      html += '<button type="button" class="pill-btn' + (active ? ' active' : '') + '" role="tab" aria-selected="' + active + '" data-tool-tab="' + t.id + '">' + escapeHtml(t.label) + '</button>';
    }
    html += '</div>';

    if (state.toolId === 'puede-votar') html += renderVoterDecisionTool();
    else if (state.toolId === 'clasificador') html += renderVoteClassifierTool();
    else if (state.toolId === 'prorroga') html += renderProrrogaTool();
    else if (state.toolId === 'actas') html += renderActasTool();

    return html;
  }

  function renderVoterDecisionTool() {
    let html = '<section class="card">';
    html += '<div class="card-header"><div><h2 class="card-title">Árbol de decisión: ¿Puede votar esta persona?</h2><p class="card-subtitle">Comprueba documento, censo y excepciones legales en segundos.</p></div>';
    if (state.voterPath.length > 1 || state.voterVerdict) {
      html += '<button type="button" class="btn btn-sm btn-secondary" data-action="voter-reset">Reiniciar</button>';
    }
    html += '</div>';

    if (state.voterVerdict) {
      const v = state.voterVerdict;
      html += '<div class="verdict-box verdict-' + escapeHtml(v.status) + '">';
      html += '<div class="verdict-title">' + escapeHtml(v.title) + '</div>';
      html += '<p><strong>' + escapeHtml(v.summary) + '</strong></p>';
      html += '<ul>';
      for (const act of v.actions) {
        html += '<li>' + escapeHtml(act) + '</li>';
      }
      html += '</ul>';
      html += '<span class="official-ref">' + escapeHtml(v.ref) + '</span>';
      html += '</div>';
      html += '<div style="display:flex;gap:0.5rem;margin-top:0.8rem">';
      html += '<button type="button" class="btn btn-secondary" data-action="voter-back">← Volver al paso anterior</button>';
      html += '<button type="button" class="btn btn-primary" data-action="voter-reset">Nueva consulta</button>';
      html += '</div>';
    } else {
      const nodeId = state.voterPath[state.voterPath.length - 1];
      const node = DATA.voterDecision[nodeId] || DATA.voterDecision.start;
      html += '<div style="margin-bottom:0.75rem"><h3 style="font-size:1rem;margin-bottom:0.2rem">' + escapeHtml(node.question) + '</h3>';
      html += '<p style="font-size:0.84rem;color:var(--ink-muted)">' + escapeHtml(node.hint) + '</p></div>';
      html += '<div class="choice-grid">';
      node.options.forEach((opt, idx) => {
        html += '<button type="button" class="choice-btn" data-voter-node="' + escapeHtml(nodeId) + '" data-voter-opt="' + idx + '">';
        html += '<strong>' + escapeHtml(opt.label) + '</strong>';
        if (opt.sub) html += '<span>' + escapeHtml(opt.sub) + '</span>';
        html += '</button>';
      });
      html += '</div>';
      if (state.voterPath.length > 1) {
        html += '<div style="margin-top:0.75rem"><button type="button" class="btn btn-sm btn-secondary" data-action="voter-back">← Paso anterior</button></div>';
      }
    }
    html += '</section>';

    // Quick reminder of MiDNI & Tarjeta Censal
    html += '<div class="callout callout-info"><strong>Recordatorio rápido de documentos</strong><span>Valen DNI, Pasaporte y Carné de conducir <strong>originales aunque caducados</strong>, y la App MiDNI con <strong>QR generado en directo</strong>. Nunca fotocopias ni la Tarjeta Censal por sí sola.</span></div>';
    return html;
  }

  function renderVoteClassifierTool() {
    const c = getConstituency();
    let html = '';

    html += '<section class="card">';
    html += '<div class="card-header"><div><h2 class="card-title">Clasificador: ¿Válido, Blanco o Nulo?</h2><p class="card-subtitle">Circunscripción activa: <strong>' + escapeHtml(c.shortLabel) + '</strong></p></div>';
    html += '<button type="button" class="btn btn-sm btn-secondary" data-action="open-settings">Cambiar</button></div>';

    // Chamber filter
    html += '<div class="pill-bar" style="margin-bottom:0.65rem">';
    [
      { id: 'todas', label: 'Todas las reglas' },
      { id: 'congreso', label: 'Congreso (Blanco)' },
      { id: 'senado', label: 'Senado (Sepia · máx. ' + c.senateMax + ')' }
    ].forEach((f) => {
      html += '<button type="button" class="pill-btn' + (state.voteChamber === f.id ? ' active' : '') + '" data-vote-chamber="' + f.id + '">' + escapeHtml(f.label) + '</button>';
    });
    html += '</div>';

    // Visual SVG example from Plena Inclusión p. 41
    html += '<div class="ballot-compare" aria-label="Ejemplo visual de papeleta válida frente a nula">';
    html += '<figure class="ballot-fig">';
    html += '<svg viewBox="0 0 150 140" width="136" height="126" aria-hidden="true">';
    html += '<rect x="10" y="6" width="130" height="128" rx="8" fill="#FFFFFF" stroke="#B8C0CC" stroke-width="2"/>';
    html += '<rect x="10" y="6" width="130" height="24" rx="8" fill="#ECEFF4"/>';
    html += '<text x="75" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">PARTIDO A</text>';
    html += '<text x="24" y="50" font-size="10" fill="#1E293B">1. Ana López</text>';
    html += '<text x="24" y="68" font-size="10" fill="#1E293B">2. Luis Pérez</text>';
    html += '<path d="M97 59 L107 69 M107 59 L97 69" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round"/>';
    html += '<text x="24" y="86" font-size="10" fill="#1E293B">3. Marta Ruiz</text>';
    html += '<text x="24" y="104" font-size="10" fill="#1E293B">4. Juan Gil</text>';
    html += '<text x="24" y="122" font-size="10" fill="#1E293B">5. Sara Mora</text>';
    html += '</svg>';
    html += '<figcaption><span class="badge badge-ok">✓ SÍ VALE</span><br><span style="font-weight:400;color:var(--ink-muted)">Pequeña cruz o señal al lado de un nombre</span></figcaption>';
    html += '</figure>';

    html += '<figure class="ballot-fig">';
    html += '<svg viewBox="0 0 150 140" width="136" height="126" aria-hidden="true">';
    html += '<rect x="10" y="6" width="130" height="128" rx="8" fill="#FFFFFF" stroke="#B8C0CC" stroke-width="2"/>';
    html += '<rect x="10" y="6" width="130" height="24" rx="8" fill="#ECEFF4"/>';
    html += '<text x="75" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="#334155">PARTIDO A</text>';
    html += '<text x="24" y="50" font-size="10" fill="#1E293B">1. Ana López</text>';
    html += '<line x1="20" y1="47" x2="96" y2="47" stroke="#1D4ED8" stroke-width="2.5"/>';
    html += '<text x="24" y="68" font-size="10" fill="#1E293B">2. Luis Pérez</text>';
    html += '<text x="24" y="86" font-size="10" fill="#1E293B">3. Marta Ruiz</text>';
    html += '<line x1="20" y1="83" x2="98" y2="83" stroke="#1D4ED8" stroke-width="2.5"/>';
    html += '<text x="24" y="104" font-size="10" fill="#1E293B">4. Juan Gil</text>';
    html += '<text x="24" y="122" font-size="10" fill="#1E293B">5. Sara Mora</text>';
    html += '<path d="M24 36 L124 124 M124 36 L24 124" stroke="#1D4ED8" stroke-width="3" stroke-linecap="round"/>';
    html += '</svg>';
    html += '<figcaption><span class="badge badge-danger">✕ ES NULO</span><br><span style="font-weight:400;color:var(--ink-muted)">Tachaduras, aspa gigante o frases/críticas</span></figcaption>';
    html += '</figure>';
    html += '</div>';
    html += '</section>';

    // Filtered case cards
    const cases = DATA.voteCases.filter((vc) => state.voteChamber === 'todas' || vc.chamber === 'ambas' || vc.chamber === state.voteChamber);
    html += '<section class="card"><div class="ballot-case-list">';
    for (const vc of cases) {
      let badgeCls = 'badge-ok';
      let verdictText = 'VÁLIDO';
      if (vc.verdict === 'blanco') { badgeCls = 'badge-info'; verdictText = 'EN BLANCO'; }
      if (vc.verdict === 'nulo') { badgeCls = 'badge-danger'; verdictText = 'NULO · NO DESTRUIR'; }

      let title = vc.title;
      let explanation = vc.explanation;
      if (vc.dynamicSenateLimit) {
        title = 'Senado: más de ' + c.senateMax + (c.senateMax === 1 ? ' candidato marcado' : ' candidatos marcados');
        explanation = 'En tu circunscripción (' + c.label + ') el máximo permitido es ' + c.senateMax + '. Si marcan más, la papeleta es NULA: firmarla entre los 3 y guardarla en Sobre nº 1.';
      } else if (vc.dynamicSenateValid) {
        title = 'Senado: hasta ' + c.senateMax + (c.senateMax === 1 ? ' candidato marcado' : ' candidatos marcados') + ' (mismo o distintos partidos)';
        explanation = 'En ' + c.label + ' pueden marcar 1' + (c.senateMax > 1 ? ' hasta ' + c.senateMax : '') + ' candidato(s), del mismo partido o mezclando partidos.';
      }

      const chamberTag = vc.chamber === 'congreso'
        ? '<span class="badge badge-congreso">Congreso</span>'
        : vc.chamber === 'senado'
          ? '<span class="badge badge-senado">Senado</span>'
          : '<span class="badge badge-brand">Ambas</span>';

      html += '<div class="ballot-case">';
      html += '<div class="ballot-case-top">' + chamberTag + '<span class="badge ' + badgeCls + '">' + verdictText + '</span></div>';
      html += '<strong>' + escapeHtml(title) + '</strong>';
      html += '<p style="font-size:0.86rem">' + escapeHtml(explanation) + '</p>';
      html += '<span class="official-ref">' + escapeHtml(vc.ref) + '</span>';
      html += '</div>';
    }
    html += '</div></section>';

    return html;
  }

  function renderProrrogaTool() {
    const running = Boolean(state.interruption.runningSince);
    const liveSec = running ? Math.max(0, Math.floor((Date.now() - state.interruption.runningSince) / 1000)) : 0;
    const totalMins = getTotalInterruptedMinutes();
    const closingTime = formatMinutesAsClosingTime(totalMins);

    let html = '<section class="card">';
    html += '<div class="card-header"><div><h2 class="card-title">Calculadora de Prórroga por Interrupción</h2>';
    html += '<p class="card-subtitle">Si faltan papeletas u ocurre una parada, la votación se prorroga exactamente el tiempo interrumpido (máx. 1 hora).</p></div></div>';

    html += '<div class="metric-grid" style="margin-bottom:0.85rem">';
    html += '<div class="metric-card"><span class="metric-label">Tiempo interrumpido</span><span class="metric-value" id="prorroga-total-mins">' + totalMins + ' min</span></div>';
    html += '<div class="metric-card"><span class="metric-label">Nueva hora de cierre</span><span class="metric-value" id="prorroga-closing-time">' + closingTime + '</span></div>';
    html += '</div>';

    if (totalMins > 60) {
      html += '<div class="callout callout-danger" style="margin-bottom:0.85rem"><strong>⚠️ SUPERADA 1 HORA DE INTERRUPCIÓN</strong><span>La ley permite SUSPENDER la votación tras recabar el parecer de la Mesa y consultar a la JEZ. Si se suspende: escrito razonado, destruir papeletas de las urnas y remitir copia a la Junta Electoral Provincial.</span></div>';
    } else if (totalMins >= 45) {
      html += '<div class="callout callout-warn" style="margin-bottom:0.85rem"><strong>Aviso: cerca del límite de 1 hora</strong><span>Reclama de nuevo a la Junta Electoral de Zona; si supera 60 min podrá valorarse la suspensión.</span></div>';
    }

    // Live stopwatch
    html += '<div style="padding:0.85rem;border-radius:var(--radius-md);background:var(--bg);border:1px solid var(--border);display:flex;flex-direction:column;gap:0.65rem;margin-bottom:0.85rem">';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap">';
    html += '<div><strong>Cronómetro de parada en directo</strong><div class="card-subtitle">' + (running ? 'Votación interrumpida ahora mismo…' : 'Pulsa al detener la votación por falta de papeletas.') + '</div></div>';
    html += '<span class="timer-readout" id="prorroga-live-clock">' + formatDuration(liveSec) + '</span>';
    html += '</div>';
    html += '<div style="display:flex;gap:0.5rem;flex-wrap:wrap">';
    if (!running) {
      html += '<button type="button" class="btn btn-danger" data-action="timer-start">⏸ Iniciar interrupción</button>';
    } else {
      html += '<button type="button" class="btn btn-primary" data-action="timer-stop">▶ Reanudar votación y sumar tiempo</button>';
    }
    html += '</div></div>';

    // Manual entry
    html += '<div class="form-grid-2" style="margin-bottom:0.8rem">';
    html += '<label class="field"><span>Añadir minutos manualmente</span><input type="number" min="0" max="180" inputmode="numeric" id="input-manual-mins" value="' + escapeHtml(state.interruption.manualMinutes) + '"><small>Por ejemplo: 30 min → cierre a las 20:30</small></label>';
    html += '<div style="display:flex;align-items:flex-end"><button type="button" class="btn btn-secondary" style="width:100%" data-action="timer-reset">Poner a cero</button></div>';
    html += '</div>';

    if (state.interruption.logs.length) {
      html += '<div style="border-top:1px solid var(--border);padding-top:0.7rem"><strong style="font-size:0.86rem">Registro de interrupciones (para el Acta de Sesión)</strong><ul style="margin-top:0.4rem;font-size:0.84rem">';
      for (const lg of state.interruption.logs) {
        html += '<li>De <strong>' + escapeHtml(lg.from) + '</strong> a <strong>' + escapeHtml(lg.to) + '</strong> (' + escapeHtml(lg.minutes) + ' min)</li>';
      }
      html += '</ul></div>';
    }

    html += '<details class="official-details"><summary><span>Detalle oficial / Ejemplo práctico</span></summary><div class="official-body">';
    html += '<p>La prórroga afecta únicamente a la Mesa que tuvo que interrumpir la votación. El resto de Mesas del colegio electoral cierran a las 20:00 si no pararon.</p>';
    html += '<span class="official-ref">Manual Oficial, págs. 10 y 23-24 · Lectura Fácil, pág. 35</span>';
    html += '</div></details></section>';

    return html;
  }

  function renderActasTool() {
    const ch = state.actaChamber;
    const d = state.actas[ch];
    const c = getConstituency();

    const nCenso = parseInt(d.censo, 10) || 0;
    const nAltas = parseInt(d.altas, 10) || 0;
    const nErrores = parseInt(d.errores, 10) || 0;
    const totalElectores = nCenso + nAltas;

    const nVotCens = parseInt(d.votCensados, 10) || 0;
    const nVotInt = parseInt(d.votInterv, 10) || 0;
    const totalVotantes = nVotCens + nVotInt;

    const nSobres = parseInt(d.sobres, 10) || 0;
    const nCand = parseInt(d.candidaturas, 10) || 0;
    const nBlancos = parseInt(d.blancos, 10) || 0;
    const nNulos = parseInt(d.nulos, 10) || 0;
    const sumaEscrutinio = nCand + nBlancos + nNulos;

    const hasNumbers = d.censo !== '' || d.votCensados !== '' || d.sobres !== '' || d.candidaturas !== '';
    const checkSobres = totalVotantes === nSobres;
    const checkSuma = totalVotantes === sumaEscrutinio;
    const checkTecho = nCenso === 0 || nVotCens <= totalElectores;

    let html = '<section class="card">';
    html += '<div class="card-header"><div><h2 class="card-title">Validador de Cuadre de Actas</h2><p class="card-subtitle">Comprueba que todos los números cuadran antes de pasarlos al Acta de Escrutinio y de Sesión.</p></div></div>';

    html += '<div class="pill-bar" style="margin-bottom:0.75rem">';
    html += '<button type="button" class="pill-btn' + (ch === 'congreso' ? ' active' : '') + '" data-acta-chamber="congreso">1º Congreso (Blanco)</button>';
    html += '<button type="button" class="pill-btn' + (ch === 'senado' ? ' active' : '') + '" data-acta-chamber="senado">2º Senado (Sepia)</button>';
    html += '</div>';

    html += '<div class="form-grid-2">';
    html += '<label class="field"><span>1. Electores según censo</span><input type="number" min="0" inputmode="numeric" data-acta-field="censo" value="' + escapeHtml(d.censo) + '" placeholder="Ej.: 650"></label>';
    html += '<label class="field"><span>2. Certif. de ALTA + sentencias</span><input type="number" min="0" inputmode="numeric" data-acta-field="altas" value="' + escapeHtml(d.altas) + '"><small>Suman al Total Electores</small></label>';
    html += '<label class="field"><span>3. Corrección de errores</span><input type="number" min="0" inputmode="numeric" data-acta-field="errores" value="' + escapeHtml(d.errores) + '"><small>NO suman al Total Electores (solo Acta Sesión)</small></label>';
    html += '<label class="field"><span>A) Censados que han votado</span><input type="number" min="0" inputmode="numeric" data-acta-field="votCensados" value="' + escapeHtml(d.votCensados) + '" placeholder="Lista numerada"></label>';
    html += '<label class="field"><span>B) Interventores no censados</span><input type="number" min="0" inputmode="numeric" data-acta-field="votInterv" value="' + escapeHtml(d.votInterv) + '"><small>Acreditados aquí de otra Mesa</small></label>';
    html += '<label class="field"><span>Sobres abiertos en la urna</span><input type="number" min="0" inputmode="numeric" data-acta-field="sobres" value="' + escapeHtml(d.sobres) + '" placeholder="Recuento de sobres"></label>';
    html += '<label class="field"><span>' + (ch === 'congreso' ? 'Suma votos a candidaturas' : 'Papeletas válidas con ≥1 marca') + '</span><input type="number" min="0" inputmode="numeric" data-acta-field="candidaturas" value="' + escapeHtml(d.candidaturas) + '" placeholder="' + (ch === 'congreso' ? 'Total votos válidos partidos' : 'Nº papeletas válidas (no marcas)') + '"></label>';
    html += '<label class="field"><span>Votos en blanco</span><input type="number" min="0" inputmode="numeric" data-acta-field="blancos" value="' + escapeHtml(d.blancos) + '"></label>';
    html += '<label class="field"><span>Votos nulos</span><input type="number" min="0" inputmode="numeric" data-acta-field="nulos" value="' + escapeHtml(d.nulos) + '"><small>Apartar, firmar y meter en Sobre 1</small></label>';
    html += '</div>';

    // Computed summary
    html += '<div class="metric-grid" style="margin-top:0.85rem">';
    html += '<div class="metric-card"><span class="metric-label">Total Electores (1+2)</span><span class="metric-value" id="acta-total-electores">' + totalElectores + '</span></div>';
    html += '<div class="metric-card"><span class="metric-label">Total Votantes (A+B)</span><span class="metric-value" id="acta-total-votantes">' + totalVotantes + '</span></div>';
    html += '</div>';

    // Live validation box
    html += '<div id="acta-validation-box" style="margin-top:0.8rem;display:flex;flex-direction:column;gap:0.45rem">';
    html += renderActaValidationHtml(hasNumbers, checkSobres, checkSuma, checkTecho, totalVotantes, nSobres, sumaEscrutinio, totalElectores, nVotCens, nNulos, nErrores, ch, c.senateMax);
    html += '</div>';

    html += '<div style="margin-top:0.8rem;display:flex;justify-content:flex-end"><button type="button" class="btn btn-sm btn-secondary" data-action="acta-clear">Limpiar campos de ' + (ch === 'congreso' ? 'Congreso' : 'Senado') + '</button></div>';
    html += '</section>';
    return html;
  }

  function renderActaValidationHtml(hasNumbers, checkSobres, checkSuma, checkTecho, totalVotantes, nSobres, sumaEscrutinio, totalElectores, nVotCens, nNulos, nErrores, ch, senateMax) {
    if (!hasNumbers) {
      return '<div class="callout callout-info"><strong>Introduce los datos del recuento</strong><span>Verificaremos al instante que Lista Numerada (A+B), Sobres abiertos y Escrutinio cuadran exactamente.</span></div>';
    }
    let out = '';
    if (checkSobres && checkSuma && checkTecho) {
      out += '<div class="callout callout-ok"><strong>✅ TODO CUADRA PERFECTAMENTE</strong><span>Total Votantes (' + totalVotantes + ') = Sobres abiertos (' + nSobres + ') = Válidos + Blancos + Nulos (' + sumaEscrutinio + '). Listo para escribir en el Acta de Escrutinio y Acta de Sesión.</span></div>';
    } else {
      if (!checkSobres) {
        const diff = nSobres - totalVotantes;
        out += '<div class="callout callout-danger"><strong>⚠️ Descuadre entre Lista Numerada y Sobres</strong><span>Total Votantes (A+B) = <strong>' + totalVotantes + '</strong>, pero hay <strong>' + nSobres + '</strong> sobres (diferencia: ' + (diff > 0 ? '+' : '') + diff + '). Revisa la suma de la Lista Numerada y vuelve a contar los sobres abiertos.</span></div>';
      }
      if (!checkSuma) {
        const diff2 = sumaEscrutinio - totalVotantes;
        out += '<div class="callout callout-warn"><strong>⚠️ Descuadre en la suma del escrutinio</strong><span>Válidos + Blancos + Nulos = <strong>' + sumaEscrutinio + '</strong> frente a <strong>' + totalVotantes + '</strong> votantes (diferencia: ' + (diff2 > 0 ? '+' : '') + diff2 + ').</span></div>';
      }
      if (!checkTecho) {
        out += '<div class="callout callout-danger"><strong>⚠️ Votantes censados supera al censo</strong><span>A) Censados votantes (' + nVotCens + ') no puede superar a Total Electores 1+2 (' + totalElectores + '). Comprueba si falta sumar certificaciones de alta o si algún interventor no censado se metió en A).</span></div>';
      }
    }
    if (nNulos > 0) {
      out += '<div class="callout callout-brand"><strong>Recuerda: ' + nNulos + (nNulos === 1 ? ' papeleta nula' : ' papeletas nulas') + '</strong><span>NO las destruyas: firmad las ' + nNulos + ' papeletas entre los 3 miembros de la Mesa, unidlas al Acta de Sesión y metedlas en el Sobre nº 1.</span></div>';
    }
    if (ch === 'senado') {
      out += '<div class="callout callout-info"><strong>Nota para el Senado</strong><span>Cada papeleta válida puede tener entre 1 y ' + senateMax + ' marcas de candidatos; por eso la suma total de votos de todos los candidatos puede ser mayor que el número de papeletas válidas (hasta ×' + senateMax + ').</span></div>';
    }
    if (nErrores > 0) {
      out += '<div class="callout callout-info"><strong>Correcciones de errores (' + nErrores + ')</strong><span>Anotadas en el epígrafe 3 del Acta de Sesión; correctamente excluidas del Total Electores (' + totalElectores + ').</span></div>';
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     7. VISTA 3: S.O.S. INCIDENCIAS
     ------------------------------------------------------------------------ */
  function renderSosView() {
    let html = '<section class="section-intro">';
    html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap"><h1>S.O.S. Incidencias</h1>';
    if (state.settings.jezPhone) {
      html += '<a class="btn btn-sm btn-danger" href="tel:' + escapeHtml(state.settings.jezPhone.replace(/\s+/g, '')) + '">📞 Llamar JEZ</a>';
    } else {
      html += '<button type="button" class="btn btn-sm btn-secondary" data-action="open-settings">Guardar tel. JEZ</button>';
    }
    html += '</div><p>Qué hacer de inmediato ante cualquier problema durante la jornada (Parte II del Manual).</p></section>';

    html += '<div class="pill-bar">';
    [
      { id: 'todas', label: 'Todas (' + DATA.incidents.length + ')' },
      { id: 'antes', label: 'Antes de 09:00' },
      { id: 'durante', label: 'Durante votación' },
      { id: 'escrutinio', label: 'Escrutinio' }
    ].forEach((f) => {
      html += '<button type="button" class="pill-btn' + (state.sosFilter === f.id ? ' active' : '') + '" data-sos-filter="' + f.id + '">' + escapeHtml(f.label) + '</button>';
    });
    html += '</div>';

    const list = DATA.incidents.filter((inc) => state.sosFilter === 'todas' || inc.stage === state.sosFilter);
    for (const inc of list) {
      const urgBadge = inc.urgency === 'critica'
        ? '<span class="badge badge-danger">Urgencia máxima</span>'
        : inc.urgency === 'alta'
          ? '<span class="badge badge-warn">Alta</span>'
          : '<span class="badge badge-info">Procedimiento</span>';

      html += '<article class="card" id="' + escapeHtml(inc.id) + '">';
      html += '<div class="card-header"><div><span class="badge badge-brand" style="margin-bottom:0.35rem">' + escapeHtml(inc.stageLabel) + '</span><h2 class="card-title">' + escapeHtml(inc.title) + '</h2></div>' + urgBadge + '</div>';
      html += '<div class="callout callout-' + (inc.urgency === 'critica' ? 'danger' : 'warn') + '" style="margin-bottom:0.75rem"><strong>Acción inmediata</strong><span>' + escapeHtml(inc.quickAction) + '</span></div>';
      html += '<details class="official-details"><summary><span>Ver protocolo completo paso a paso</span></summary><div class="official-body">';
      html += '<ol class="step-list">';
      inc.steps.forEach((st, idx) => {
        html += '<li class="step-item"><span class="step-num">' + (idx + 1) + '</span><span>' + escapeHtml(st) + '</span></li>';
      });
      html += '</ol><span class="official-ref">' + escapeHtml(inc.officialRef) + '</span></div></details>';
      html += '</article>';
    }

    return html;
  }

  /* ------------------------------------------------------------------------
     8. VISTA 4: TRATO (ACCESIBILIDAD) Y ORDEN PÚBLICO
     ------------------------------------------------------------------------ */
  function renderTratoView() {
    let html = '<section class="section-intro"><h1>Accesibilidad, Trato y Orden Público</h1><p>Protocolo de atención a personas con discapacidad, voto Braille, facultades de Presidencia y figuras en la Mesa.</p></section>';

    html += '<div class="pill-bar">';
    [
      { id: 'accesibilidad', label: 'Accesibilidad y Braille' },
      { id: 'orden', label: 'Orden Público y Prensa' },
      { id: 'figuras', label: 'Interventores vs Apoderados' }
    ].forEach((s) => {
      html += '<button type="button" class="pill-btn' + (state.tratoSubtab === s.id ? ' active' : '') + '" data-trato-sub="' + s.id + '">' + escapeHtml(s.label) + '</button>';
    });
    html += '</div>';

    if (state.tratoSubtab === 'accesibilidad') {
      html += '<div class="callout callout-danger"><strong>Regla legal clave (Instrucción JEC 7/2019)</strong><span>Si alguien cree que una persona con discapacidad no vota de forma consciente y libre: <strong>NUNCA impidas que vote</strong>. Hazlo constar en el Acta de Sesión indicando <strong>ÚNICAMENTE su número de DNI</strong> (nunca su nombre).</span></div>';

      html += '<section class="card"><div class="card-header"><h2 class="card-title">Reglas generales para todos los casos</h2></div><ul>';
      for (const r of DATA.accessibility.generalRules) {
        html += '<li>' + escapeHtml(r) + '</li>';
      }
      html += '</ul></section>';

      html += '<section class="card"><div class="card-header"><h2 class="card-title">Consejos según tipo de discapacidad</h2></div>';
      for (const prof of DATA.accessibility.profiles) {
        html += '<details class="official-details" style="margin-top:0.5rem"><summary><span>' + escapeHtml(prof.title) + '</span></summary><div class="official-body"><ul>';
        for (const t of prof.tips) {
          html += '<li>' + escapeHtml(t) + '</li>';
        }
        html += '</ul></div></details>';
      }
      html += '</section>';
    } else if (state.tratoSubtab === 'orden') {
      html += '<div class="callout callout-brand"><strong>Autoridad exclusiva de la Presidencia</strong><span>Dentro del local electoral (y alrededores) corresponde a la Presidencia mantener el orden público y puede requerir en cualquier momento la intervención de las Fuerzas y Cuerpos de Seguridad.</span></div>';

      html += '<section class="card"><div class="card-header"><h2 class="card-title">Quién tiene derecho a entrar (9 colectivos)</h2><span class="badge badge-info">Resto: autorización</span></div><ol class="step-list">';
      DATA.publicOrder.allowedEntries.forEach((p, idx) => {
        html += '<li class="step-item"><span class="step-num">' + (idx + 1) + '</span><span>' + escapeHtml(p) + '</span></li>';
      });
      html += '</ol></section>';

      html += '<section class="card"><div class="card-header"><h2 class="card-title">Normas de orden público y medios de comunicación</h2></div><ul>';
      for (const rule of DATA.publicOrder.rules) {
        html += '<li>' + escapeHtml(rule) + '</li>';
      }
      html += '</ul><p style="margin-top:0.65rem;font-size:0.84rem;color:var(--ink-muted)"><strong>Anotación obligatoria:</strong> todo incidente que afecte al orden se anotará en el Acta de Sesión indicando el nombre y apellidos de quienes lo provocaron.</p></section>';
    } else {
      html += '<section class="card"><div class="card-header"><h2 class="card-title">Interventores vs. Apoderados</h2><span class="badge badge-brand">Acuerdos JEC</span></div>';
      html += '<div style="overflow-x:auto"><table class="compare-table"><thead><tr><th>Aspecto</th><th>Interventor/a</th><th>Apoderado/a</th></tr></thead><tbody>';
      for (const row of DATA.publicOrder.rolesComparison) {
        html += '<tr><td><strong>' + escapeHtml(row.aspect) + '</strong></td><td>' + escapeHtml(row.interventor) + '</td><td>' + escapeHtml(row.apoderado) + '</td></tr>';
      }
      html += '</tbody></table></div></section>';
    }

    return html;
  }

  /* ------------------------------------------------------------------------
     9. VISTA 5: DOCUMENTOS CONFUSOS Y GLOSARIO
     ------------------------------------------------------------------------ */
  function renderDocsView() {
    let html = '<section class="section-intro"><h1>Documentos e Impresos · Glosario</h1><p>Distingue al instante documentos similares (Parte III) y consulta palabras clave en Lectura Fácil.</p></section>';

    html += '<div class="pill-bar">';
    html += '<button type="button" class="pill-btn' + (state.docsSubtab === 'documentos' ? ' active' : '') + '" data-docs-sub="documentos">Guía de Documentos (' + DATA.documentsGuide.length + ')</button>';
    html += '<button type="button" class="pill-btn' + (state.docsSubtab === 'glosario' ? ' active' : '') + '" data-docs-sub="glosario">Glosario Lectura Fácil (' + DATA.glossary.length + ')</button>';
    html += '</div>';

    if (state.docsSubtab === 'documentos') {
      html += '<div class="doc-grid">';
      for (const doc of DATA.documentsGuide) {
        html += '<article class="doc-card doc-' + escapeHtml(doc.tone) + '">';
        html += '<div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap"><h2 class="card-title">' + escapeHtml(doc.name) + '</h2><span class="badge badge-' + escapeHtml(doc.tone) + '">' + escapeHtml(doc.verdict) + '</span></div>';
        html += '<p style="font-size:0.88rem"><strong>Qué es:</strong> ' + escapeHtml(doc.whatIsIt) + '</p>';
        html += '<p style="font-size:0.88rem"><strong>Qué hacer:</strong> ' + escapeHtml(doc.action) + '</p>';
        html += '</article>';
      }
      html += '</div>';
    } else {
      html += '<section class="card"><div class="ballot-case-list">';
      for (const g of DATA.glossary) {
        html += '<div class="ballot-case"><strong>' + escapeHtml(g.term) + '</strong><p style="font-size:0.88rem;color:var(--ink-muted)">' + escapeHtml(g.def) + '</p></div>';
      }
      html += '</div></section>';
    }

    return html;
  }

  /* ------------------------------------------------------------------------
     10. BÚSQUEDA GLOBAL (sobre fases, incidencias, accesibilidad, docs y glosario)
     ------------------------------------------------------------------------ */
  function buildSearchIndex() {
    const items = [];
    for (const p of DATA.phases) {
      for (const b of p.blocks) {
        items.push({
          category: 'Jornada · ' + p.shortTitle,
          title: b.title,
          text: b.steps.join(' ') + ' ' + (b.officialText || ''),
          snippet: b.steps[0],
          go: { tab: 'jornada', phaseId: p.id }
        });
      }
    }
    for (const inc of DATA.incidents) {
      items.push({
        category: 'S.O.S. · ' + inc.stageLabel,
        title: inc.title,
        text: inc.quickAction + ' ' + inc.steps.join(' '),
        snippet: inc.quickAction,
        go: { tab: 'sos', sosFilter: inc.stage }
      });
    }
    for (const prof of DATA.accessibility.profiles) {
      items.push({
        category: 'Accesibilidad',
        title: prof.title,
        text: prof.tips.join(' '),
        snippet: prof.tips[0],
        go: { tab: 'trato', tratoSubtab: 'accesibilidad' }
      });
    }
    for (const doc of DATA.documentsGuide) {
      items.push({
        category: 'Documento oficial',
        title: doc.name,
        text: doc.verdict + ' ' + doc.whatIsIt + ' ' + doc.action,
        snippet: doc.verdict + ' — ' + doc.whatIsIt,
        go: { tab: 'docs', docsSubtab: 'documentos' }
      });
    }
    for (const g of DATA.glossary) {
      items.push({
        category: 'Glosario',
        title: g.term,
        text: g.def,
        snippet: g.def,
        glossaryTerm: g
      });
    }
    return items;
  }

  const SEARCH_INDEX = buildSearchIndex();

  function renderSearchResults(query) {
    const container = document.getElementById('search-results');
    const q = normalizeText(query).trim();
    if (!q) {
      container.innerHTML = '<p style="font-size:0.86rem;color:var(--ink-muted)">Escribe una palabra clave o elige uno de los accesos rápidos de arriba.</p>';
      return;
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const hits = SEARCH_INDEX.filter((item) => {
      const hay = normalizeText(item.title + ' ' + item.category + ' ' + item.text);
      return tokens.every((t) => hay.includes(t));
    }).slice(0, 15);

    if (!hits.length) {
      container.innerHTML = '<div class="callout callout-warn"><strong>Sin resultados para "' + escapeHtml(query) + '"</strong><span>Prueba con términos más cortos: correo, urna, censo, nulo, sobre, braille, interventor.</span></div>';
      return;
    }

    container.innerHTML = hits.map((hit, idx) =>
      '<button type="button" class="search-hit" data-search-idx="' + idx + '">' +
        '<span class="search-hit-meta">' + escapeHtml(hit.category) + '</span>' +
        '<span class="search-hit-title">' + escapeHtml(hit.title) + '</span>' +
        '<span class="search-hit-snippet">' + escapeHtml(hit.snippet.slice(0, 130)) + (hit.snippet.length > 130 ? '…' : '') + '</span>' +
      '</button>'
    ).join('');

    container._hits = hits;
  }

  /* ------------------------------------------------------------------------
     11. Cronómetro de interrupción (actualización suave cada segundo)
     ------------------------------------------------------------------------ */
  function startTimerTick() {
    stopTimerTick();
    timerIntervalId = window.setInterval(() => {
      if (!state.interruption.runningSince) {
        stopTimerTick();
        return;
      }
      const clockEl = document.getElementById('prorroga-live-clock');
      const minsEl = document.getElementById('prorroga-total-mins');
      const closeEl = document.getElementById('prorroga-closing-time');
      const elapsedSec = Math.max(0, Math.floor((Date.now() - state.interruption.runningSince) / 1000));
      const totalMins = getTotalInterruptedMinutes();
      if (clockEl) clockEl.textContent = formatDuration(elapsedSec);
      if (minsEl) minsEl.textContent = totalMins + ' min';
      if (closeEl) closeEl.textContent = formatMinutesAsClosingTime(totalMins);
    }, 1000);
  }

  function stopTimerTick() {
    if (timerIntervalId !== null) {
      window.clearInterval(timerIntervalId);
      timerIntervalId = null;
    }
  }

  /* ------------------------------------------------------------------------
     12. Modales nativos <dialog> + Fallback Safari closedby="any"
     ------------------------------------------------------------------------ */
  const dialogSearch = document.getElementById('dialog-search');
  const dialogSettings = document.getElementById('dialog-settings');
  const dialogGlossary = document.getElementById('dialog-glossary');
  const searchInput = document.getElementById('global-search-input');

  // Reset returnValue on close per modern-web-guidance
  [dialogSearch, dialogSettings, dialogGlossary].forEach((dlg) => {
    if (!dlg) return;
    dlg.addEventListener('close', () => { dlg.returnValue = ''; });
  });

  // Safari fallback for closedby="any" using pointer position (not event.target)
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    for (const dialog of document.querySelectorAll('dialog[closedby="any"]')) {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, dialog); });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    }
  }

  function openSearchDialog() {
    searchInput.value = '';
    renderSearchResults('');
    dialogSearch.showModal();
  }

  function openGlossaryDialog(termObj) {
    document.getElementById('dialog-glossary-title').textContent = termObj.term;
    document.getElementById('dialog-glossary-body').innerHTML = '<p>' + escapeHtml(termObj.def) + '</p><span class="official-ref">Glosario oficial de Lectura Fácil (Plena Inclusión · 29N 2026)</span>';
    dialogGlossary.showModal();
  }

  /* ------------------------------------------------------------------------
     13. Ajustes y Tema de color (3 estados: Sistema / Claro / Oscuro)
     ------------------------------------------------------------------------ */
  function getStoredColorScheme() {
    const val = SafeStore.getString('guia29n_color_scheme');
    return (val === 'light' || val === 'dark') ? val : 'system';
  }

  function applyColorScheme(choice) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (choice === 'light' || choice === 'dark') {
      SafeStore.setString('guia29n_color_scheme', choice);
      if (meta) meta.content = choice;
    } else {
      SafeStore.remove('guia29n_color_scheme');
      if (meta) meta.content = 'light dark';
    }
    syncSettingsDialogUI();
  }

  function applyTextSize(size) {
    if (size === 'large') {
      SafeStore.setString('guia29n_text_size', 'large');
      document.documentElement.dataset.textSize = 'large';
    } else {
      SafeStore.remove('guia29n_text_size');
      delete document.documentElement.dataset.textSize;
    }
    syncSettingsDialogUI();
  }

  function syncSettingsDialogUI() {
    // Constituency radio
    document.querySelectorAll('input[name="constituency"]').forEach((inp) => {
      inp.checked = inp.value === state.settings.constituency;
    });

    // Mesa inputs
    const mesaEl = document.getElementById('input-mesa-id');
    const jezEl = document.getElementById('input-jez-phone');
    const repEl = document.getElementById('input-rep-info');
    if (mesaEl) mesaEl.value = state.settings.mesaId || '';
    if (jezEl) jezEl.value = state.settings.jezPhone || '';
    if (repEl) repEl.value = state.settings.repInfo || '';

    // Theme 3-state buttons with current system label
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const sysBtn = document.getElementById('theme-btn-system');
    if (sysBtn) sysBtn.textContent = 'Sistema (' + (sysDark ? 'oscuro' : 'claro') + ')';

    const currentScheme = getStoredColorScheme();
    document.querySelectorAll('[data-theme-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeChoice === currentScheme);
    });

    // Text size buttons
    const currentSize = document.documentElement.dataset.textSize === 'large' ? 'large' : 'normal';
    document.querySelectorAll('[data-size-choice]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sizeChoice === currentSize);
    });

    // Storage status note
    const statusHint = document.getElementById('storage-status-hint');
    if (statusHint) {
      statusHint.textContent = SafeStore.isPersistent
        ? 'Almacenamiento local activo: tus checklists, notas y cálculos se conservan sin conexión.'
        : 'Modo vista previa aislada (p. ej. iOS Quick Look): tus marcas se mantienen mientras no cierres esta ventana.';
    }
  }

  function openSettingsDialog() {
    syncSettingsDialogUI();
    dialogSettings.showModal();
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'guia29n_color_scheme') {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.content = (e.newValue === 'light' || e.newValue === 'dark') ? e.newValue : 'light dark';
      syncSettingsDialogUI();
    }
  });

  /* ------------------------------------------------------------------------
     14. Delegación de eventos globales
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  document.getElementById('btn-open-search').addEventListener('click', openSearchDialog);
  document.getElementById('btn-open-settings').addEventListener('click', openSettingsDialog);
  document.getElementById('btn-header-sos').addEventListener('click', () => setTab('sos', { sosFilter: 'todas' }));

  searchInput.addEventListener('input', () => renderSearchResults(searchInput.value));
  document.getElementById('search-quick-chips').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-search-term]');
    if (!chip) return;
    searchInput.value = chip.dataset.searchTerm;
    renderSearchResults(searchInput.value);
    searchInput.focus();
  });

  document.getElementById('search-results').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-search-idx]');
    if (!btn) return;
    const container = document.getElementById('search-results');
    const hit = container._hits && container._hits[Number(btn.dataset.searchIdx)];
    if (!hit) return;
    dialogSearch.close();
    if (hit.glossaryTerm) {
      openGlossaryDialog(hit.glossaryTerm);
    } else if (hit.go) {
      setTab(hit.go.tab, hit.go);
    }
  });

  // Settings dialog events
  dialogSettings.addEventListener('change', (e) => {
    if (e.target.name === 'constituency') {
      state.settings.constituency = e.target.value;
      saveSettings();
      renderCurrentView();
    }
  });

  dialogSettings.addEventListener('input', (e) => {
    if (e.target.id === 'input-mesa-id') {
      state.settings.mesaId = e.target.value;
      saveSettings();
      updateHeaderStatus();
    } else if (e.target.id === 'input-jez-phone') {
      state.settings.jezPhone = e.target.value;
      saveSettings();
    } else if (e.target.id === 'input-rep-info') {
      state.settings.repInfo = e.target.value;
      saveSettings();
    }
  });

  dialogSettings.addEventListener('click', (e) => {
    const themeBtn = e.target.closest('[data-theme-choice]');
    if (themeBtn) {
      applyColorScheme(themeBtn.dataset.themeChoice);
      return;
    }
    const sizeBtn = e.target.closest('[data-size-choice]');
    if (sizeBtn) {
      applyTextSize(sizeBtn.dataset.sizeChoice);
      return;
    }
    if (e.target.id === 'btn-reset-checks') {
      state.checks = {};
      state.interruption = { runningSince: null, manualMinutes: 0, logs: [] };
      state.actas = {
        congreso: Object.assign({}, defaultActas.congreso),
        senado: Object.assign({}, defaultActas.senado)
      };
      saveChecks();
      saveInterruption();
      saveActas();
      dialogSettings.close();
      renderCurrentView();
    }
  });

  // Main view delegation
  viewRoot.addEventListener('click', (e) => {
    const phaseBtn = e.target.closest('[data-phase]');
    if (phaseBtn) {
      state.phaseId = phaseBtn.dataset.phase;
      renderCurrentView();
      return;
    }

    const toolTab = e.target.closest('[data-tool-tab]');
    if (toolTab) {
      state.toolId = toolTab.dataset.toolTab;
      renderCurrentView();
      return;
    }

    const sosBtn = e.target.closest('[data-sos-filter]');
    if (sosBtn) {
      state.sosFilter = sosBtn.dataset.sosFilter;
      renderCurrentView();
      return;
    }

    const voteChamberBtn = e.target.closest('[data-vote-chamber]');
    if (voteChamberBtn) {
      state.voteChamber = voteChamberBtn.dataset.voteChamber;
      renderCurrentView();
      return;
    }

    const tratoSub = e.target.closest('[data-trato-sub]');
    if (tratoSub) {
      state.tratoSubtab = tratoSub.dataset.tratoSub;
      renderCurrentView();
      return;
    }

    const docsSub = e.target.closest('[data-docs-sub]');
    if (docsSub) {
      state.docsSubtab = docsSub.dataset.docsSub;
      renderCurrentView();
      return;
    }

    const actaCh = e.target.closest('[data-acta-chamber]');
    if (actaCh) {
      state.actaChamber = actaCh.dataset.actaChamber;
      renderCurrentView();
      return;
    }

    const voterChoice = e.target.closest('[data-voter-opt]');
    if (voterChoice) {
      const node = DATA.voterDecision[voterChoice.dataset.voterNode];
      const opt = node && node.options[Number(voterChoice.dataset.voterOpt)];
      if (!opt) return;
      if (opt.verdict) {
        state.voterVerdict = opt.verdict;
      } else if (opt.next) {
        state.voterPath.push(opt.next);
      }
      renderCurrentView();
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;

    if (action === 'go-tool') {
      setTab('asistentes', { toolId: actionEl.dataset.tool });
    } else if (action === 'open-settings') {
      openSettingsDialog();
    } else if (action === 'voter-reset') {
      state.voterPath = ['start'];
      state.voterVerdict = null;
      renderCurrentView();
    } else if (action === 'voter-back') {
      if (state.voterVerdict) {
        state.voterVerdict = null;
      } else if (state.voterPath.length > 1) {
        state.voterPath.pop();
      }
      renderCurrentView();
    } else if (action === 'timer-start') {
      state.interruption.runningSince = Date.now();
      saveInterruption();
      renderCurrentView();
    } else if (action === 'timer-stop') {
      if (state.interruption.runningSince) {
        const start = new Date(state.interruption.runningSince);
        const end = new Date();
        const mins = Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 60000));
        const fmt = (dt) => String(dt.getHours()).padStart(2, '0') + ':' + String(dt.getMinutes()).padStart(2, '0');
        state.interruption.logs.push({ from: fmt(start), to: fmt(end), minutes: mins });
        state.interruption.runningSince = null;
        saveInterruption();
      }
      renderCurrentView();
    } else if (action === 'timer-reset') {
      state.interruption = { runningSince: null, manualMinutes: 0, logs: [] };
      saveInterruption();
      renderCurrentView();
    } else if (action === 'acta-clear') {
      state.actas[state.actaChamber] = Object.assign({}, defaultActas[state.actaChamber]);
      saveActas();
      renderCurrentView();
    }
  });

  // Checkboxes & Numeric inputs (in-place update preserves scroll & focus on mobile)
  viewRoot.addEventListener('change', (e) => {
    const chk = e.target.closest('[data-check-id]');
    if (!chk) return;
    state.checks[chk.dataset.checkId] = chk.checked;
    saveChecks();

    const row = chk.closest('.check-row');
    if (row) row.classList.toggle('is-done', chk.checked);

    const card = chk.closest('[data-checklist-card]');
    if (card) {
      const all = card.querySelectorAll('[data-check-id]');
      const done = Array.prototype.filter.call(all, (el) => el.checked).length;
      const pct = all.length ? Math.round((done / all.length) * 100) : 0;
      const badge = card.querySelector('[data-checklist-badge]');
      const fill = card.querySelector('[data-checklist-fill]');
      const pctEl = card.querySelector('[data-checklist-pct]');
      if (badge) {
        badge.textContent = done + ' / ' + all.length;
        badge.className = 'badge ' + (done === all.length ? 'badge-ok' : 'badge-info');
      }
      if (fill) fill.style.width = pct + '%';
      if (pctEl) pctEl.textContent = pct + '%';
    }
  });

  viewRoot.addEventListener('input', (e) => {
    if (e.target.id === 'input-manual-mins') {
      state.interruption.manualMinutes = Math.max(0, parseInt(e.target.value, 10) || 0);
      saveInterruption();
      const totalMins = getTotalInterruptedMinutes();
      const minsEl = document.getElementById('prorroga-total-mins');
      const closeEl = document.getElementById('prorroga-closing-time');
      if (minsEl) minsEl.textContent = totalMins + ' min';
      if (closeEl) closeEl.textContent = formatMinutesAsClosingTime(totalMins);
      return;
    }

    const field = e.target.dataset && e.target.dataset.actaField;
    if (field) {
      state.actas[state.actaChamber][field] = e.target.value;
      saveActas();

      const ch = state.actaChamber;
      const d = state.actas[ch];
      const c = getConstituency();
      const nCenso = parseInt(d.censo, 10) || 0;
      const nAltas = parseInt(d.altas, 10) || 0;
      const nErrores = parseInt(d.errores, 10) || 0;
      const totalElectores = nCenso + nAltas;
      const nVotCens = parseInt(d.votCensados, 10) || 0;
      const nVotInt = parseInt(d.votInterv, 10) || 0;
      const totalVotantes = nVotCens + nVotInt;
      const nSobres = parseInt(d.sobres, 10) || 0;
      const nCand = parseInt(d.candidaturas, 10) || 0;
      const nBlancos = parseInt(d.blancos, 10) || 0;
      const nNulos = parseInt(d.nulos, 10) || 0;
      const sumaEscrutinio = nCand + nBlancos + nNulos;
      const hasNumbers = d.censo !== '' || d.votCensados !== '' || d.sobres !== '' || d.candidaturas !== '';

      const elElec = document.getElementById('acta-total-electores');
      const elVot = document.getElementById('acta-total-votantes');
      const elVal = document.getElementById('acta-validation-box');
      if (elElec) elElec.textContent = String(totalElectores);
      if (elVot) elVot.textContent = String(totalVotantes);
      if (elVal) {
        elVal.innerHTML = renderActaValidationHtml(
          hasNumbers,
          totalVotantes === nSobres,
          totalVotantes === sumaEscrutinio,
          nCenso === 0 || nVotCens <= totalElectores,
          totalVotantes,
          nSobres,
          sumaEscrutinio,
          totalElectores,
          nVotCens,
          nNulos,
          nErrores,
          ch,
          c.senateMax
        );
      }
    }
  });

  /* ------------------------------------------------------------------------
     15. Registro seguro de Service Worker (solo HTTPS o localhost)
     ------------------------------------------------------------------------ */
  if (
    'serviceWorker' in navigator &&
    !window.__GUIA_29N_SINGLEFILE__ &&
    (window.location.protocol === 'https:' ||
      window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1')
  ) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  // Arranque inicial
  renderCurrentView();
})();
