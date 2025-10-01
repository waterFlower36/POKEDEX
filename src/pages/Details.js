import React from "react";
import { useParams } from "react-router-dom";
import PokemonDetails from "../components/PokemonDetails";

export default function Details() {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-200 p-4 flex justify-center">
      <div className="w-full max-w-5xl">
        <PokemonDetails id={id} />
      </div>
    </div>
  );
}
