document.getElementById('year').textContent = new Date().getFullYear();

const playButton = document.getElementById('play-button');
playButton.addEventListener('click', () => {
  const playful = document.body.classList.toggle('play-mode');
  playButton.setAttribute('aria-pressed', String(playful));
  playButton.querySelector('span').textContent = playful ? 'Calm' : 'Play';
});

const graph = document.getElementById('contribution-graph');
const summary = document.getElementById('contribution-summary');

function renderGraph(days) {
  const cells = days.slice(-364);
  const fragment = document.createDocumentFragment();

  cells.forEach((day) => {
    const cell = document.createElement('span');
    const count = Number(day.count) || 0;
    const level = count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 10 ? 3 : 4;
    cell.className = 'graph-cell level-' + level;
    cell.title = day.date + ': ' + count + ' contribution' + (count === 1 ? '' : 's');
    fragment.appendChild(cell);
  });

  graph.replaceChildren(fragment);
  graph.setAttribute('aria-label', 'GitHub contribution activity for the past ' + cells.length + ' days');
  const total = cells.reduce((sum, day) => sum + (Number(day.count) || 0), 0);
  summary.textContent = total.toLocaleString() + ' contributions in the last year';
}

fetch('https://github-contributions-api.jogruber.de/v4/saksham-rathore?y=last')
  .then((response) => {
    if (!response.ok) throw new Error('GitHub activity unavailable');
    return response.json();
  })
  .then((data) => {
    if (!Array.isArray(data.contributions) || !data.contributions.length) throw new Error('GitHub activity unavailable');
    renderGraph(data.contributions);
  })
  .catch(() => {
    graph.setAttribute('aria-label', 'GitHub activity could not be loaded');
    const link = document.createElement('a');
    link.className = 'graph-fallback';
    link.href = 'https://github.com/saksham-rathore';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Activity is taking a break. See my contributions on GitHub ↗';
    graph.replaceChildren(link);
    summary.textContent = 'Live graph unavailable';
  });
