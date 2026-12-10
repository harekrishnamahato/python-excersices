const form = document.querySelector('form');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const query = document.querySelector('#query').value.trim();
  const status = document.querySelector('#status');
  status.textContent = 'Searching...';
  const results = document.querySelector('#results');
  results.innerHTML = '';
  try {
    const response = await fetch('https://api.tvmaze.com/search/shows?q=' + encodeURIComponent(query));
    if (!response.ok) throw new Error('Search failed');
    const data = await response.json();
    status.textContent = data.length ? '' : 'No series found.';
    for (const {show} of data) {
      const card = document.createElement('article');
      const title = document.createElement('h2');
      title.textContent = show.name;
      const link = document.createElement('a');
      link.href = show.url;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Details for ' + show.name;
      card.append(title, link);
      const image = document.createElement('img');
      image.src = show.image?.medium ? show.image.medium : 'https://placehold.co/210x295?text=Not%20Found';
      image.alt = show.name;
      card.appendChild(image);
      const summary = document.createElement('div');
      const page = new DOMParser().parseFromString(show.summary || '', 'text/html');
      summary.textContent = page.body.textContent || 'No summary available.';
      card.appendChild(summary);
      results.appendChild(card);
    }
  } catch {
    status.textContent = 'Search failed. Please try again.';
  }
});
