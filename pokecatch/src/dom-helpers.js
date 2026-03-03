
const discoveredListEl = document.querySelector('#discovered-list');
const errorEl = document.querySelector('#error');
const successEl = document.querySelector('#success');

const capitalize = (str) => {
  if (!str) return '';
  return str[0].toUpperCase() + str.slice(1);
};

// Step 1C: renderPokemon
export const renderPokemon = (pokemonObj) => {
  const li = document.createElement('li');

  const img = document.createElement('img');
  img.src = pokemonObj.sprite;
  img.alt = pokemonObj.name;

  const nameEl = document.createElement('h3');
  nameEl.textContent = capitalize(pokemonObj.name);

  const typesEl = document.createElement('p');
  typesEl.textContent = pokemonObj.types;

  li.appendChild(img);
  li.appendChild(nameEl);
  li.appendChild(typesEl);

  discoveredListEl.appendChild(li);
};

// Step 1C: renderError
export const renderError = (msg) => {
  errorEl.textContent = msg;
};

// Step 1C: renderSuccess
export const renderSuccess = (msg) => {
  successEl.textContent = msg;
};