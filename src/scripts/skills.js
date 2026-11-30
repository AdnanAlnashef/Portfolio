function initSkills(root) {
  const nav = root.querySelector('[data-skill-nav]');
  const diagram = root.querySelector('.skill-diagram');
  const layers = Array.from(nav.querySelectorAll('[data-skill-tab]'), tab => {
    const id = tab.dataset.skillTab;
    return {
      id, tab,
      panel: root.querySelector('#skill-' + id),
      motif: diagram.querySelector('[data-motif="' + id + '"]'),
      guide: diagram.querySelector('[data-guide="' + id + '"]'),
      caption: root.querySelector('[data-skill-caption="' + id + '"]'),
    };
  });
  const plates = diagram.querySelectorAll('[data-sheet]');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const duration = parseFloat(getComputedStyle(root).getPropertyValue('--skill-duration'));
  const rtl = root.matches(':dir(rtl)');
  let active;
  let frame;
  let particle;
  let animations = [];

  function stopMotion() {
    cancelAnimationFrame(frame);
    particle?.remove();
    particle = undefined;
    animations.forEach(animation => animation.cancel());
    animations = [];
  }

  function trace(layer) {
    const path = layer.motif.querySelector('[data-flow]');
    const wire = layer.guide.querySelector('[data-guide-line]');
    const story = layer.panel.querySelector('.skill-story');
    animations = [
      wire.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration, easing: 'ease-out' }),
      story.animate([{ opacity: .55, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
        { duration: duration * .55, easing: 'ease-out' }),
    ];
    const length = path.getTotalLength();
    particle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    particle.setAttribute('r', '3.3');
    particle.setAttribute('class', 'solid');
    particle.setAttribute('aria-hidden', 'true');
    particle.style.opacity = '0';
    path.after(particle);
    const start = performance.now() + duration * .3;

    function follow(now) {
      const t = Math.max(0, (now - start) / (duration * .67));
      if (t >= 1 || !root.isConnected) {
        stopMotion();
        return;
      }
      const point = path.getPointAtLength(length * t * t * (3 - 2 * t));
      particle.setAttribute('cx', String(point.x));
      particle.setAttribute('cy', String(point.y));
      particle.style.opacity = String(Math.min(1, t * 10, (1 - t) * 10));
      frame = requestAnimationFrame(follow);
    }
    frame = requestAnimationFrame(follow);
  }

  function show(layer, animate = false) {
    if (layer === active) return;
    stopMotion();
    active = layer;
    const level = layers.indexOf(layer);
    for (const entry of layers) {
      const selected = entry === layer;
      entry.tab.setAttribute('aria-selected', String(selected));
      entry.tab.tabIndex = selected ? 0 : -1;
      entry.panel.hidden = !selected;
      entry.caption.hidden = !selected;
      entry.motif.toggleAttribute('data-open', selected);
      entry.guide.toggleAttribute('data-active', selected);
    }
    for (const plate of plates) {
      plate.toggleAttribute('data-raised', plate.dataset.sheet === layer.id);
      plate.toggleAttribute('data-above', Number(plate.dataset.level) < level);
    }
    diagram.setAttribute('aria-label', layer.panel.dataset.illustration);
    if (animate && !document.hidden && !reducedMotion.matches) trace(layer);
  }

  function choose(layer) {
    show(layer, true);
    if (location.hash !== layer.tab.hash) history.replaceState(history.state, '', layer.tab.hash);
  }

  nav.setAttribute('role', 'tablist');
  for (const layer of layers) {
    layer.tab.setAttribute('role', 'tab');
    layer.tab.setAttribute('aria-controls', layer.panel.id);
    layer.panel.setAttribute('role', 'tabpanel');
    layer.panel.setAttribute('aria-labelledby', layer.tab.id);
    layer.panel.querySelector('h3').tabIndex = 0;
    layer.tab.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      choose(layer);
    });
  }
  nav.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const index = layers.findIndex(layer => layer.tab === event.target);
    if (index < 0) return;
    let next;
    switch (event.key) {
      case 'ArrowRight': next = index + (rtl ? -1 : 1); break;
      case 'ArrowLeft': next = index + (rtl ? 1 : -1); break;
      case 'Home': next = 0; break;
      case 'End': next = layers.length - 1; break;
      case ' ': next = index; break;
      default: return;
    }
    event.preventDefault();
    const layer = layers[(next + layers.length) % layers.length];
    choose(layer);
    layer.tab.focus({ preventScroll: true });
  });

  const fromHash = () => layers.find(layer => layer.tab.hash === location.hash);
  const linked = fromHash();
  show(linked || layers.find(layer => layer.id === root.dataset.initial));
  root.toggleAttribute('data-enhanced', true);
  requestAnimationFrame(() => {
    root.toggleAttribute('data-animated', true);
    if (linked || location.hash === '#' + root.id) root.scrollIntoView({ block: 'start' });
  });
  window.addEventListener('hashchange', () => {
    const target = fromHash();
    if (target) {
      show(target);
      root.scrollIntoView({ block: 'start' });
    }
  });

  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) stopMotion(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stopMotion(); });
  window.addEventListener('pagehide', stopMotion);
}

document.querySelectorAll('[data-skills]').forEach(initSkills);
