const count = Number(prompt('How many candidates?'));
const candidates = [];
for (let i = 1; i <= count; i++) {
  const name = prompt('Name for candidate ' + i);
  if (name && name.trim()) candidates.push({name: name.trim(), votes: 0});
}
const voters = Number(prompt('How many voters?'));
let empty = 0;
for (let i = 1; i <= voters; i++) {
  const vote = (prompt('Voter ' + i + ': enter a candidate name or leave blank') || '').trim();
  const candidate = candidates.find(person => person.name.toLowerCase() === vote.toLowerCase());
  if (candidate) candidate.votes++;
  else if (!vote) empty++;
  else console.log('Unknown candidate: ' + vote);
}
candidates.sort((a, b) => b.votes - a.votes);
if (candidates.length && candidates[0].votes > 0) {
  const best = candidates[0].votes;
  const winners = candidates.filter(person => person.votes === best);
  if (winners.length === 1) console.log('The winner is ' + winners[0].name + ' with ' + best + ' votes.');
  else console.log('Tie: ' + winners.map(person => person.name).join(', '));
} else {
  console.log('No candidate received a vote.');
}
console.log('Results:');
for (const person of candidates) console.log(person.name + ': ' + person.votes + ' votes');
console.log('Empty votes: ' + empty);
