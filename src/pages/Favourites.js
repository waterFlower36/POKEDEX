import React, { useState, useEffect } from "react";
import PokemonCard from "../components/PokemonCard";
import Header from "../components/Header";
import { FaHeartBroken } from "react-icons/fa"; 

export default function Favourites() {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(favs);
  }, []);

  return (
    <>
      <Header title={"❤️ Favourites"} />
      <div className="min-h-screen bg-gradient-to-br from-pink-100 via-yellow-100 to-purple-200 
                      px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Page Title */}
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-center mb-8 
                       text-transparent bg-clip-text 
                       bg-gradient-to-r from-pink-500 to-red-500 
                       drop-shadow-lg">
          My Favourite Pokémons
        </h2>

        {/* Favourites Grid */}
        {favourites.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 
                          gap-6 place-items-center">
            {favourites.map((p) => (
              <PokemonCard key={p.id} pokemon={p} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-600 px-4 text-center">
            <FaHeartBroken size={60} className="text-red-400 animate-bounce mb-4" />
            <p className="text-base sm:text-lg lg:text-xl font-medium">
              No favourites yet! Start adding some Pokémon ❤️
            </p>
          </div>
        )}
      </div>
    </>
  );
}
