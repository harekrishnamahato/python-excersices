const form = document.querySelector('form');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const query = document.querySelector('#query').value.trim();
  const status = document.querySelector('#status');
  status.textContent = 'Searching...';
  const results = document.querySelector('#results');
  results.innerHTML = '';
  try {
    const response = await fetch('https://api.chucknorris.io/jokes/search?query=' + encodeURIComponent(query));
    if (!response.ok) throw new Error('Search failed');
    const data = await response.json();
    status.textContent = data.result.length ? '' : 'No jokes found.';
    for (const joke of data.result) {
      const article = document.createElement('article');
      const paragraph = document.createElement('p');
      paragraph.textContent = joke.value;
      article.appendChild(paragraph);
      results.appendChild(article);
    }
  } catch {
    status.textContent = 'Search failed. Please try again.';
  }
});
