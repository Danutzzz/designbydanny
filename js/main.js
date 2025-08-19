var elem = document.querySelector('.carousel-container');
var flkty = new Flickity(elem, {
  cellAlign: 'center',
  contain: true,
  draggable: true,
  prevNextButtons: false,
  pageDots: false,
  wrapAround: true,
});