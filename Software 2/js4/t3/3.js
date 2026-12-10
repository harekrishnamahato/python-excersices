'use strict';
const names = ['John', 'Paul', 'Jones'];
let items = '';
for (const name of names) {
  items += '<li>' + name + '</li>';
}
document.querySelector('#target').innerHTML = items;
