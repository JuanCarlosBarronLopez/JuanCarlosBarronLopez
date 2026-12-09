const filters = document.querySelector('#project-filters');

if (filters) {
  const controls = [...filters.querySelectorAll('button[data-filter]')];
  const projects = [...document.querySelectorAll('.project[data-domain]')];
  const featured = document.querySelector('#featured-projects');
  const labs = document.querySelector('#laboratorios');
  const announce = document.querySelector('#filter-status');
  const english = document.documentElement.lang === 'en';
  const hashes = { software: 'software', ai: 'filtro-ia', systems: 'calidad', research: 'datos', all: 'proyectos' };

  function show(category, writeHash = false, linkedProject = null) {
    let shown = 0;
    for (const project of projects) {
      project.hidden = category !== 'all' && category !== project.dataset.domain;
      if (!project.hidden && (category !== 'all' || featured.contains(project))) shown++;
    }
    featured.hidden = !featured.querySelector('.project:not([hidden])');
    labs.hidden = !labs.querySelector('.project:not([hidden])');
    labs.open = (category !== 'all' && !labs.hidden) || labs.contains(linkedProject);
    for (const button of controls) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === category));
    }
    announce.textContent = english ? `${shown} projects shown` : `${shown} proyectos visibles`;
    if (writeHash) history.replaceState(null, '', `#${hashes[category]}`);
  }

  function readHash() {
    const hash = location.hash.slice(1);
    const category = Object.keys(hashes).find(key => hashes[key] === hash);
    if (category) {
      show(category);
      if (category !== 'all') requestAnimationFrame(() => filters.scrollIntoView({ block: 'center' }));
    }
    const project = projects.find(item => item.id === hash);
    if (project) {
      show('all', false, project);
      requestAnimationFrame(() => project.scrollIntoView());
    }
  }

  filters.hidden = false;
  show('all');
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (button) show(button.dataset.filter, true);
  });
  readHash();
  window.addEventListener('hashchange', readHash);
}
