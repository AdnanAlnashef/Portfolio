function initProjects(root) {
  const slides = Array.from(root.querySelectorAll('[data-slide]'));
  const tabs = Array.from(root.querySelectorAll('[data-project-link]'));
  const deck = root.querySelector('[data-deck]');
  const directory = root.querySelector('[data-directory]');
  const controls = root.querySelector('[data-controls]');
  const announcement = root.querySelector('[data-project-status]');
  if (slides.length < 2 || slides.length !== tabs.length) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rtl = getComputedStyle(root).direction === 'rtl';
  const indexFromHash = () => slides.findIndex(slide => '#' + slide.id === location.hash);
  const linkedIndex = indexFromHash();
  const interval = 3000;
  let active = -1;
  let userPaused = false;
  let onScreen = false;
  let timeout;
  let touchStart;

  function schedule() {
    window.clearTimeout(timeout);
    if (userPaused || !onScreen || document.hidden || motion.matches || touchStart) return;
    timeout = window.setTimeout(() => {
      show(active + 1);
      schedule();
    }, interval);
  }

  function pause() {
    userPaused = true;
    window.clearTimeout(timeout);
  }

  function show(index) {
    const next = (index + slides.length) % slides.length;
    if (next === active) return;
    const previous = active;
    active = next;
    if (previous !== -1) {
      const forward = index > previous;
      deck.dataset.from = forward !== rtl ? 'right' : 'left';
    }
    slides.forEach((slide, i) => {
      const isCurrent = i === active;
      if (previous !== -1 && isCurrent) slide.dataset.travel = 'enter';
      else if (i === previous) slide.dataset.travel = 'exit';
      else delete slide.dataset.travel;

      slide.toggleAttribute('inert', !isCurrent);
      if (isCurrent) {
        slide.removeAttribute('aria-hidden');
        tabs[i].setAttribute('aria-current', 'true');
      } else {
        slide.setAttribute('aria-hidden', 'true');
        tabs[i].removeAttribute('aria-current');
      }
    });
  }

  function choose(index) {
    const focusWasInSlide = slides[active].contains(document.activeElement);
    pause();
    show(index);
    const hash = '#' + slides[active].id;
    if (location.hash !== hash) history.replaceState(history.state, '', hash);
    if (focusWasInSlide) tabs[active].focus({ preventScroll: true });
    announcement.textContent = tabs[active].textContent.trim();
  }

  root.dataset.enhanced = 'true';
  show(Math.max(linkedIndex, 0));
  controls.hidden = false;
  if (linkedIndex !== -1) requestAnimationFrame(() => root.scrollIntoView({ block: 'start' }));

  root.querySelector('[data-previous]').addEventListener('click', () => choose(active - 1));
  root.querySelector('[data-next]').addEventListener('click', () => choose(active + 1));
  tabs.forEach((tab, i) => tab.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    choose(i);
  }));

  directory.addEventListener('keydown', event => {
    const start = tabs.indexOf(event.target.closest('a'));
    if (start === -1 || event.altKey || event.metaKey || event.ctrlKey) return;
    let target;
    switch (event.key) {
      case 'ArrowRight': target = start + (rtl ? -1 : 1); break;
      case 'ArrowLeft': target = start + (rtl ? 1 : -1); break;
      case 'Home': target = 0; break;
      case 'End': target = tabs.length - 1; break;
      default: return;
    }
    event.preventDefault();
    choose(target);
    tabs[active].focus({ preventScroll: true });
  });

  root.addEventListener('click', pause, true);
  root.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button === 0) pause();
  });
  root.addEventListener('focusin', event => {
    if (event.target.matches('a, button, input')) pause();
  });
  deck.addEventListener('change', pause);

  deck.addEventListener('touchstart', event => {
    const finger = event.touches[0];
    if (!finger) return;
    touchStart = {
      x: finger.clientX, y: finger.clientY,
      canSwipe: event.touches.length === 1 && !event.target.closest('a, button, input, label'),
    };
    window.clearTimeout(timeout);
  }, { passive: true });
  deck.addEventListener('touchcancel', () => {
    touchStart = undefined;
    schedule();
  }, { passive: true });
  deck.addEventListener('touchend', event => {
    if (!touchStart || event.touches.length !== 0) return;
    const start = touchStart;
    touchStart = undefined;
    const finger = event.changedTouches[0];
    const dx = finger.clientX - start.x;
    const dy = finger.clientY - start.y;
    if (start.canSwipe && Math.abs(dx) >= 50 && Math.abs(dx) >= Math.abs(dy) * 1.5) {
      const forward = rtl ? dx > 0 : dx < 0;
      choose(active + (forward ? 1 : -1));
    } else {
      schedule();
    }
  }, { passive: true });

  const observer = new IntersectionObserver(([entry]) => {
    const visible = entry.isIntersecting && entry.intersectionRatio >= .18;
    if (visible === onScreen) return;
    onScreen = visible;
    schedule();
  }, { threshold: [0, .18] });
  observer.observe(root);
  document.addEventListener('visibilitychange', schedule);
  motion.addEventListener('change', schedule);
  window.addEventListener('hashchange', () => {
    const target = indexFromHash();
    if (target !== -1) {
      show(target);
      root.scrollIntoView({ block: 'start' });
    } else if (location.hash === '#projects') {
      show(0);
    }
    schedule();
  });
}

document.querySelectorAll('[data-projects]').forEach(initProjects);
