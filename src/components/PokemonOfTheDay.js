import React, { useEffect, useState } from "react";
import { fetchPokemon } from "../apiComponents/api";
import PokemonCard from "./PokemonCard";
import quotesData from "../data/pokemonQuotes.json";

export default function PokemonOfTheDay() {
  const [pokemon, setPokemon] = useState(null);
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const today = new Date().toDateString();
    const saved = JSON.parse(localStorage.getItem("pokemonOfDay"));

    if (saved && saved.date === today) {
      setPokemon(saved.data);
      setQuote(saved.quote);
    } else {
      const randomId = Math.floor(Math.random() * 1302) + 1;

      fetchPokemon(randomId)
        .then((data) => {
          setPokemon(data);

          const dailyQuote =
            quotesData[data.id.toString()]?.lesson ||
            "Be the very best, like no one ever was 🌟";

          setQuote(dailyQuote);

          localStorage.setItem(
            "pokemonOfDay",
            JSON.stringify({ date: today, data, quote: dailyQuote })
          );
        })
        .catch((err) => console.error("Error fetching Pokémon:", err));
    }
  }, []);

  if (!pokemon)
    return <p className="text-center mt-6 text-base sm:text-lg">Loading Pokémon of the Day...</p>;

  return (
    <div className="mt-5 mb-16 flex flex-col items-center relative px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-6 sm:mb-8 text-indigo-800 text-center">
        Pokémon of the Day ✨
      </h2>

      {/* Aura Glow */}
      <div className="absolute inset-0 flex justify-center -z-10">
        <div
          className="w-48 sm:w-64 md:w-80 h-48 sm:h-64 md:h-80 
                     bg-gradient-to-r from-pink-400 via-yellow-300 to-indigo-400
                     rounded-full blur-2xl sm:blur-3xl opacity-50 animate-pulse"
        ></div>
      </div>

      {/* Pokémon Card */}
      <div className="flex justify-center w-full">
        <PokemonCard pokemon={pokemon} />
      </div>

      {/* Life Quote */}
      <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl italic text-gray-700 text-center max-w-xs sm:max-w-md lg:max-w-lg">
        {quote}
      </p>
    </div>
  );
}
