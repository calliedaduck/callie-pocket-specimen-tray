(() => {
  'use strict';

  const STORAGE_KEY = 'pocket-specimen-tray-v1';
  const TRAY_WIDTH = 800;
  const TRAY_HEIGHT = 560;

  const SPECIMENS = [
    {
      type: 'coat-button',
      name: 'Coat Button',
      defaultNote: 'Four-hole horn button, slightly chipped on the back.',
      svg: `
        <circle cx="0" cy="0" r="28" fill="#6b5344" stroke="#3e2e24" stroke-width="2" />
        <circle cx="0" cy="0" r="22" fill="#7d6352" stroke="#523d30" stroke-width="1.2" />
        <circle cx="-6" cy="-6" r="2.8" fill="#2d241e" />
        <circle cx="6" cy="-6" r="2.8" fill="#2d241e" />
        <circle cx="-6" cy="6" r="2.8" fill="#2d241e" />
        <circle cx="6" cy="6" r="2.8" fill="#2d241e" />
        <path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke="#d8cfc2" stroke-width="1.4" stroke-linecap="round" opacity="0.7" />
      `
    },
    {
      type: 'glass-marble',
      name: 'Glass Marble',
      defaultNote: 'Cat-eye swirl, cool to the touch.',
      svg: `
        <circle cx="0" cy="0" r="24" fill="#5d8a82" stroke="#2f4a45" stroke-width="1.8" />
        <path d="M -14 -8 C -4 -18, 12 -4, 14 10 C 4 18, -12 6, -14 -8 Z" fill="#9ec5bd" opacity="0.65" />
        <path d="M -8 12 C 2 14, 10 2, 8 -10" fill="none" stroke="#d9eee9" stroke-width="2.5" stroke-linecap="round" opacity="0.8" />
        <circle cx="-8" cy="-9" r="4.5" fill="#ffffff" opacity="0.75" />
      `
    },
    {
      type: 'walkie-talkie',
      name: 'Walkie-Talkie',
      defaultNote: 'Channel 4, mostly static and distant rain.',
      svg: `
        <rect x="-3" y="-42" width="5" height="18" rx="2" fill="#3b3f3a" />
        <rect x="-16" y="-26" width="32" height="52" rx="5" fill="#4d5e48" stroke="#2d312c" stroke-width="2" />
        <rect x="-11" y="-20" width="22" height="12" rx="2" fill="#c8d1c0" stroke="#2d312c" stroke-width="1.2" />
        <line x1="-9" y1="-2" x2="9" y2="-2" stroke="#2d312c" stroke-width="2" stroke-linecap="round" />
        <line x1="-9" y1="4" x2="9" y2="4" stroke="#2d312c" stroke-width="2" stroke-linecap="round" />
        <line x1="-9" y1="10" x2="9" y2="10" stroke="#2d312c" stroke-width="2" stroke-linecap="round" />
        <rect x="-19" y="-12" width="3" height="12" rx="1" fill="#9b4d3c" />
      `
    },
    {
      type: 'sourdough-jar',
      name: 'Sourdough Jar',
      defaultNote: 'Fed at noon. Smells faintly of apples.',
      svg: `
        <rect x="-18" y="-18" width="36" height="44" rx="6" fill="#e8ece6" fill-opacity="0.75" stroke="#5c6158" stroke-width="1.8" />
        <path d="M -16 4 Q -6 0 0 4 T 16 4 L 16 20 Q 16 24 12 24 L -12 24 Q -16 24 -16 20 Z" fill="#dfd3b8" />
        <circle cx="-6" cy="12" r="2" fill="#b8a98a" />
        <circle cx="5" cy="16" r="1.6" fill="#b8a98a" />
        <circle cx="2" cy="9" r="1.4" fill="#b8a98a" />
        <rect x="-20" y="-25" width="40" height="8" rx="2" fill="#c99e67" stroke="#7a5a32" stroke-width="1.5" />
        <line x1="-18" y1="-16" x2="18" y2="-16" stroke="#9b4d3c" stroke-width="2" />
      `
    },
    {
      type: 'orange-crate',
      name: 'Orange Crate',
      defaultNote: 'Miniature cedar slat crate, smells like citrus.',
      svg: `
        <rect x="-26" y="-18" width="52" height="36" rx="2" fill="#c78d52" stroke="#6e4720" stroke-width="1.8" />
        <line x1="-26" y1="-6" x2="26" y2="-6" stroke="#6e4720" stroke-width="1.4" />
        <line x1="-26" y1="6" x2="26" y2="6" stroke="#6e4720" stroke-width="1.4" />
        <rect x="-22" y="-18" width="6" height="36" fill="#b57b42" stroke="#6e4720" stroke-width="1.2" />
        <rect x="16" y="-18" width="6" height="36" fill="#b57b42" stroke="#6e4720" stroke-width="1.2" />
      `
    },
    {
      type: 'flightless-feather',
      name: 'Flightless Feather',
      defaultNote: 'Found near the bakery steps. Soft grey-brown.',
      svg: `
        <path d="M -22 18 Q -4 -4 24 -22" fill="none" stroke="#e8e2d5" stroke-width="2.2" stroke-linecap="round" />
        <path d="M -14 10 C -18 -4, -4 -18, 24 -22 C 16 2, 2 14, -14 10 Z" fill="#8c8275" stroke="#4f483f" stroke-width="1.4" />
        <path d="M -4 0 L 6 -8 M 2 -6 L 12 -14" stroke="#d3cabd" stroke-width="1" stroke-linecap="round" opacity="0.7" />
      `
    }
  ];

  const state = {
    items: [],
    selectedId: null,
    nextId: 1,
    drag: null
  };

  const els = {
    palette: document.getElementById('specimen-palette'),
    traySvg: document.getElementById('specimen-tray'),
    trayItems: document.getElementById('tray-items'),
    status: document.getElementById('tray-status'),
    inspectorEmpty: document.getElementById('inspector-empty'),
    inspectorForm: document.getElementById('inspector-form'),
    inspLabel: document.getElementById('insp-label'),
    inspRotation: document.getElementById('insp-rotation'),
    inspRotationVal: document.getElementById('insp-rotation-val'),
    inspScale: document.getElementById('insp-scale'),
    inspScaleVal: document.getElementById('insp-scale-val'),
    inspNote: document.getElementById('insp-note'),
    btnDelete: document.getElementById('btn-delete'),
    btnClear: document.getElementById('btn-clear'),
    btnExport: document.getElementById('btn-export')
  };

  function setStatus(message) {
    if (els.status) {
      els.status.textContent = message;
    }
  }

  function getSpecimenDef(type) {
    return SPECIMENS.find((s) => s.type === type) || null;
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function saveState() {
    try {
      const payload = {
        nextId: state.nextId,
        items: state.items
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      // Ignore storage quota or privacy mode errors silently
    }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.items)) return;

      const validItems = parsed.items.filter((item) => {
        return (
          item &&
          typeof item.id === 'string' &&
          getSpecimenDef(item.type) &&
          typeof item.x === 'number' &&
          typeof item.y === 'number'
        );
      });

      state.items = validItems.map((item) => ({
        id: item.id,
        type: item.type,
        label: typeof item.label === 'string' ? item.label : getSpecimenDef(item.type).name,
        note: typeof item.note === 'string' ? item.note : '',
        x: clamp(item.x, 30, TRAY_WIDTH - 30),
        y: clamp(item.y, 30, TRAY_HEIGHT - 30),
        rotation: typeof item.rotation === 'number' ? clamp(item.rotation, -180, 180) : 0,
        scale: typeof item.scale === 'number' ? clamp(item.scale, 0.5, 2) : 1
      }));

      if (typeof parsed.nextId === 'number' && parsed.nextId > 0) {
        state.nextId = parsed.nextId;
      } else {
        state.nextId = state.items.length + 1;
      }

      if (state.items.length > 0) {
        setStatus(`Restored ${state.items.length} specimen${state.items.length === 1 ? '' : 's'} from your last session.`);
      }
    } catch (err) {
      // Ignore malformed localStorage data
    }
  }

  function clientToSvgCoords(clientX, clientY) {
    const rect = els.traySvg.getBoundingClientRect();
    if (!rect.width || !rect.height) { return { x: TRAY_WIDTH / 2, y: TRAY_HEIGHT / 2 }; }
    const x = ((clientX - rect.left) / rect.width) * TRAY_WIDTH;
    const y = ((clientY - rect.top) / rect.height) * TRAY_HEIGHT;
    return {
      x: clamp(Math.round(x), 30, TRAY_WIDTH - 30),
      y: clamp(Math.round(y), 30, TRAY_HEIGHT - 30)
    };
  }

  function renderPalette() {
    els.palette.innerHTML = '';
    SPECIMENS.forEach((spec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item';
      btn.draggable = true;
      btn.dataset.type = spec.type;
      btn.setAttribute('aria-label', `Add ${spec.name}`);

      btn.innerHTML = `
        <svg viewBox="-45 -45 90 90" width="44" height="44" aria-hidden="true">
          ${spec.svg}
        </svg>
        <span>${spec.name}</span>
      `;

      btn.addEventListener('click', () => {
        const jitterX = Math.round((Math.random() - 0.5) * 160);
        const jitterY = Math.round((Math.random() - 0.5) * 120);
        addSpecimen(spec.type, TRAY_WIDTH / 2 + jitterX, TRAY_HEIGHT / 2 + jitterY);
      });

      btn.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', spec.type);
        e.dataTransfer.effectAllowed = 'copy';
      });

      els.palette.appendChild(btn);
    });
  }

  function addSpecimen(type, x, y) {
    const def = getSpecimenDef(type);
    if (!def) return;

    const item = {
      id: `spec-${state.nextId++}`,
      type: def.type,
      label: def.name,
      note: def.defaultNote,
      x: clamp(Math.round(x), 30, TRAY_WIDTH - 30),
      y: clamp(Math.round(y), 30, TRAY_HEIGHT - 30),
      rotation: 0,
      scale: 1
    };

    state.items.push(item);
    state.selectedId = item.id;
    saveState();
    renderTray();
    renderInspector();
    setStatus(`Placed ${item.label} on the felt.`);
  }

  function renderTray() {
    els.trayItems.innerHTML = '';
    state.items.forEach((item) => {
      const def = getSpecimenDef(item.type);
      if (!def) return;

      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', item.id === state.selectedId ? 'tray-specimen is-selected' : 'tray-specimen');
      g.setAttribute('transform', `translate(${item.x}, ${item.y}) rotate(${item.rotation}) scale(${item.scale})`);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', item.label);
      g.dataset.id = item.id;

      const selectionRing = item.id === state.selectedId
        ? '<circle cx="0" cy="0" r="42" fill="none" stroke="#4d5e48" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.85" />'
        : '';

      g.innerHTML = `${selectionRing}${def.svg}`;

      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        state.selectedId = item.id;
        const pt = clientToSvgCoords(e.clientX, e.clientY);
        state.drag = {
          id: item.id,
          offsetX: item.x - pt.x,
          offsetY: item.y - pt.y
        };
        g.setPointerCapture(e.pointerId);
        renderTray();
        renderInspector();
      });

      g.addEventListener('pointermove', (e) => {
        if (!state.drag || state.drag.id !== item.id) return;
        const pt = clientToSvgCoords(e.clientX, e.clientY);
        item.x = clamp(Math.round(pt.x + state.drag.offsetX), 30, TRAY_WIDTH - 30);
        item.y = clamp(Math.round(pt.y + state.drag.offsetY), 30, TRAY_HEIGHT - 30);
        g.setAttribute('transform', `translate(${item.x}, ${item.y}) rotate(${item.rotation}) scale(${item.scale})`);
      });

      g.addEventListener('pointerup', (e) => {
        if (state.drag && state.drag.id === item.id) {
          state.drag = null;
          try {
            g.releasePointerCapture(e.pointerId);
          } catch (_) {
            // Ignore if not captured
          }
          saveState();
          setStatus(`Moved ${item.label}.`);
        }
      });

      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          state.selectedId = item.id;
          renderTray();
          renderInspector();
        }
      });

      els.trayItems.appendChild(g);
    });
  }

  function renderInspector() {
    const item = state.items.find((i) => i.id === state.selectedId);
    if (!item) {
      els.inspectorEmpty.hidden = false;
      els.inspectorForm.hidden = true;
      return;
    }

    els.inspectorEmpty.hidden = true;
    els.inspectorForm.hidden = false;

    els.inspLabel.value = item.label;
    els.inspRotation.value = item.rotation;
    els.inspRotationVal.textContent = `${item.rotation}°`;
    els.inspScale.value = item.scale;
    els.inspScaleVal.textContent = `${Number(item.scale).toFixed(2)}×`;
    els.inspNote.value = item.note;
  }

  function exportCleanSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const exportSvg = document.createElementNS(svgNS, 'svg');
    exportSvg.setAttribute('xmlns', svgNS);
    exportSvg.setAttribute('viewBox', `0 0 ${TRAY_WIDTH} ${TRAY_HEIGHT}`);
    exportSvg.setAttribute('width', String(TRAY_WIDTH));
    exportSvg.setAttribute('height', String(TRAY_HEIGHT));

    const defs = document.createElementNS(svgNS, 'defs');
    defs.innerHTML = `
      <pattern id="felt-grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(45, 49, 44, 0.08)" stroke-width="1" />
      </pattern>
    `;
    exportSvg.appendChild(defs);

    const bg = document.createElementNS(svgNS, 'rect');
    bg.setAttribute('width', String(TRAY_WIDTH));
    bg.setAttribute('height', String(TRAY_HEIGHT));
    bg.setAttribute('fill', '#d3d6c8');
    exportSvg.appendChild(bg);

    const grid = document.createElementNS(svgNS, 'rect');
    grid.setAttribute('width', String(TRAY_WIDTH));
    grid.setAttribute('height', String(TRAY_HEIGHT));
    grid.setAttribute('fill', 'url(#felt-grid)');
    exportSvg.appendChild(grid);

    const itemsGroup = document.createElementNS(svgNS, 'g');
    itemsGroup.setAttribute('id', 'specimens');

    state.items.forEach((item) => {
      const def = getSpecimenDef(item.type);
      if (!def) return;

      const g = document.createElementNS(svgNS, 'g');
      g.setAttribute('transform', `translate(${item.x}, ${item.y}) rotate(${item.rotation}) scale(${item.scale})`);
      g.innerHTML = def.svg.trim();
      itemsGroup.appendChild(g);
    });

    exportSvg.appendChild(itemsGroup);

    const serializer = new XMLSerializer();
    const svgString = '<?xml version="1.0" encoding="UTF-8"?>\n' + serializer.serializeToString(exportSvg);
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'pocket-specimen-tray.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setStatus(`Exported ${state.items.length} specimen${state.items.length === 1 ? '' : 's'} as pocket-specimen-tray.svg.`);
  }

  function bindEvents() {
    els.traySvg.addEventListener('pointerdown', () => {
      if (state.selectedId !== null) {
        state.selectedId = null;
        renderTray();
        renderInspector();
      }
    });

    els.traySvg.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });

    els.traySvg.addEventListener('drop', (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('text/plain');
      if (!getSpecimenDef(type)) return;
      const pt = clientToSvgCoords(e.clientX, e.clientY);
      addSpecimen(type, pt.x, pt.y);
    });

    els.inspLabel.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.label = els.inspLabel.value;
      saveState();
      renderTray();
    });

    els.inspRotation.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.rotation = Number(els.inspRotation.value);
      els.inspRotationVal.textContent = `${item.rotation}°`;
      saveState();
      renderTray();
    });

    els.inspScale.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.scale = Number(els.inspScale.value);
      els.inspScaleVal.textContent = `${item.scale.toFixed(2)}×`;
      saveState();
      renderTray();
    });

    els.inspNote.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.note = els.inspNote.value;
      saveState();
    });

    if (els.btnDelete) {
      els.btnDelete.addEventListener('click', () => {
        const idx = state.items.findIndex((i) => i.id === state.selectedId);
        if (idx === -1) return;
        const [removed] = state.items.splice(idx, 1);
        state.selectedId = null;
        saveState();
        renderTray();
        renderInspector();
        setStatus(`Removed ${removed.label} from the tray.`);
      });
    }

    els.btnClear.addEventListener('click', () => {
      if (state.items.length === 0) return;
      state.items = [];
      state.selectedId = null;
      saveState();
      renderTray();
      renderInspector();
      setStatus('Tray cleared.');
    });

    els.btnExport.addEventListener('click', exportCleanSvg);
  }

  function init() {
    renderPalette();
    loadState();
    renderTray();
    renderInspector();
    bindEvents();
  }

  init();
})();
