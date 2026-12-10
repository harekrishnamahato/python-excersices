const name = prompt('Student name');
const draw = Math.floor(Math.random() * 4) + 1;
let house;
if (draw === 1) house = 'Gryffindor';
else if (draw === 2) house = 'Slytherin';
else if (draw === 3) house = 'Hufflepuff';
else house = 'Ravenclaw';
if (name) document.querySelector('#result').textContent = name + ', you are ' + house + '.';
