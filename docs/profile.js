const rotation = document.querySelector('#rotor');
const motionButton = document.querySelector('#motion');
const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
const specialties = ['Arquitectura, seguridad e inteligencia integrada.', 'La velocidad construye prototipos.', 'La arquitectura construye sistemas.'];
let specialtyIndex = 0;
let length = specialties[0].length;
let deleting = true;
let paused = motionSetting.matches;
let rotationTimer;

function typeNext() {
  if (deleting && length === 0) {
    specialtyIndex = (specialtyIndex + 1) % specialties.length;
    deleting = false;
  }
  const phrase = specialties[specialtyIndex];
  length += deleting ? -1 : 1;
  rotation.textContent = phrase.slice(0, length);
  if (!deleting && length === phrase.length) {
    deleting = true;
    rotationTimer = setTimeout(typeNext, 1650);
  } else {
    rotationTimer = setTimeout(typeNext, deleting ? 31 : 57);
  }
}

function updateMotion() {
  clearTimeout(rotationTimer);
  const label = paused ? 'Iniciar rotación' : 'Pausar rotación';
  motionButton.setAttribute('aria-label', label);
  motionButton.title = label;
  motionButton.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
  rotation.dataset.active = String(!paused);
  if (!paused) rotationTimer = setTimeout(typeNext, 1250);
}

motionButton.hidden = false;
motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
motionSetting.addEventListener('change', ({ matches }) => { paused = matches; updateMotion(); });
updateMotion();

const categories = {
  todos: ['Experiencia por proyecto', 'Aplicaciones de OMNARA, laboratorios y ejercicios reproducibles.', ''],
  software: ['Software y producto', 'Desarrollo interfaces, servicios y sistemas de datos. También mantengo código existente y reviso cómo afecta un cambio a las personas que usan la aplicación.', 'PHP · TypeScript · Vue · React · Express · MySQL · MongoDB'],
  ia: ['IA aplicada', 'Integro modelos locales y remotos, preparo comparaciones y exploro flujos con agentes y herramientas. En experimentación trabajo con clasificación y aprendizaje por refuerzo.', 'APIs de modelos · Ollama · Python · scikit-learn'],
  datos: ['Algoritmos y datos', 'Modelo relaciones, preparo datos e implemento búsquedas y experimentos reproducibles. Me interesa poder explicar qué mide cada evaluación y cuándo cambia su resultado.', 'Python · NumPy · pandas · Neo4j · Cypher · Colab'],
  calidad: ['Calidad y seguridad', 'En SchoolTrack comprobé el aislamiento del GPS y la recuperación del seguimiento. En Data Forge y Chat Lab verifiqué controles de lectura e integraciones. Cada caso vincula esa decisión con una prueba o con el código.', 'Playwright · Docker Compose · GitHub Actions · Jest · Vitest · PHPUnit'],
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

function wireTabs(menu, controls, activate) {
  menu.addEventListener('click', event => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) activate(tab);
  });
  menu.addEventListener('keydown', event => {
    const index = controls.indexOf(event.target);
    if (index === -1) return;
    const next = {
      ArrowLeft: (index + controls.length - 1) % controls.length,
      ArrowRight: (index + 1) % controls.length,
      Home: 0,
      End: controls.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    controls[next].focus();
    activate(controls[next]);
  });
}
wireTabs(tabList, tabs, chooseTab);
window.addEventListener('hashchange', () => readLocation(true));
window.addEventListener('popstate', () => readLocation(true));

function wirePanelTabs(menu) {
  const controls = [...menu.querySelectorAll('[role="tab"]')];
  function activate(active) {
    for (const tab of controls) {
      const section = document.getElementById(tab.getAttribute('aria-controls'));
      const selected = tab === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      section.hidden = !selected;
      section.tabIndex = 0;
      section.setAttribute('role', 'tabpanel');
      section.setAttribute('aria-labelledby', tab.id);
    }
  }
  menu.hidden = false;
  wireTabs(menu, controls, activate);
  activate(controls[0]);

  function openLinkedPanel() {
    const id = location.hash.slice(1);
    const target = document.getElementById(id === 'formacion' ? 'formacion-universitaria' : id);
    if (!target) return;
    const control = controls.find(tab => document.getElementById(tab.getAttribute('aria-controls')).contains(target));
    if (!control) return;
    activate(control);
    const detail = target.closest('details');
    if (detail) detail.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
  }
  openLinkedPanel();
  window.addEventListener('hashchange', openLinkedPanel);
}
wirePanelTabs(document.querySelector('#focus-tabs'));
wirePanelTabs(document.querySelector('#bio-tabs'));
