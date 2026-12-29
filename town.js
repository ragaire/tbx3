// The village behind the page: plays once after the intro, then stays on its last frame
// while the text comes in. Click, scroll or press a key to skip. Settings: config.js (town).
(() => {
  'use strict';
  const cfg = (window.CONFIG || {}).town || {};
  if (!(cfg.videos || []).length) return;
  const root = document.documentElement;
  const base = cfg.videos[Math.floor(Math.random() * cfg.videos.length)]
    + (matchMedia('(max-aspect-ratio: 1/1)').matches ? '-mobile' : '-desktop');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection || {}).saveData;
  const dim = cfg.dim ?? 0.5;
  const fade = () => root.style.setProperty('--dim', Math.min(1, dim + Math.min(scrollY / innerHeight, 1) * 0.25)); // darker further down, where there's more to read
  fade();
  addEventListener('scroll', fade, { passive: true });
  root.classList.add('town-on'); // hides the text until the village is up

  const box = document.createElement('div');
  box.id = 'town';
  box.setAttribute('aria-hidden', 'true');
  let video, shown = false, begun = false;

  function photo() { // the finished village
    const i = new Image();
    i.src = `${base}.webp`;
    i.onload = () => { box.append(i); };
  }
  function show() {
    if (shown) return;
    shown = true;
    root.classList.replace('town-on', 'town-done');
    for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) removeEventListener(e, skip);
  }
  function skip() {
    if (!begun) return; // that click was for the intro
    if (video && !video.ended && !shown) { video.pause(); photo(); }
    show();
  }
  function begin() {
    if (begun) return;
    if (!video) { begun = true; return show(); }
    video.play().then(() => {
      setTimeout(() => { begun = true; }, 300);
      setTimeout(show, 9000); // never keep the page waiting
    }).catch(() => { begun = true; video.remove(); photo(); show(); });
    setTimeout(() => { // too slow to load: use the picture
      if (video.currentTime > 0 || shown) return;
      begun = true; video.remove(); photo(); show();
    }, 2500);
  }

  if (still) photo();
  else {
    video = document.createElement('video');
    video.muted = video.playsInline = true;
    video.preload = 'auto';
    video.src = `${base}.mp4`;
    video.onended = show;
    box.append(video);
  }
  for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(e, skip, { passive: true });
  document.addEventListener('DOMContentLoaded', () => {
    document.body.prepend(box);
    // intro.js runs after this file; if it's switched off there is nothing to wait for
    if (root.classList.contains('intro-on')) addEventListener('intro-done', begin, { once: true });
    else begin();
  });
})();
