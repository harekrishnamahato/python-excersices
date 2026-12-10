const form = document.querySelector('form');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const query = document.querySelector('#query').value.trim();
  const status = document.querySelector('#status');
  status.textContent = 'Searching...';
  try {
    const response = await fetch('https://api.tvmaze.com/search/shows?q=' + encodeURIComponent(query));
    if (!response.ok) throw new Error('Search failed');
    const data = await response.json();
    console.log(data);
    status.textContent = 'Results are in the console.';
  } catch {
    status.textContent = 'Search failed. Please try again.';
  }
});
