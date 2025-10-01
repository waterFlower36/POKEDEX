const BASE_URL = "https://pokeapi.co/api/v2";

// Fetch Pokemon by id/name
export const fetchPokemon = async (idOrName) => {
  const res = await fetch(`${BASE_URL}/pokemon/${idOrName}`);
  if (!res.ok) throw new Error("Pokémon not found");
  return res.json();
};

// Fetch species info
export const fetchPokemonSpecies = async (id) => {
  const res = await fetch(`${BASE_URL}/pokemon-species/${id}`);
  if (!res.ok) throw new Error("Species not found");
  return res.json();
};

// Fetch evolution chain
export const fetchEvolutionChain = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Evolution chain not found");
  return res.json();
};

// Fetch list of Pokemon (lazy loading)
export const fetchPokemonBatch = async (limit = 25, offset = 0) => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!res.ok) throw new Error("Failed to fetch Pokémon list");

  const data = await res.json();

  // Fetch details for each Pokémon in parallel
  const details = await Promise.all(
    data.results.map(async (p) => {
      const detailRes = await fetch(p.url);
      if (!detailRes.ok) throw new Error("Failed to fetch Pokémon details");
      return detailRes.json();
    })
  );

  return details;
};

// Fetch all Pokemon names + IDs
export const fetchAllPokemonNames = async (limit = 10000) => {
  const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch Pokémon names");

  const data = await res.json();

  // Extract name, id  from results
  return data.results.map((p) => {
    const id = p.url.split("/").filter(Boolean).pop(); 
    return { name: p.name, id: Number(id) };
  });
};

