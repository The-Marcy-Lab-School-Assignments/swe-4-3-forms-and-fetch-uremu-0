import { getRandomPokemon, postDiscoveredPokemon } from './fetch-helpers.js';
import { renderPokemon, renderError, renderSuccess } from './dom-helpers.js';

const discoverButton = document.querySelector('#discover-button');
const form = document.querySelector('#capture-form');

const clearMessages = () => {
  renderError('');
  renderSuccess('');
};

// Step 1D: getAndRenderPokemon
const getAndRenderPokemon = async () => {
  const { data, error } = await getRandomPokemon();

  if (error) {
    renderSuccess('');
    renderError(error.message);
    return;
  }

  renderPokemon(data);
  renderError('');
  renderSuccess(`${data.name} was discovered!`);

  // Optional: pre-fill the capture form with the discovered Pokémon
  form.elements.name.value = data.name;
  form.elements.types.value = data.types;
  form.elements.isFavorite.checked = false;
};

// Discover on page load
getAndRenderPokemon();

// Discover on button click
discoverButton.addEventListener('click', () => {
  clearMessages();
  getAndRenderPokemon();
});

// Step 2C: Handle form submission
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessages();

  const formValues = {
    name: form.elements.name.value.trim(),
    types: form.elements.types.value.trim(),
    isFavorite: Boolean(form.elements.isFavorite.checked),
  };

  const { error } = await postDiscoveredPokemon(formValues);

  if (error) {
    renderSuccess('');
    renderError('Error: unable to capture Pokémon. Please try again later');
    return;
  }

  renderError('');
  renderSuccess(`${formValues.name} has been captured!`);
  form.reset();
});
