import React, { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaFire, FaTint, FaLeaf, FaBolt, FaSnowflake, FaFistRaised, FaSkull,
  FaMountain, FaFeatherAlt, FaBrain, FaBug, FaGem, FaGhost, FaDragon,
  FaMoon, FaCog, FaStar, FaRegCircle, FaVolumeUp, FaVolumeMute
} from "react-icons/fa";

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
  fire: <FaFire />,
  water: <FaTint />,
  grass: <FaLeaf />,
  electric: <FaBolt />,
  ice: <FaSnowflake />,
  fighting: <FaFistRaised />,
  poison: <FaSkull />,
  ground: <FaMountain />,
  flying: <FaFeatherAlt />,
  psychic: <FaBrain />,
  bug: <FaBug />,
  rock: <FaGem />,
  ghost: <FaGhost />,
  dragon: <FaDragon />,
  dark: <FaMoon />,
  steel: <FaCog />,
  fairy: <FaStar />,
  normal: <FaRegCircle />,
};

export default function PokemonCard({ pokemon }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  useEffect(() => {
    if (!pokemon || !pokemon.id) return;
    setAudioUrl(`/cries/pokemon/latest/${pokemon.id}.ogg`);
  }, [pokemon]);

  const handleAudioToggle = (e) => {
    e.stopPropagation(); // prevent triggering card navigation
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      audioRef.current.src = audioUrl;
      audioRef.current.loop = true;
      audioRef.current.playbackRate = 0.8;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.error("Audio play failed:", err));
    }
  };

  return (
    <div
      className={`relative bg-gradient-to-tl from-indigo-200 via-yellow-100 to-pink-200 
                  rounded-3xl shadow-xl transform transition-all duration-300 p-6 
                  flex flex-col items-center group max-w-xs border-4 border-white/70 
                  backdrop-blur-md cursor-pointer
                  ${isPlaying ? "animate-pulse scale-105 shadow-2xl" : "hover:-translate-y-2 hover:shadow-2xl"}`}
    >
      {/* Audio element */}
      <audio ref={audioRef} preload="auto" />

      {/*Speaker Button */}
      <button
        onClick={handleAudioToggle}
        className="absolute top-4 right-4 text-2xl p-2 rounded-full bg-white/80 
                   hover:bg-white shadow-md z-10"
      >
        {isPlaying ?  <FaVolumeUp className="text-green-600" /> : <FaVolumeMute className="text-red-500" />}
      </button>

      {/* Card content navigates to details */}
      <Link
        to={`/details/${pokemon.id}`}
        className="flex flex-col items-center w-full"
      >
        {/* Pokémon Image */}
        <div className="relative">
          <img
            src={
              pokemon?.sprites?.other?.["official-artwork"]?.front_default ||
              pokemon?.sprites?.other?.["dream_world"]?.front_default ||
              pokemon?.sprites?.front_default
            }
            alt={pokemon?.name}
            className="w-44 h-44 object-contain transition-transform duration-300 drop-shadow-2xl
                       group-hover:scale-110 group-hover:rotate-3"
            loading="lazy"
          />
          {isPlaying && <span className="absolute -top-4 -left-4 text-4xl animate-spin">🎵</span>}
        </div>

        {/* Pokémon Name */}
        <h2
          className="capitalize font-extrabold text-3xl mt-5 
                     text-indigo-800 group-hover:text-pink-600 tracking-wide
                     drop-shadow-sm"
        >
          {pokemon?.name}
        </h2>

        {/* Type Badges */}
        <div className="flex gap-3 mt-4 flex-wrap justify-center">
          {pokemon?.types?.map((t) => (
            <span
              key={t.type.name}
              className={`px-4 py-2 rounded-full text-lg shadow-md flex items-center justify-center
                          group-hover:scale-110 transition-transform duration-200
                          bg-gradient-to-r ${
                            typeColors[t.type.name] ||
                            "from-gray-300 to-gray-500 text-gray-900"
                          }`}
            >
              {typeIcons[t.type.name] || "?"}
            </span>
          ))}
        </div>
      </Link>
    </div>
  );
}
