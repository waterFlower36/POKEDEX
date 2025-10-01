import React from "react";
import Header from "../components/Header";
import PokemonOfTheDay from "../components/PokemonOfTheDay";
import PokemonGrid from "../components/PokemonGrid";

const Home = () => {
  return (
    <>
      <Header title="POKEDEX" />
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        {/* Pokémon of the Day */}
        <PokemonOfTheDay />

        {/* Section Heading */}
        <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mt-8 mb-6 text-gray-800">
          Pokémon Grid
        </h2>

        {/* Grid Section */}
        <div className="w-full">
          <PokemonGrid />
        </div>
      </div>
    </>
  );
};

export default Home;
