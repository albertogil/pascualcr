const filters = document.querySelector('.filters');
const sections = document.querySelectorAll('.catalog section');
filters.hidden = false;
filters.addEventListener('click', event => {
  const active = event.target.closest('button');
  if (!active) return;
  const filter = active.dataset.filter;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', button === active);
  }
  for (const section of sections) {
    const showGroup = filter === 'all' || section.dataset.group === filter;
    for (const item of section.querySelectorAll('article')) {
      item.hidden = !showGroup && !item.dataset.tags?.split(' ').includes(filter);
    }
    section.hidden = !showGroup && !section.querySelector('article:not([hidden])');
  }
});
