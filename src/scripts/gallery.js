function initGallery(root) {
  const dialog = root.querySelector('.gallery-dialog');
  const index = root.querySelector('.gallery-index');
  const items = Array.from(index.querySelectorAll('.gallery-item'));
  if (!items.length || typeof dialog.showModal !== 'function') return;

  const viewport = dialog.querySelector('.gallery-viewport');
  const canvas = dialog.querySelector('.gallery-canvas');
  const paper = dialog.querySelector('.gallery-paper');
  const preview = paper.querySelector('[data-preview]');
  const original = paper.querySelector('[data-original]');
  const error = dialog.querySelector('.gallery-load-error');
  const heading = dialog.querySelector('[data-current-title]');
  const meta = dialog.querySelector('[data-current-meta]');
  const documentLink = dialog.querySelector('[data-document]');
  const position = dialog.querySelector('[data-position]');
  const smaller = dialog.querySelector('[data-zoom-out]');
  const larger = dialog.querySelector('[data-zoom-in]');
  const fit = dialog.querySelector('[data-fit]');
  const previous = dialog.querySelector('[data-prev]');
  const next = dialog.querySelector('[data-next]');
  const numbers = new Intl.NumberFormat(root.dataset.locale);
  const percent = new Intl.NumberFormat(root.dataset.locale, { style: 'percent' });
  const levels = [1, 1.5, 2, 3, 4, 6];
  const rtl = getComputedStyle(root).direction === 'rtl';
  let active = 0;
  let level = 0;
  let opener;
  let drag;

  function sizePaper() {
    if (!dialog.open) return;
    const item = items[active];
    const width = Number(item.dataset.width);
    const height = Number(item.dataset.height);
    const box = viewport.getBoundingClientRect();
    const gutter = 2 * parseFloat(getComputedStyle(canvas).paddingLeft);
    const scale = Math.min((box.width - gutter) / width, (box.height - gutter) / height) * levels[level];
    paper.style.width = Math.max(1, Math.floor(width * scale)) + 'px';
    paper.style.height = Math.max(1, Math.floor(height * scale)) + 'px';
    viewport.toggleAttribute('data-zoomed', level > 0);
    smaller.disabled = level === 0;
    larger.disabled = level === levels.length - 1;
    fit.textContent = percent.format(levels[level]);
  }

  function zoomTo(target, point) {
    const requested = Math.max(0, Math.min(levels.length - 1, target));
    if (level === requested) return;
    const area = viewport.getBoundingClientRect();
    const x = point?.clientX ?? area.left + viewport.clientWidth / 2;
    const y = point?.clientY ?? area.top + viewport.clientHeight / 2;
    const before = paper.getBoundingClientRect();
    const fx = Math.max(0, Math.min(1, (x - before.left) / before.width));
    const fy = Math.max(0, Math.min(1, (y - before.top) / before.height));
    level = requested;
    sizePaper();
    const after = paper.getBoundingClientRect();
    viewport.scrollBy(after.left + fx * after.width - x, after.top + fy * after.height - y);
  }

  function imageReady() {
    if (!dialog.open || !original.complete || !original.getAttribute('src')) return;
    original.hidden = !original.naturalWidth;
    error.hidden = !original.hidden;
  }

  function showItem(number) {
    active = (number + items.length) % items.length;
    level = 0;
    const item = items[active];
    const title = item.querySelector('[data-item-title]');
    heading.replaceChildren(...Array.from(title.childNodes, node => node.cloneNode(true)));
    meta.textContent = item.dataset.meta;
    position.textContent = [numbers.format(active + 1), position.dataset.of, numbers.format(items.length)].join(' ');
    documentLink.href = item.href;
    items.forEach((entry, i) => {
      if (i === active) entry.setAttribute('aria-current', 'true');
      else entry.removeAttribute('aria-current');
    });
    preview.src = item.querySelector('img').src;
    original.hidden = true;
    error.hidden = true;
    original.alt = item.dataset.alt || title.textContent.trim();
    original.src = item.dataset.full;
    imageReady();
    sizePaper();
    viewport.scrollTo(0, 0);
    if (index.contains(document.activeElement)) item.focus({ preventScroll: true });
    item.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  // Keep each gallery usable as ordinary links before enhancing it into a dialog.
  dialog.querySelector('.gallery-index-slot').append(index);
  root.querySelectorAll('[data-open-gallery]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      dialog.showModal();
      showItem(Number(link.dataset.openGallery));
    });
  });
  items.forEach((link, i) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    showItem(i);
  }));
  previous.disabled = next.disabled = items.length < 2;
  previous.addEventListener('click', () => showItem(active - 1));
  next.addEventListener('click', () => showItem(active + 1));
  original.addEventListener('load', imageReady);
  original.addEventListener('error', imageReady);
  smaller.addEventListener('click', () => zoomTo(level - 1));
  larger.addEventListener('click', () => zoomTo(level + 1));
  fit.addEventListener('click', () => zoomTo(0));
  paper.addEventListener('click', event => { if (!level) zoomTo(2, event); });
  new ResizeObserver(sizePaper).observe(viewport);

  // Touch panning uses the native scroller; mouse users can drag the enlarged print.
  viewport.addEventListener('pointerdown', event => {
    if (!level || event.pointerType !== 'mouse' || event.button !== 0 || !paper.contains(event.target)) return;
    event.preventDefault();
    viewport.focus({ preventScroll: true });
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.toggleAttribute('data-dragging', true);
  });
  viewport.addEventListener('pointermove', event => {
    if (drag?.id === event.pointerId) viewport.scrollTo(drag.left + drag.x - event.clientX, drag.top + drag.y - event.clientY);
  });
  viewport.addEventListener('lostpointercapture', () => {
    drag = undefined;
    viewport.removeAttribute('data-dragging');
  });
  dialog.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'ArrowLeft':
      case 'ArrowRight':
        if (items.length === 1 || (level && viewport.contains(document.activeElement))) return;
        showItem(active + ((event.key === 'ArrowRight') !== rtl ? 1 : -1));
        break;
      case '+': case '=': zoomTo(level + 1); break;
      case '-': zoomTo(level - 1); break;
      case '0': zoomTo(0); break;
      default: return;
    }
    event.preventDefault();
  });
  dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    original.removeAttribute('src');
    preview.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
}

document.querySelectorAll('[data-media-gallery]').forEach(initGallery);
