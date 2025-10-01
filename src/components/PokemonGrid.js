import React, { useState, useEffect, useRef } from "react";
import { fetchPokemonBatch } from "../apiComponents/api";
import PokemonCard from "./PokemonCard";

export default function PokemonGrid() {
  const [pokemonList, setPokemonList] = useState([]);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const loader = useRef();

  const loadPokemons = async () => {
    try {
      const newPokemons = await fetchPokemonBatch(25, offset);

      if (newPokemons.length === 0) {
        setHasMore(false);
        return;
      }

      setPokemonList((prev) => [...prev, ...newPokemons]);
    } catch (error) {
      console.error("Error loading Pokémon:", error);
    }
  };

  // Load when offset changes
  useEffect(() => {
    loadPokemons();
  }, [offset]);

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore) {
          setOffset((prev) => prev + 25); // update offset
        }
      },
      { threshold: 0.5 }
    );

    if (loader.current) observer.observe(loader.current);
    return () => observer.disconnect();
  }, [hasMore]);

  return (
    <>
      {/* Responsive Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
        {pokemonList.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>

      {/* Loader */}
      {hasMore && (
        <div ref={loader} className="h-20 flex justify-center items-center mt-4">
          <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></span>
        </div>
      )}
    </>
  );
}
