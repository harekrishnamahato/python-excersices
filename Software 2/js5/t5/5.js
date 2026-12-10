async function getJoke() {
  try {
    const response = await fetch('https://api.chucknorris.io/jokes/random');
    if (!response.ok) throw new Error('Request failed');
    const joke = await response.json();
    console.log(joke.value);
  } catch {
    document.querySelector('#status').textContent = 'Could not load a joke.';
  }
}
getJoke();
