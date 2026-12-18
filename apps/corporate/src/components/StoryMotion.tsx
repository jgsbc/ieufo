'use client';

import { useLayoutEffect } from 'react';

const clamp = (value: number) => Math.min(1, Math.max(0, value));

function ease(from: number, to: number, value: number) {
  const part = clamp((value - from) / (to - from));
  return part * part * (3 - 2 * part);
}

function bindPointer(schedule: () => void, reduced: MediaQueryList) {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const elements = [...document.querySelectorAll<HTMLElement>('[data-depth]')];
  const visible = new Set<HTMLElement>();
  const observers = new IntersectionObserver(records => records.forEach(({ target, isIntersecting }) => {
    const element = target as HTMLElement;
    if (isIntersecting) visible.add(element);
    else {
      visible.delete(element);
      if (active === element) clear();
    }
  }));
  let active: HTMLElement | null = null;
  let bounds: DOMRect | null = null;
  let x = 0, y = 0, aimX = 0, aimY = 0, last = 0;
  let returning = false;

  function clear() {
    active?.style.removeProperty('--pointer-x');
    active?.style.removeProperty('--pointer-y');
    active = null;
    bounds = null;
    x = y = aimX = aimY = last = 0;
    returning = false;
  }
  function move(event: PointerEvent) {
    const element = event.currentTarget as HTMLElement;
    if (reduced.matches || !fine.matches || event.pointerType !== 'mouse' || !visible.has(element)) return;
    if (active !== element) {
      clear();
      active = element;
    }
    bounds ??= element.getBoundingClientRect();
    returning = false;
    aimX = 2 * clamp((event.clientX - bounds.left) / bounds.width) - 1;
    aimY = 2 * clamp((event.clientY - bounds.top) / bounds.height) - 1;
    schedule();
  }
  function leave(event: PointerEvent) {
    if (active !== event.currentTarget) return;
    aimX = aimY = 0;
    returning = true;
    schedule();
  }
  const invalidate = () => { bounds = null; };
  for (const element of elements) {
    observers.observe(element);
    element.addEventListener('pointermove', move, { passive: true });
    element.addEventListener('pointerleave', leave);
  }
  fine.addEventListener('change', clear);
  window.addEventListener('blur', clear);
  return {
    render(now: number) {
      if (!active) return;
      const step = 1 - Math.exp(-Math.min(last ? now - last : 16, 48) / 115);
      last = now;
      x += (aimX - x) * step;
      y += (aimY - y) * step;
      active.style.setProperty('--pointer-x', x.toFixed(3));
      active.style.setProperty('--pointer-y', y.toFixed(3));
      if (Math.abs(aimX - x) + Math.abs(aimY - y) > .006) schedule();
      else if (returning) clear();
    },
    clear,
    invalidate,
    release() {
      observers.disconnect();
      for (const element of elements) {
        element.removeEventListener('pointermove', move);
        element.removeEventListener('pointerleave', leave);
      }
      fine.removeEventListener('change', clear);
      window.removeEventListener('blur', clear);
      clear();
    },
  };
}

