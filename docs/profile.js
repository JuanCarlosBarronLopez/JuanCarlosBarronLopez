const rotation = document.querySelector('#rotor');
const motionButton = document.querySelector('#motion');
const motionSetting = matchMedia('(prefers-reduced-motion: reduce)');
const specialties = JSON.parse(rotation.parentElement.dataset.phrases);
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
  if (paused) {
    rotation.textContent = specialties[specialtyIndex];
    length = specialties[specialtyIndex].length;
    deleting = true;
  } else {
    rotationTimer = setTimeout(typeNext, 1250);
  }
}

motionButton.hidden = false;
motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
motionSetting.addEventListener('change', ({ matches }) => { paused = matches; updateMotion(); });
updateMotion();

const categories = {
  todos: ['Destacados', '', ''],
  software: ['Software y producto', 'Aplicaciones web, servicios y productos con código o una demo que puedes probar.', 'Vue · Express · MySQL · Next.js · Cloudflare Workers'],
  ia: ['IA aplicada', 'Integración de modelos y experimentos de clasificación y aprendizaje por refuerzo.', 'APIs de modelos · Ollama · Python · scikit-learn'],
  datos: ['Algoritmos y datos', 'Búsqueda en grafos, análisis de errores y experimentos reproducibles.', 'Python · A* · NumPy · pandas · scikit-learn'],
  calidad: ['Calidad y seguridad', 'Permisos, recuperación ante fallos, pruebas de integración y experimentos reproducibles.', 'Docker Compose · GitHub Actions · Jest · Vitest · PHPUnit'],
};

const tabList = document.querySelector('#work-tabs');
const tabs = [...tabList.querySelectorAll('[role="tab"]')];
const projects = [...document.querySelectorAll('[data-domains]')];
const panel = document.querySelector('#work-panel');
const featuredProjects = document.querySelector('#featured-projects');
const labProjects = document.querySelector('#laboratorios');
const note = document.querySelector('#competency-note');
const noteTitle = document.querySelector('#competency-title');
const noteDescription = document.querySelector('#competency-description');
const noteStack = document.querySelector('#competency-stack');

function selectCategory(key, linkedProject) {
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
  featuredProjects.hidden = !featuredProjects.querySelector('.project:not([hidden])');
  labProjects.hidden = !labProjects.querySelector('.project:not([hidden])');
  labProjects.open = (key !== 'todos' && !labProjects.hidden) || labProjects.contains(linkedProject);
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
  if (project) {
    selectCategory('todos', project);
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

function wirePanelTabs(menu, onActivate) {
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
    onActivate?.(active.getAttribute('aria-controls'));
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
const mapNodes = [...document.querySelectorAll('[data-focus-node]')];
const focusTabs = document.querySelector('#focus-tabs');
wirePanelTabs(focusTabs, panelId => {
  for (const node of mapNodes) {
    node.classList.toggle('is-active', node.dataset.focusNode === panelId);
  }
});
const focusMap = document.querySelector('.focus-figure');
focusMap.classList.add('is-enhanced');
focusMap.addEventListener('click', event => {
  const node = event.target.closest('[data-focus-node]');
  if (!node) return;
  const tab = document.getElementById(node.dataset.focusNode + '-tab');
  tab.click();
  tab.focus({ preventScroll: true });
});
wirePanelTabs(document.querySelector('#bio-tabs'));

function openLinkedResults() {
  const results = document.querySelector('#resultados-laboratorios');
  if (location.hash === '#' + results.id) {
    results.open = true;
    requestAnimationFrame(() => results.scrollIntoView());
  }
}
openLinkedResults();
window.addEventListener('hashchange', openLinkedResults);
