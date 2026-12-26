document.querySelectorAll('img').forEach((img) => {
  img.classList.add('img-fade');

  if (img.complete) {
    img.classList.add('is-loaded');
  } else {
    img.addEventListener('load', () => img.classList.add('is-loaded'));
    img.addEventListener('error', () => img.classList.add('is-loaded'));
  }
});