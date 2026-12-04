// Seitenlogik: benutzt die Komponente nur, kennt ihre Interna aber nicht.
let counter = 1;

document.querySelector('#add').addEventListener('click', () => {
  const card = document.createElement('profile-card');
  card.setAttribute('name', "Hannes Schönböck");
  card.setAttribute('role', `Prof`);
  card.textContent ="Professur für Webentwicklung";
  document.querySelector('#team').append(card);
});
