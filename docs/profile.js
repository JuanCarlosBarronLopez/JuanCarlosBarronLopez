const filters = document.querySelector('#project-filters');

if (filters) {
  const controls = [...filters.querySelectorAll('button[data-filter]')];
  const projects = [...document.querySelectorAll('.project[data-domain]')];
  const grid = document.querySelector('.project-grid');
  const announce = document.querySelector('#filter-status');
  const english = document.documentElement.lang === 'en';
  const hashes = { software: 'software', ai: 'filtro-ia', systems: 'calidad', research: 'datos', all: 'proyectos' };

  function show(category, writeHash = false) {
    grid.dataset.filtered = String(category !== 'all');
    let shown = 0;
    for (const project of projects) {
      project.hidden = category !== 'all' && category !== project.dataset.domain;
      if (!project.hidden) shown++;
    }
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
    if (project?.hidden) {
      show('all');
      requestAnimationFrame(() => project.scrollIntoView());
    }
  }

  filters.hidden = false;
  filters.addEventListener('click', event => {
    const button = event.target.closest('button[data-filter]');
    if (button) show(button.dataset.filter, true);
  });
  readHash();
  window.addEventListener('hashchange', readHash);
}

const skillFilters = document.querySelector('#competency-filters');

if (skillFilters) {
  const groups = [...document.querySelectorAll('.skill-group')].map(element => ({
    element,
    initiallyOpen: element.open,
    title: element.querySelector('summary strong').textContent,
    rows: [...element.querySelectorAll('.skill-row')],
  }));
  const status = document.querySelector('#competency-count');
  const empty = document.querySelector('#competency-empty');
  const english = document.documentElement.lang === 'en';
  const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

  function filterSkills() {
    const { query, area, evidence, tier } = Object.fromEntries(new FormData(skillFilters));
    const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    const filtered = Boolean(terms.length || area || evidence || tier);
    let count = 0;
    for (const { element, initiallyOpen, title, rows } of groups) {
      const areaMatches = (!area || element.dataset.area === area) && (!tier || element.dataset.tier === tier);
      let visible = 0;
      for (const row of rows) {
        const searchable = normalize(`${title} ${row.textContent}`);
        const evidenceMatches = !evidence || row.dataset.evidence === evidence;
        row.hidden = !(areaMatches && evidenceMatches && terms.every(term => searchable.includes(term)));
        if (!row.hidden) visible++;
      }
      element.hidden = !visible;
      element.open = filtered ? visible > 0 : initiallyOpen || `#${element.id}` === location.hash;
      count += visible;
    }
    status.textContent = english
      ? `${count} ${count === 1 ? 'skill' : 'skills'}`
      : `${count} ${count === 1 ? 'competencia' : 'competencias'}`;
    empty.hidden = count > 0;
  }

  function openLinkedArea() {
    const group = groups.find(({ element }) => `#${element.id}` === location.hash);
    if (!group) return;
    if (group.element.hidden) {
      skillFilters.reset();
      filterSkills();
    }
    group.element.open = true;
  }

  skillFilters.hidden = false;
  status.hidden = false;
  skillFilters.addEventListener('input', filterSkills);
  skillFilters.addEventListener('submit', event => event.preventDefault());
  skillFilters.addEventListener('reset', () => requestAnimationFrame(filterSkills));
  window.addEventListener('hashchange', openLinkedArea);
  filterSkills();
  openLinkedArea();
}
