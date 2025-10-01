import React, { useEffect, useState } from "react";
import { FaHeart, FaRegHeart } from "react-icons/fa";

export default function FavouriteButton({ pokemon }) {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(favs);
  }, []);

  const toggleFavourite = () => {
    let updated = [...favourites];
    if (favourites.some((p) => p.id === pokemon.id)) {
      updated = favourites.filter((p) => p.id !== pokemon.id);
    } else {
      updated.push(pokemon);
    }
    setFavourites(updated);
    localStorage.setItem("favourites", JSON.stringify(updated));
  };

  const isFavourite = favourites.some((p) => p.id === pokemon.id);

  return (
    <div className="flex justify-end w-full">
  <button
    onClick={toggleFavourite}
    className={`mt-4 p-2 rounded-full transition-transform transform hover:scale-110 ${
      isFavourite ? "text-red-500" : "text-gray-400"
    }`}
  >
    {isFavourite ? (
      <FaHeart size={28} />
    ) : (
      <FaRegHeart size={28} />
    )}
  </button>
</div>

  );
}