function bindMagazine(schedule: () => void) {
  const story = document.querySelector<HTMLElement>('[data-story]');
  const stage = story?.querySelector<HTMLElement>('[data-stage]');
  const visual = stage?.querySelector<HTMLElement>('[data-visual]');
  const spread = visual?.querySelector<HTMLImageElement>('.story-spread');
  const detail = visual?.querySelector<HTMLImageElement>('.story-detail');
  if (!story || !stage || !visual || !spread || !detail) return;

  let start = 0;
  let range = 1;
  let active = true;
  let spreadReady = false;
  let detailReady = false;
  let last = Number.NaN;
  const decodeSpread = () => { void spread.decode().then(() => { if (active) { spreadReady = true; schedule(); } }, () => {}); };
  const decodeDetail = () => { void detail.decode().then(() => { if (active) { detailReady = true; schedule(); } }, () => {}); };
  spread.addEventListener('load', decodeSpread);
  detail.addEventListener('load', decodeDetail);
  decodeSpread();
  decodeDetail();

  return {
    configure(enabled: boolean, scroll: number) {
      story.classList.toggle('has-motion', enabled);
      if (enabled) {
        start = story.getBoundingClientRect().top + scroll;
        range = Math.max(1, story.offsetHeight - stage.offsetHeight);
      } else {
        last = Number.NaN;
        stage.removeAttribute('style');
        delete visual.dataset.phase;
      }
    },
    render(scroll: number) {
      // Keep the composed plane until the following image can be painted.
      const progress = Math.min(clamp((scroll - start) / range), !spreadReady ? 0 : detailReady ? 1 : .53);
      if (progress === last) return;
      last = progress;
      const values = {
        progress,
        sweep: ease(.02, .51, progress),
        leaf: ease(.06, .48, progress),
        turn: ease(.10, .45, progress),
        focus: ease(.52, .94, progress),
        crop: ease(.59, .93, progress),
        'intro-alpha': 1 - ease(.13, .45, progress),
        'leaf-alpha': ease(.12, .35, progress) * (1 - ease(.78, .97, progress)),
        'cover-alpha': 1 - ease(.22, .45, progress),
        'detail-alpha': ease(.61, .81, progress),
        'folio-tone': ease(.15, .55, progress),
        'folio-out': ease(.79, 1, progress),
      };
      for (const [name, value] of Object.entries(values)) stage.style.setProperty('--' + name, value.toFixed(4));
      visual.dataset.phase = progress < .33 ? 'cover' : progress < .69 ? 'spread' : 'detail';
    },
    release() {
      active = false;
      spread.removeEventListener('load', decodeSpread);
      detail.removeEventListener('load', decodeDetail);
    },
  };
}

