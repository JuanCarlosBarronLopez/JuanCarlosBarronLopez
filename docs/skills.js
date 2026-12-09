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
    const catalog = skillFilters.closest('.stack-catalog');
    if (catalog && (location.hash === '#explorador' || location.hash.startsWith('#area-'))) {
      catalog.open = true;
    }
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
