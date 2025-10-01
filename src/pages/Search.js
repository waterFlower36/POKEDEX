import React, { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import PokemonDetails from "../components/PokemonDetails";
import Header from "../components/Header";
import { fetchAllPokemonNames } from "../apiComponents/api";
import { FaArrowUp } from "react-icons/fa";

export default function Search() {
  const [pokemonId, setPokemonId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [pokemonList, setPokemonList] = useState([]);

  // Load all Pokémon names + IDs once
  useEffect(() => {
    const loadNames = async () => {
      try {
        const names = await fetchAllPokemonNames();
        setPokemonList(names);
      } catch (err) {
        setError("Failed to load Pokémon names");
      }
    };
    loadNames();
  }, []);

  const handleSearch = async (query) => {
    setError("");
    setLoading(true);

    const formattedQuery = query.toLowerCase().trim();

    //  If query is empty → clear results instead of error
    if (!formattedQuery) {
      setPokemonId(null);
      setLoading(false);
      return;
    }

    // Check if query is ID or name
    const found =
      pokemonList.find(
        (p) => p.name === formattedQuery || String(p.id) === formattedQuery
      ) || null;

    if (found) {
      setPokemonId(found.id); // pass ID to PokemonDetails
    } else {
      setPokemonId(null);
      setError("No Pokémon found. Please check spelling or try another ID!");
    }

    setLoading(false);
  };

  return (
    <>
      <Header title="Pokémon Search" />
      <div className="flex flex-col items-center min-h-screen 
                      bg-gradient-to-br from-purple-200 via-pink-100 to-yellow-100
                      px-4 sm:px-6 lg:px-8 py-8">
        
        {/*  Search Bar */}
        <div className="w-full max-w-md sm:max-w-lg lg:max-w-2xl">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/*  Loading */}
        {loading && (
          <p className="text-blue-600 mt-6 animate-pulse text-base sm:text-lg">
            🔍 Searching...
          </p>
        )}

        {/*  Error */}
        {error && (
          <div className="mt-6 bg-red-100 text-red-600 px-4 py-3 rounded-lg shadow 
                          text-sm sm:text-base lg:text-lg max-w-md text-center">
            {error}
          </div>
        )}

        {/* ℹ Initial message */}
        {!pokemonId && !error && !loading && (
          <div className="mt-8 flex items-center gap-2 text-gray-600 italic
                          text-sm sm:text-base lg:text-lg text-center">
            <FaArrowUp className="text-pink-500 w-5 h-5 sm:w-6 sm:h-6" />
            <span>Start by searching a Pokémon above</span>
          </div>
        )}

        {/*  Pokémon Details */}
        {pokemonId && !loading && (
          <div className="mt-10 w-full max-w-2xl">
            <PokemonDetails id={pokemonId} />
          </div>
        )}
      </div>
    </>
  );
}
