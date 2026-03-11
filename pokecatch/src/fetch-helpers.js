const POKE_API_BASE = 'https://pokeapi.co/api/v2/pokemon';

// Helper to generate random ID between 1–150 (inclusive)
const getRandomId = (min = 1, max = 150) => {
    return Math.floor(Math.random() * (max - min + 1)) + min;
};

// Step 1B: getRandomPokemon
export const getRandomPokemon = async () => {
    try {
        const id = getRandomId(1, 150);

        const response = await fetch(`${POKE_API_BASE}/${id}`);

        if (!response.ok) {
            throw new Error(`Fetch failed. Status: ${response.status}`);
        }

        const data = await response.json();

        const pokemonObj = {
            name: data.name,
            types: data.types.map((t) => t.type.name).join(', '),
            sprite: data.sprites?.front_default,
        };

        return { data: pokemonObj, error: null };
    } catch (error) {
        return { data: null, error };
    }
};


const FORMSPREE_URL = 'https://formspree.io/f/mgoljroe';

export const postDiscoveredPokemon = async (formData) => {
    try {
        const response = await fetch(FORMSPREE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify(formData),
        });

        if (!response.ok) {
            throw new Error(`Post failed. Status: ${response.status}`);
        }

        const data = await response.json();
        return { data, error: null };
    } catch (error) {
        return { data: null, error };
    }
};