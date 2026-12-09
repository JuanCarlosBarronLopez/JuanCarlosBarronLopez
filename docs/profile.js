const rotation = document.querySelector('#rotor');
const motionButton = document.querySelector('#motion');
const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
const specialties = ['Aplicaciones web', 'Inteligencia artificial aplicada', 'Algoritmos y datos', 'Calidad y seguridad'];
let specialtyIndex = 0;
let paused = motionSetting.matches;
let rotationTimer;

function updateMotion() {
  clearInterval(rotationTimer);
  const label = paused ? 'Iniciar rotación' : 'Pausar rotación';
  motionButton.setAttribute('aria-label', label);
  motionButton.title = label;
  motionButton.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
  if (!paused) {
    rotationTimer = setInterval(() => {
      specialtyIndex = (specialtyIndex + 1) % specialties.length;
      rotation.classList.remove('swap');
      rotation.textContent = specialties[specialtyIndex];
      requestAnimationFrame(() => rotation.classList.add('swap'));
    }, 2800);
  }
}

motionButton.hidden = false;
motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
motionSetting.addEventListener('change', ({ matches }) => { paused = matches; updateMotion(); });
updateMotion();

const categories = {
  todos: ['Experiencia por proyecto', 'Aplicaciones de OMNARA, laboratorios y ejercicios reproducibles.', ''],
  software: ['Software y producto', 'He trabajado con interfaces, APIs y bases de datos desde el primer diseño hasta las pruebas. Data Forge, SchoolTrack y Tolari muestran cómo cambia ese trabajo según la tarea de quien usa el producto.', 'PHP · TypeScript · Vue · React · Express · MySQL · MongoDB'],
  ia: ['IA aplicada', 'En Chat Lab integré distintos modelos en una interfaz que permite compararlos. En los cuadernos de Colab probé clasificación y aprendizaje por refuerzo con condiciones documentadas.', 'Next.js · APIs de modelos · Ollama · Python · scikit-learn'],
  datos: ['Algoritmos y datos', 'He implementado búsquedas heurísticas y comparado modelos sobre muestras definidas. Los cuadernos muestran cómo se prepararon los datos y qué mide cada evaluación.', 'Python · NumPy · pandas · scikit-learn · Jupyter y Colab'],
  calidad: ['Calidad y seguridad', 'En SchoolTrack probé la separación de permisos y la recuperación del seguimiento. En Data Forge trabajé con validación, consultas de lectura y pruebas de la base de datos. En los laboratorios uso casos reproducibles para comprobar el comportamiento.', 'GitHub Actions · Docker Compose · Jest · Vitest · PHPUnit · PHPStan'],
};

const tabList = document.querySelector('#work-tabs');
const tabs = [...tabList.querySelectorAll('[role="tab"]')];
const projects = [...document.querySelectorAll('[data-domains]')];
const panel = document.querySelector('#work-panel');
const note = document.querySelector('#competency-note');
const noteTitle = document.querySelector('#competency-title');
const noteDescription = document.querySelector('#competency-description');
const noteStack = document.querySelector('#competency-stack');

function selectCategory(key) {
  const category = categories[key];
  if (!category || !Object.hasOwn(categories, key)) return;
  for (const tab of tabs) {
    const selected = tab.dataset.key === key;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    if (selected) panel.setAttribute('aria-labelledby', tab.id);
  }
  note.hidden = key === 'todos';
  [noteTitle.textContent, noteDescription.textContent, noteStack.textContent] = category;
  for (const project of projects) project.hidden = key !== 'todos' && !project.dataset.domains.split(' ').includes(key);
}

function chooseTab(tab) {
  const key = tab.dataset.key;
  const hash = key === 'todos' ? '#competencias' : `#${key}`;
  if (location.hash !== hash) history.pushState(null, '', hash);
  selectCategory(key);
}

function readLocation(restore = false) {
  const key = location.hash.slice(1);
  if (Object.hasOwn(categories, key)) {
    selectCategory(key);
    if (restore) requestAnimationFrame(() => document.querySelector('#competencias').scrollIntoView());
    return;
  }
  if (key === 'competencias' || !key) { selectCategory('todos'); return; }
  const project = projects.find(item => item.id === key);
  if (project?.hidden) {
    selectCategory('todos');
    if (restore) requestAnimationFrame(() => project.scrollIntoView());
  }
}

tabList.hidden = false;
panel.setAttribute('role', 'tabpanel');
panel.tabIndex = 0;
selectCategory('todos');
readLocation(true);

tabList.addEventListener('click', event => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) chooseTab(tab);
});
tabList.addEventListener('keydown', event => {
  const index = tabs.indexOf(event.target);
  if (index === -1) return;
  const next = {
    ArrowLeft: (index + tabs.length - 1) % tabs.length,
    ArrowRight: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  tabs[next].focus();
  chooseTab(tabs[next]);
});
window.addEventListener('hashchange', () => readLocation(true));
window.addEventListener('popstate', () => readLocation(true));
