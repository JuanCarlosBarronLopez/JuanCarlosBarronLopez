const carousel = document.querySelector('[data-hero-carousel]');
const slides = [...carousel.querySelectorAll('[data-project-slide]')];
const controls = carousel.querySelector('[data-carousel-controls]');
const count = carousel.querySelector('[data-carousel-count]');
const selection = carousel.querySelector('[data-carousel-select]');
const motion = carousel.querySelector('[data-carousel-motion]');
const status = carousel.querySelector('[data-carousel-status]');
const phrase = document.querySelector('#rotor');
const phrases = JSON.parse(phrase.dataset.phrases);
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const interval = 3000;
const slideTiming = { duration: 700, easing: 'cubic-bezier(.45, 0, .25, 1)', fill: 'both' };
let index = 0;
let playing = !motionPreference.matches;
let hovered = false;
let visible = true;
let rotationTimer;
let typingTimer;
let activeTransition;

function writePhrase(animate) {
  clearTimeout(typingTimer);
  const message = phrases[index % phrases.length];
  if (!animate || motionPreference.matches) {
    phrase.textContent = message;
    return;
  }
  let length = 1;
  function type() {
    phrase.textContent = message.slice(0, length);
    if (length++ < message.length) typingTimer = setTimeout(type, 27);
  }
  type();
}

function finishSlideTransition() {
  if (!activeTransition) return;
  const { outgoing, animations } = activeTransition;
  activeTransition = undefined;
  outgoing.hidden = true;
  outgoing.inert = false;
  outgoing.removeAttribute('aria-hidden');
  for (const animation of animations) animation.cancel();
}

function showSlide(next, manual = false) {
  const target = (next % slides.length + slides.length) % slides.length;
  if (target === index) return;
  finishSlideTransition();
  const outgoing = slides[index];
  const incoming = slides[target];
  const goingBack = next < index;
  index = target;
  incoming.hidden = false;

  if (motionPreference.matches || typeof incoming.animate !== 'function') {
    outgoing.hidden = true;
  } else {
    const left = 'translateX(calc(-100% - 10px))';
    const right = 'translateX(calc(100% + 10px))';
    const center = 'translateX(0)';
    outgoing.inert = true;
    outgoing.setAttribute('aria-hidden', 'true');
    const animations = [
      outgoing.animate({ transform: [center, goingBack ? right : left] }, slideTiming),
      incoming.animate({ transform: [goingBack ? left : right, center] }, slideTiming),
    ];
    const transition = { outgoing, animations };
    activeTransition = transition;
    Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
      if (activeTransition === transition) finishSlideTransition();
    });
  }

  count.textContent = `${index + 1} / ${slides.length}`;
  selection.value = String(index);
  if (manual) status.textContent = selection.selectedOptions[0].textContent;
  writePhrase(!manual);
}

function schedule() {
  clearTimeout(rotationTimer);
  const running = playing && visible && !hovered && !document.hidden;
  phrase.dataset.active = String(running && !motionPreference.matches);
  if (running) {
    rotationTimer = setTimeout(() => {
      showSlide(index + 1);
      schedule();
    }, interval);
  } else {
    writePhrase(false);
  }
}

function setPlaying(enabled) {
  playing = enabled;
  const label = playing ? motion.dataset.pause : motion.dataset.play;
  motion.setAttribute('aria-label', label);
  motion.title = label;
  motion.firstElementChild.textContent = playing ? 'Ⅱ' : '▶';
  schedule();
}

function selectSlide(next) {
  setPlaying(false);
  showSlide(next, true);
}

for (const button of carousel.querySelectorAll('[data-carousel-step]')) {
  button.addEventListener('click', () => selectSlide(index + Number(button.dataset.carouselStep)));
}
selection.addEventListener('change', () => selectSlide(Number(selection.value)));
motion.addEventListener('click', () => setPlaying(!playing));
carousel.addEventListener('focusin', event => {
  if (event.target.matches(':focus-visible')) setPlaying(false);
});
carousel.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') {
    hovered = true;
    schedule();
  }
});
carousel.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') {
    hovered = false;
    schedule();
  }
});
document.addEventListener('visibilitychange', schedule);
motionPreference.addEventListener('change', ({ matches }) => {
  if (matches) finishSlideTransition();
  setPlaying(playing && !matches);
});

if ('IntersectionObserver' in window) {
  visible = false;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, { threshold: 0.16 }).observe(carousel);
}
controls.hidden = false;
count.hidden = false;
setPlaying(playing);
