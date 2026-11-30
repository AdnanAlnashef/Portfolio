(() => {
  'use strict';

  const copy = {
    ar: {
      title: 'مسار العمل', name: 'عدنان الناشف', tools: 'خيارات المعاينة',
      language: 'English', switchLanguage: 'View in English',
      darkMode: 'الوضع الداكن', useDark: 'تفعيل الوضع الداكن', useLight: 'تفعيل الوضع الفاتح',
      hint: 'اختر أيقونة للانتقال إلى مرحلتها.',
    },
    en: {
      title: 'Workflow', name: 'Adnan Alnashef', tools: 'Preview options',
      language: 'العربية', switchLanguage: 'عرض بالعربية',
      darkMode: 'Dark mode', useDark: 'Use dark mode', useLight: 'Use light mode',
      hint: 'Select an icon to move to that stage.',
    },
  };

  const root = document.documentElement;
  const scene = document.querySelector('.scene');
  const route = scene.querySelector('.route');
  const wire = route.querySelector('.wire');
  const trail = route.querySelector('.trail');
  const traveller = route.querySelector('.traveller');
  const stations = [...scene.querySelectorAll('.station')];
  const last = stations.length - 1;
  const themeButton = document.querySelector('#theme');
  const languageButton = document.querySelector('#language');
  const announcement = document.querySelector('#announcement');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const systemDark = matchMedia('(prefers-color-scheme: dark)');

  let language = 'ar';
  let preferredTheme = root.dataset.theme || null;
  let theme = preferredTheme || (systemDark.matches ? 'dark' : 'light');
  let current = 0;
  let position = 0;
  let inView = false;
  let frame = 0;
  let timer = 0;
  let total = 0;
  let stops = [];

  function updateIcons() {
    stations.forEach((button, i) => {
      const image = button.querySelector('.art');
      const url = './icons/' + button.dataset.key + '.svg#' + theme + (i === current ? '-on' : '');
      if (image.getAttribute('src') !== url) image.setAttribute('src', url);
    });
  }

  function setCurrent(index) {
    if (index === current) return;
    current = index;
    stations.forEach((button, i) => {
      button.classList.toggle('is-past', i < index);
      if (i === index) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
    updateIcons();
  }

  function drawSignal() {
    if (!stops.length || !total) return;
    const segment = Math.min(last - 1, Math.floor(position));
    const fraction = position - segment;
    const travelled = stops[segment] + fraction * (stops[segment + 1] - stops[segment]);
    const point = wire.getPointAtLength(travelled);
    trail.setAttribute('stroke-dasharray', travelled + ' ' + (total + 3));
    trail.style.visibility = travelled < .01 ? 'hidden' : 'visible';
    traveller.setAttribute('transform', 'translate(' + point.x + ' ' + point.y + ')');
    // A signal becomes the station's contact when it reaches one.
    traveller.setAttribute('visibility', Math.abs(position - Math.round(position)) < .004 ? 'hidden' : 'visible');
  }

  function buildRoute() {
    const box = route.getBoundingClientRect();
    if (!box.width || !box.height) return;
    route.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
    const points = stations.map(button => {
      const port = button.querySelector('.port').getBoundingClientRect();
      return { x: port.left + port.width / 2 - box.left, y: port.top + port.height / 2 - box.top };
    });
    const trace = [points[0]];
    stops = [0];
    total = 0;
    for (let i = 1; i < points.length; i++) {
      const from = points[i - 1];
      const to = points[i];
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const vertical = Math.abs(dy) > Math.abs(dx);
      const magnitude = Math.min(vertical ? 6 : 9, Math.hypot(dx, dy) * .075);
      const bend = vertical ? (root.dir === 'rtl' ? -magnitude : magnitude) : (i % 2 ? -magnitude : magnitude);
      for (const [t, offset] of [[.30, 0], [.38, bend], [.62, bend], [.70, 0], [1, 0]]) {
        const point = {
          x: from.x + dx * t + (vertical ? offset : 0),
          y: from.y + dy * t + (vertical ? 0 : offset),
        };
        const previous = trace[trace.length - 1];
        total += Math.hypot(point.x - previous.x, point.y - previous.y);
        trace.push(point);
      }
      stops.push(total);
    }
    const vertices = trace.map(p => p.x + ',' + p.y).join(' ');
    wire.setAttribute('points', vertices);
    trail.setAttribute('points', vertices);
    drawSignal();
  }

  function moveTo(value) {
    const previous = position;
    position = Math.min(last, Math.max(0, value));
    if (Number.isInteger(position)) setCurrent(position);
    else if (position > previous && Math.floor(position) > previous) setCurrent(Math.floor(position));
    else if (position < previous && Math.ceil(position) < previous) setCurrent(Math.ceil(position));
    drawSignal();
  }

  function cancelMotion() {
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    timer = 0;
    frame = 0;
  }

  function travel(destination, arrive) {
    const start = position;
    const distance = Math.abs(destination - start);
    if (distance < .001 || reducedMotion.matches) {
      moveTo(destination);
      arrive();
      return;
    }
    const duration = Math.max(180, Math.min(1550, 670 * distance));
    const since = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - since) / duration);
      const eased = t * t * (3 - 2 * t);
      moveTo(start + (destination - start) * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        moveTo(destination);
        arrive();
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function queueNext() {
    if (!inView || document.hidden || reducedMotion.matches) return;

    if (position >= last) {
      timer = setTimeout(() => {
        moveTo(0);
        queueNext();
      }, 1600);
      return;
    }

    const next = Math.floor(position) + 1;
    timer = setTimeout(() => travel(next, queueNext), Number.isInteger(position) ? 780 : 0);
  }

  function syncMotion() {
    cancelMotion();
    if (reducedMotion.matches) moveTo(Math.round(position));
    queueNext();
  }

  function select(index) {
    cancelMotion();
    travel(index, () => {
      announcement.textContent = stations[index].dataset[language];
      queueNext();
    });
  }

  function applyTheme() {
    root.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
    themeButton.setAttribute('aria-label', copy[language].darkMode);
    themeButton.title = theme === 'dark' ? copy[language].useLight : copy[language].useDark;
    updateIcons();
  }

  function setLanguage(next) {
    language = next;
    const t = copy[next];
    const arabic = next === 'ar';
    root.lang = next;
    root.dir = arabic ? 'rtl' : 'ltr';
    document.title = t.title + ' · ' + t.name;
    document.querySelector('#flow-title').textContent = t.title;
    document.querySelector('#view-tools').setAttribute('aria-label', t.tools);
    document.querySelector('#hint').textContent = t.hint;
    languageButton.textContent = t.language;
    languageButton.lang = arabic ? 'en' : 'ar';
    languageButton.dir = arabic ? 'ltr' : 'rtl';
    languageButton.setAttribute('aria-label', t.switchLanguage);
    stations.forEach(button => { button.querySelector('.stage-name').textContent = button.dataset[next]; });
    announcement.textContent = '';
    applyTheme();
    buildRoute();
  }

  stations.forEach((button, i) => {
    button.addEventListener('click', () => select(i));
    button.addEventListener('keydown', event => {
      const forward = root.dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
      const backward = root.dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
      let next = i;
      if (event.key === forward || event.key === 'ArrowDown') next++;
      else if (event.key === backward || event.key === 'ArrowUp') next--;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = last;
      else return;
      event.preventDefault();
      next = Math.max(0, Math.min(last, next));
      stations[next].focus();
      select(next);
    });
  });
  languageButton.addEventListener('click', () => setLanguage(language === 'ar' ? 'en' : 'ar'));
  themeButton.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    preferredTheme = theme;
    try { localStorage.setItem('adnan-workflow-theme', theme); } catch {}
    applyTheme();
  });
  systemDark.addEventListener('change', () => {
    if (preferredTheme) return;
    theme = systemDark.matches ? 'dark' : 'light';
    applyTheme();
  });
  reducedMotion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  new ResizeObserver(buildRoute).observe(scene);
  document.fonts.ready.then(buildRoute);
  setLanguage('ar');

  const entrance = new IntersectionObserver(([entry]) => {
    const visible = entry.isIntersecting && entry.intersectionRatio >= .35;
    if (visible === inView) return;
    inView = visible;
    syncMotion();
  }, { threshold: .35 });
  entrance.observe(scene);
})();
