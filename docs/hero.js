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
let index = 0;
let playing = !motionPreference.matches;
let hovered = false;
let visible = true;
let rotationTimer;
let typingTimer;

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

function showSlide(next, manual = false) {
  carousel.dataset.direction = next < index ? 'previous' : 'next';
  slides[index].hidden = true;
  index = (next + slides.length) % slides.length;
  slides[index].hidden = false;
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
motionPreference.addEventListener('change', ({ matches }) => setPlaying(playing && !matches));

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
