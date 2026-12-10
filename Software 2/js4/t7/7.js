const trigger = document.querySelector('#trigger');
const picture = document.querySelector('#target');
trigger.addEventListener('mouseenter', () => {
  picture.src = 'img/picB.jpg';
});
trigger.addEventListener('mouseleave', () => {
  picture.src = 'img/picA.jpg';
});