export default function StoryMotion() {
  useLayoutEffect(() => {
    const masthead = document.querySelector<HTMLElement>('[data-site-heading]');
    const mobileMenu = masthead?.querySelector<HTMLDetailsElement>('.mobile-nav');
    const menuGrid = mobileMenu?.querySelector<HTMLElement>('.menu-grid');
    const activePath = window.location.pathname;
    for (const link of masthead?.querySelectorAll<HTMLAnchorElement>('.site-header a') ?? []) {
      if (link.pathname === activePath) link.setAttribute('aria-current', 'page');
    }

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !mobileMenu?.open) return;
      mobileMenu.open = false;
      mobileMenu.querySelector('summary')?.focus({ preventScroll: true });
    };
    const closeOnFocusExit = (event: FocusEvent) => {
      if (mobileMenu?.open && event.relatedTarget instanceof Node && !mobileMenu.contains(event.relatedTarget)) {
        mobileMenu.open = false;
      }
    };
    const closeAfterHistory = () => {
      if (mobileMenu) mobileMenu.open = false;
    };
    const plates = [...menuGrid?.querySelectorAll<HTMLElement>('[data-plate]') ?? []];
    const atelier = plates[0];
    let shown = atelier;
    let requested: HTMLElement | undefined;
    let removeLoad = () => {};
    menuGrid?.setAttribute('data-preview-managed', '');
    atelier?.setAttribute('data-plate-shown', '');
    for (const plate of plates.slice(1)) plate.setAttribute('aria-hidden', 'true');

    const preview = (key = 'atelier') => {
      const target = plates.find(plate => plate.dataset.plate === key) ?? atelier;
      if (!target || target === requested) return;
      removeLoad();
      requested = target;
      const image = target.querySelector('img');
      if (!image) return;
      image.loading = 'eager';
      const reveal = () => {
        void image.decode().then(() => {
          if (requested !== target || shown === target) return;
          for (const plate of plates) plate.removeAttribute('data-plate-under');
          shown?.setAttribute('data-plate-under', '');
          shown?.removeAttribute('data-plate-shown');
          shown?.setAttribute('aria-hidden', 'true');
          target.setAttribute('data-plate-shown', '');
          target.removeAttribute('aria-hidden');
          shown = target;
        }, () => {});
      };
      image.addEventListener('load', reveal, { once: true });
      removeLoad = () => image.removeEventListener('load', reveal);
      reveal();
    };
    const previewDestination = (event: Event) => {
      const link = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-preview]') : null;
      preview(link?.dataset.preview);
    };
    const clearMenuPreview = () => {
      const focused = menuGrid?.querySelector<HTMLElement>('[data-preview]:focus-visible');
      preview(focused?.dataset.preview);
    };
    mobileMenu?.addEventListener('keydown', closeOnEscape);
    mobileMenu?.addEventListener('focusout', closeOnFocusExit);
    menuGrid?.addEventListener('focusin', previewDestination);
    menuGrid?.addEventListener('pointerover', previewDestination);
    menuGrid?.addEventListener('pointerleave', clearMenuPreview);
    mobileMenu?.addEventListener('toggle', clearMenuPreview);
    window.addEventListener('pageshow', closeAfterHistory);
    const releaseMenu = () => {
      mobileMenu?.removeEventListener('keydown', closeOnEscape);
      mobileMenu?.removeEventListener('focusout', closeOnFocusExit);
      menuGrid?.removeEventListener('focusin', previewDestination);
      menuGrid?.removeEventListener('pointerover', previewDestination);
      menuGrid?.removeEventListener('pointerleave', clearMenuPreview);
      mobileMenu?.removeEventListener('toggle', clearMenuPreview);
      window.removeEventListener('pageshow', closeAfterHistory);
      requested = undefined;
      removeLoad();
      menuGrid?.removeAttribute('data-preview-managed');
      for (const plate of plates) {
        plate.removeAttribute('data-plate-under');
        plate.removeAttribute('data-plate-shown');
        plate.removeAttribute('aria-hidden');
      }
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const short = window.matchMedia('(max-height: 560px)');
    const passages = [...document.querySelectorAll<HTMLElement>('[data-passage]')].map(element => ({
      element, top: 0, height: 0, last: '',
    }));
    let frame = 0;
    let enabled = false;
    let viewport = 1;
    let scrollRange = 1;
    let reading = '';
    let colorPoints: { tone: string; at: number }[] = [];
    let colorScroll = 0;
    let colorTime = 0;
    let lastPalette = '';
    const body = document.body;

    const renderPalette = (now: number, scroll: number) => {
      if (!colorPoints.length) return;
      const step = colorTime ? 1 - Math.exp(-Math.min(now - colorTime, 50) / 85) : 1;
      colorTime = now;
      colorScroll += (scroll - colorScroll) * step;
      if (Math.abs(scroll - colorScroll) < .6) colorScroll = scroll;
      else schedule();

      const next = colorPoints.findIndex(point => point.at > colorScroll);
      const left = colorPoints[next === -1 ? colorPoints.length - 1 : Math.max(0, next - 1)];
      const right = colorPoints[next === -1 ? colorPoints.length - 1 : next];
      const blend = left === right ? '0' : (ease(left.at, right.at, colorScroll) * 100).toFixed(2);
      const palette = left.tone + '/' + right.tone + '/' + blend;
      if (palette === lastPalette) return;
      lastPalette = palette;
      for (const [property, prefix] of [
        ['--atmosphere', '--tone-'], ['--atmosphere-ink', '--tone-ink-'], ['--atmosphere-dye', '--tone-dye-'],
      ]) {
        body.style.setProperty(property, left === right ? `var(${prefix}${left.tone})`
          : `color-mix(in oklab, var(${prefix}${left.tone}), var(${prefix}${right.tone}) ${blend}%)`);
      }
    };

    const render = (now = performance.now()) => {
      frame = 0;
      const scroll = window.scrollY;
      magazine?.render(scroll);
      pointer.render(now);
      renderPalette(now, scroll);
      if (!magazine && masthead && passages.length) {
        const progress = clamp(scroll / scrollRange).toFixed(3);
        if (progress !== reading) masthead.style.setProperty('--reading', progress);
        reading = progress;
      }
      // Geometry is cached on resize. Offscreen folios do not request visual updates.
      for (const passage of passages) {
        if (scroll + viewport < passage.top || scroll > passage.top + passage.height) continue;
        const progress = clamp((scroll + viewport - passage.top) / (viewport + passage.height));
        const value = (progress * 2 - 1).toFixed(3);
        if (value === passage.last) continue;
        passage.last = value;
        passage.element.style.setProperty('--passage', value);
        passage.element.style.setProperty('--arrivee', ease(.06, .53, progress).toFixed(3));
        passage.element.style.setProperty('--relais', ease(.49, .96, progress).toFixed(3));
      }
    };

    const schedule = () => {
      if (enabled && !frame) frame = requestAnimationFrame(render);
    };

    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      reading = '';
      pointer.clear();
      masthead?.style.removeProperty('--reading');
      lastPalette = '';
      colorTime = 0;
      for (const property of ['--atmosphere', '--atmosphere-ink', '--atmosphere-dye']) body.style.removeProperty(property);
      for (const passage of passages) {
        passage.element.style.removeProperty('--passage');
        passage.element.style.removeProperty('--arrivee');
        passage.element.style.removeProperty('--relais');
        passage.last = '';
      }
    };

    const configure = () => {
      pointer.invalidate();
      enabled = !reduced.matches;
      const scroll = window.scrollY;
      magazine?.configure(enabled && !short.matches && CSS.supports('position', 'sticky'), scroll);
      if (!enabled) {
        clear();
        return;
      }
      viewport = window.innerHeight;
      scrollRange = Math.max(1, document.documentElement.scrollHeight - viewport);
      for (const passage of passages) {
        const rect = passage.element.getBoundingClientRect();
        passage.top = rect.top + scroll;
        passage.height = rect.height;
      }
      colorPoints = [];
      for (const { element, top, height } of passages) {
        const tone = element.dataset.surface;
        if (!tone || tone === colorPoints.at(-1)?.tone) continue;
        const first = colorPoints.length === 0;
        if (first && magazine) colorPoints.push({ tone: 'paper', at: 0 });
        const at = first && !magazine ? 0 : Math.max(
          (colorPoints.at(-1)?.at ?? 0) + 1,
          top + Math.min(height * .38, viewport * .78) - viewport * .58,
        );
        colorPoints.push({ tone, at });
      }
      colorScroll = scroll;
      colorTime = 0;
      cancelAnimationFrame(frame);
      render();
    };

    const magazine = bindMagazine(schedule);
    const pointer = bindPointer(schedule, reduced);
    const trackScroll = () => {
      pointer.invalidate();
      schedule();
    };
    const geometry = new ResizeObserver(configure);
    const main = document.querySelector('main');
    if (main) geometry.observe(main);
    for (const { element } of passages) geometry.observe(element);
    configure();
    window.addEventListener('scroll', trackScroll, { passive: true });
    window.addEventListener('resize', configure, { passive: true });
    window.addEventListener('pageshow', configure);
    reduced.addEventListener('change', configure);
    short.addEventListener('change', configure);
    return () => {
      window.removeEventListener('scroll', trackScroll);
      window.removeEventListener('resize', configure);
      window.removeEventListener('pageshow', configure);
      reduced.removeEventListener('change', configure);
      short.removeEventListener('change', configure);
      geometry.disconnect();
      releaseMenu();
      pointer.release();
      magazine?.configure(false, 0);
      magazine?.release();
      clear();
    };
  }, []);

  return null;
}
