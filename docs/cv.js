const printButton = document.querySelector('[data-print-cv]');
printButton.addEventListener('click', () => window.print());
printButton.hidden = false;

const variant = document.querySelector('[data-cv-variant]');
variant.hidden = false;

if (new URLSearchParams(location.search).get('enfoque') === 'software') {
  for (const element of document.querySelectorAll('[data-cv-software-copy]')) {
    element.textContent = element.dataset.cvSoftwareCopy;
  }
  const projects = [...document.querySelectorAll('[data-cv-rank]')];
  projects.sort((first, second) => Number(first.dataset.cvRank) - Number(second.dataset.cvRank));
  document.querySelector('.cv-projects').append(...projects);
  variant.href = './';
  variant.textContent = variant.dataset.cvDefault;
  const language = document.querySelector('.topbar .language');
  const alternate = new URL(language.href);
  alternate.searchParams.set('enfoque', 'software');
  language.href = alternate.href;
}
