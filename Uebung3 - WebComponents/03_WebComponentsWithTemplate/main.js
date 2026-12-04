// Seitenlogik: benutzt die Komponente nur, kennt ihre Interna aber nicht.
let counter = 1;

document.getElementById('add').addEventListener('click', () => {
  const card = document.createElement('profile-card');
  card.setAttribute('name', "Hannes Schönböck");
  card.setAttribute('role', "Professer an der UAP");
  card.innerHTML=`<p>Dies ist ein Beispieltext, der in der Karte angezeigt wird.</p>`;
  document.querySelector('#team').append(card);
});
