import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; 
import {
  fetchPokemon,
  fetchPokemonSpecies,
  fetchEvolutionChain,
} from "../apiComponents/api";
import {
  FaFire, FaTint, FaLeaf, FaBolt, FaSnowflake, FaFistRaised, FaSkull,
  FaMountain, FaFeatherAlt, FaBrain, FaBug, FaGem, FaGhost, FaDragon,
  FaMoon, FaCog, FaStar, FaRegCircle,
} from "react-icons/fa";
import FavouriteButton from "./FavouriteButton";
import AudioButton from "./AudioButton";

const typeColors = {
  fire: "from-orange-400 to-red-500 text-white",
  water: "from-blue-400 to-blue-600 text-white",
  grass: "from-green-400 to-green-600 text-white",
  electric: "from-yellow-300 to-yellow-500 text-gray-900",
  ice: "from-cyan-200 to-cyan-400 text-gray-900",
  fighting: "from-red-700 to-orange-700 text-white",
  poison: "from-purple-500 to-purple-700 text-white",
  ground: "from-yellow-600 to-yellow-800 text-white",
  flying: "from-indigo-300 to-indigo-500 text-gray-900",
  psychic: "from-pink-400 to-pink-600 text-white",
  bug: "from-lime-400 to-lime-600 text-gray-900",
  rock: "from-yellow-700 to-yellow-900 text-white",
  ghost: "from-purple-700 to-purple-900 text-white",
  dragon: "from-indigo-600 to-indigo-900 text-white",
  dark: "from-gray-700 to-gray-900 text-white",
  steel: "from-gray-400 to-gray-600 text-gray-900",
  fairy: "from-pink-300 to-pink-500 text-gray-900",
  normal: "from-gray-200 to-gray-400 text-gray-900",
};

const typeIcons = {
  fire: <FaFire />, water: <FaTint />, grass: <FaLeaf />, electric: <FaBolt />,
  ice: <FaSnowflake />, fighting: <FaFistRaised />, poison: <FaSkull />,
  ground: <FaMountain />, flying: <FaFeatherAlt />, psychic: <FaBrain />,
  bug: <FaBug />, rock: <FaGem />, ghost: <FaGhost />, dragon: <FaDragon />,
  dark: <FaMoon />, steel: <FaCog />, fairy: <FaStar />, normal: <FaRegCircle />,
};

export default function PokemonDetails({ id }) {
  const [pokemon, setPokemon] = useState(null);
  const [description, setDescription] = useState("");
  const [evolutions, setEvolutions] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchPokemon(id);
        setPokemon(data);

        const species = await fetchPokemonSpecies(id);
        const flavor = species.flavor_text_entries.find(
          (e) => e.language.name === "en"
        );
        setDescription(flavor ? flavor.flavor_text.replace(/\n|\f/g, " ") : "");

        const evoChainData = await fetchEvolutionChain(species.evolution_chain.url);

        const parseChain = async (chain) => {
          const evoList = [];
          const addEvo = async (node) => {
            const evoData = await fetchPokemon(node.species.name);
            evoList.push({
              name: node.species.name,
              image:
                evoData.sprites.other["official-artwork"].front_default ||
                evoData.sprites.front_default,
              id: evoData.id,
              types: evoData.types.map((t) => t.type.name),
            });
            if (node.evolves_to.length > 0) {
              for (let next of node.evolves_to) {
                await addEvo(next);
              }
            }
          };
          await addEvo(chain);
          return evoList;
        };

        const fullEvoList = await parseChain(evoChainData.chain);
        setEvolutions(fullEvoList);
      } catch (error) {
        console.error("Error fetching Pokémon details:", error);
      }
    };

    loadData();
  }, [id]);

  if (!pokemon)
    return (
      <p className="text-center mt-6 text-lg sm:text-xl font-semibold animate-pulse">
        Loading Pokémon Details...
      </p>
    );

  return (
    <div className="max-w-4xl w-full mx-auto bg-white/80 backdrop-blur-md p-4 sm:p-6 md:p-8 rounded-2xl shadow-xl mt-6">

      {/* ← Back Link */}
      <div className="mb-4">
        <Link
          to="/"
          className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Pokémon Name & Image */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-6">
        <img
          src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
          alt={pokemon.name}
          className="w-40 sm:w-48 md:w-56 h-40 sm:h-48 md:h-56 object-contain drop-shadow-2xl mx-auto sm:mx-0"
        />
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold capitalize text-indigo-800">
            {pokemon.name}
          </h1>
          <p className="mt-2 text-gray-700 italic text-sm sm:text-base md:text-lg">
            {description}
          </p>
        </div>
      </div>

      {/* Types */}
      <div className="flex gap-2 sm:gap-3 flex-wrap justify-center mb-4">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className={`px-3 py-1 rounded-full text-sm sm:text-base md:text-lg font-semibold flex items-center gap-1 shadow-md bg-gradient-to-r ${typeColors[t.type.name] || "from-gray-300 to-gray-500 text-gray-900"}`}
          >
            {typeIcons[t.type.name] || "?"} <span className="capitalize">{t.type.name}</span>
          </span>
        ))}
      </div>

      {/* Abilities */}
      <div className="mb-4 text-center">
        <h2 className="text-lg sm:text-xl font-bold mb-2">Abilities:</h2>
        <div className="flex gap-2 sm:gap-3 flex-wrap justify-center">
          {pokemon.abilities.map((a) => (
            <span
              key={a.ability.name}
              className="px-2 sm:px-3 py-1 bg-yellow-200 rounded-full font-medium capitalize shadow-sm text-sm sm:text-base"
            >
              {a.ability.name}
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6">
        <h2 className="text-lg sm:text-xl font-bold mb-2 text-center">Stats:</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-4">
          {pokemon.stats.map((s) => (
            <div
              key={s.stat.name}
              className="bg-gray-100/80 p-2 sm:p-3 rounded-lg flex flex-col items-center shadow-sm"
            >
              <span className="font-semibold capitalize text-sm sm:text-base">{s.stat.name}</span>
              <span className="text-indigo-700 font-bold text-sm sm:text-base">{s.base_stat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Audio & Favourite Buttons */}
      <div className="flex gap-4 justify-center mb-6 flex-wrap">
        <AudioButton pokemon={pokemon} />
        <FavouriteButton pokemon={pokemon} />
      </div>

      {/* Evolution Chain */}
      {evolutions.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold mb-4 text-center">Evolution Chain</h2>
          <div className="flex items-center justify-center gap-3 sm:gap-6 flex-wrap">
            {evolutions.map((evo) => (
              <div
                key={evo.name}
                className="flex flex-col items-center bg-gray-100/70 p-2 sm:p-3 rounded-xl shadow-md w-24 sm:w-28 md:w-32"
              >
                <img
                  src={evo.image}
                  alt={evo.name}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-contain mb-1"
                />
                <div className="flex gap-1 flex-wrap justify-center mb-1">
                  {evo.types.map((t) => (
                    <span
                      key={t}
                      className={`px-1 sm:px-2 py-0.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-1 shadow-md bg-gradient-to-r ${typeColors[t] || "from-gray-300 to-gray-500 text-gray-900"}`}
                    >
                      {typeIcons[t] || "?"}
                    </span>
                  ))}
                </div>
                <span className="capitalize font-semibold text-xs sm:text-sm text-center">{evo.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
