const form = document.querySelector('#question');

form.addEventListener('submit', (event) => {
  event.preventDefault(); 

  // Grab the form data to process or send via fetch()
  const entry = new FormData(form);
  const way = entry.get('way');

  if (way === 'liveLocation') {
    window.location.href = 'location.html';
  } else if (way === 'city') {
    window.location.href = 'city.html';
  }
});
