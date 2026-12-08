(() => {
  'use strict';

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
      defaultNote: 'Miniature cedar slat crate, stamped on one end.',
      svg: `
        <rect x="-28" y="-18" width="56" height="36" rx="2" fill="#c99c68" stroke="#6e4d28" stroke-width="2" />
        <line x1="-28" y1="-6" x2="28" y2="-6" stroke="#6e4d28" stroke-width="1.6" />
        <line x1="-28" y1="6" x2="28" y2="6" stroke="#6e4d28" stroke-width="1.6" />
        <rect x="-22" y="-18" width="6" height="36" fill="#b58652" stroke="#6e4d28" stroke-width="1.2" />
        <rect x="16" y="-18" width="6" height="36" fill="#b58652" stroke="#6e4d28" stroke-width="1.2" />
        <circle cx="0" cy="0" r="5" fill="#d97736" opacity="0.85" />
      `
    },
    {
      type: 'flightless-feather',
      name: 'Flightless Feather',
      defaultNote: 'Soft slate-brown, slightly curved at the tip.',
      svg: `
        <path d="M -24 18 Q -8 6 24 -20" fill="none" stroke="#dcd6c8" stroke-width="2.2" stroke-linecap="round" />
        <path d="M -14 10 C -18 -4, -2 -18, 24 -20 C 16 -2, 4 12, -14 10 Z" fill="#6c655c" stroke="#3e3a35" stroke-width="1.5" />
        <path d="M -2 0 L 6 -8 M -8 5 L -2 -2" stroke="#8c8479" stroke-width="1" stroke-linecap="round" />
      `
    }
  ];

  const state = {
    items: [],
    selectedId: null,
    nextId: 1,
    dragState: null
  };

  const el = {
    palette: document.getElementById('specimen-palette'),
    tray: document.getElementById('specimen-tray'),
    trayItems: document.getElementById('tray-items'),
    status: document.getElementById('tray-status'),
    btnClear: document.getElementById('btn-clear'),
    btnExport: document.getElementById('btn-export'),
    inspEmpty: document.getElementById('inspector-empty'),
    inspForm: document.getElementById('inspector-form'),
    inspLabel: document.getElementById('insp-label'),
    inspRotation: document.getElementById('insp-rotation'),
    inspRotationVal: document.getElementById('insp-rotation-val'),
    inspScale: document.getElementById('insp-scale'),
    inspScaleVal: document.getElementById('insp-scale-val'),
    inspNote: document.getElementById('insp-note'),
    btnRemove: document.getElementById('btn-remove-item')
  };

  function setStatus(message) {
    el.status.textContent = message;
  }

  function getSpecimenDef(type) {
    return SPECIMENS.find((s) => s.type === type) || SPECIMENS[0];
  }

  function clientToSvgPoint(clientX, clientY) {
    const pt = el.tray.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const ctm = el.tray.getScreenCTM();
    if (!ctm) return { x: 400, y: 280 };
    const transformed = pt.matrixTransform(ctm.inverse());
    return {
      x: Math.max(36, Math.min(764, Math.round(transformed.x))),
      y: Math.max(36, Math.min(524, Math.round(transformed.y)))
    };
  }

  function renderPalette() {
    el.palette.innerHTML = '';
    SPECIMENS.forEach((spec) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'palette-item';
      btn.draggable = true;
      btn.setAttribute('aria-label', `Add ${spec.name}`);

      btn.innerHTML = `
        <svg viewBox="-45 -45 90 90" width="46" height="46" aria-hidden="true">
          ${spec.svg}
        </svg>
        <span>${spec.name}</span>
      `;

      btn.addEventListener('click', () => {
        const jitterX = Math.round((Math.random() - 0.5) * 120);
        const jitterY = Math.round((Math.random() - 0.5) * 80);
        addSpecimen(spec.type, 400 + jitterX, 280 + jitterY);
      });

      btn.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', spec.type);
        e.dataTransfer.effectAllowed = 'copy';
      });

      el.palette.appendChild(btn);
    });
  }

  function addSpecimen(type, x, y) {
    const def = getSpecimenDef(type);
    const item = {
      id: `item-${state.nextId++}`,
      type: def.type,
      label: def.name,
      x,
      y,
      rotation: 0,
      scale: 1.0,
      note: def.defaultNote
    };
    state.items.push(item);
    state.selectedId = item.id;
    renderTray();
    renderInspector();
    setStatus(`Placed ${item.label}.`);
  }

  function renderTray() {
    el.trayItems.innerHTML = '';
    state.items.forEach((item) => {
      const def = getSpecimenDef(item.type);
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'tray-specimen');
      g.setAttribute('data-id', item.id);
      g.setAttribute(
        'transform',
        `translate(${item.x}, ${item.y}) rotate(${item.rotation}) scale(${item.scale})`
      );
      g.style.cursor = 'grab';

      const isSelected = item.id === state.selectedId;
      const selectionRing = isSelected
        ? `<circle cx="0" cy="0" r="42" fill="none" stroke="#4d5e48" stroke-width="1.6" stroke-dasharray="4 3" />`
        : '';

      g.innerHTML = `${selectionRing}${def.svg}`;

      g.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        state.selectedId = item.id;
        const pt = clientToSvgPoint(e.clientX, e.clientY);
        state.dragState = {
          id: item.id,
          offsetX: item.x - pt.x,
          offsetY: item.y - pt.y
        };
        g.setPointerCapture(e.pointerId);
        renderTray();
        renderInspector();
        setStatus(`Selected ${item.label}.`);
      });

      g.addEventListener('pointermove', (e) => {
        if (!state.dragState || state.dragState.id !== item.id) return;
        const pt = clientToSvgPoint(e.clientX, e.clientY);
        item.x = Math.max(36, Math.min(764, pt.x + state.dragState.offsetX));
        item.y = Math.max(36, Math.min(524, pt.y + state.dragState.offsetY));
        g.setAttribute(
          'transform',
          `translate(${item.x}, ${item.y}) rotate(${item.rotation}) scale(${item.scale})`
        );
      });

      g.addEventListener('pointerup', (e) => {
        if (state.dragState && state.dragState.id === item.id) {
          state.dragState = null;
          try {
            g.releasePointerCapture(e.pointerId);
          } catch (_) {
            // Ignore if pointer capture was already released
          }
        }
      });

      el.trayItems.appendChild(g);
    });
  }

  function renderInspector() {
    const item = state.items.find((i) => i.id === state.selectedId);
    if (!item) {
      el.inspEmpty.hidden = false;
      el.inspForm.hidden = true;
      return;
    }

    el.inspEmpty.hidden = true;
    el.inspForm.hidden = false;
    el.inspLabel.value = item.label;
    el.inspRotation.value = String(item.rotation);
    el.inspRotationVal.textContent = `${item.rotation}°`;
    el.inspScale.value = String(item.scale);
    el.inspScaleVal.textContent = `${Number(item.scale).toFixed(1)}×`;
    el.inspNote.value = item.note;
  }

  function bindEvents() {
    el.tray.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'copy';
    });

    el.tray.addEventListener('drop', (e) => {
      e.preventDefault();
      const type = e.dataTransfer.getData('text/plain');
      if (!type) return;
      const pt = clientToSvgPoint(e.clientX, e.clientY);
      addSpecimen(type, pt.x, pt.y);
    });

    el.tray.addEventListener('pointerdown', (e) => {
      if (e.target === el.tray || e.target.tagName === 'rect') {
        if (state.selectedId !== null) {
          state.selectedId = null;
          renderTray();
          renderInspector();
          setStatus('Tray ready.');
        }
      }
    });

    el.inspLabel.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.label = el.inspLabel.value;
    });

    el.inspRotation.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.rotation = Number(el.inspRotation.value);
      el.inspRotationVal.textContent = `${item.rotation}°`;
      renderTray();
    });

    el.inspScale.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.scale = Number(el.inspScale.value);
      el.inspScaleVal.textContent = `${item.scale.toFixed(1)}×`;
      renderTray();
    });

    el.inspNote.addEventListener('input', () => {
      const item = state.items.find((i) => i.id === state.selectedId);
      if (!item) return;
      item.note = el.inspNote.value;
    });

    el.btnRemove.addEventListener('click', () => {
      if (!state.selectedId) return;
      const removed = state.items.find((i) => i.id === state.selectedId);
      state.items = state.items.filter((i) => i.id !== state.selectedId);
      state.selectedId = null;
      renderTray();
      renderInspector();
      setStatus(removed ? `Removed ${removed.label}.` : 'Specimen removed.');
    });

    el.btnClear.addEventListener('click', () => {
      if (state.items.length === 0) return;
      state.items = [];
      state.selectedId = null;
      renderTray();
      renderInspector();
      setStatus('Tray cleared.');
    });

    el.btnExport.addEventListener('click', () => {
      setStatus('SVG export will be wired in the next step.');
    });
  }

  renderPalette();
  renderTray();
  renderInspector();
  bindEvents();
})();
