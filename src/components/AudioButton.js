import React, { useRef, useState, useEffect } from "react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";

export default function AudioButton({ pokemon }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);

  useEffect(() => {
    if (!pokemon || !pokemon.name) return;

    // Use audio
    const url = `/cries/pokemon/latest/${pokemon.id}.ogg`;
    setAudioUrl(url);
  }, [pokemon]);

  const toggleAudio = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    } else {
      audioRef.current.src = audioUrl;
      audioRef.current.playbackRate = 0.8; //Slowdown the cry
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.error("Audio play failed:", err));

      audioRef.current.onended = () => setIsPlaying(false);
    }
  };

  if (!pokemon) return null;

  return (
    <div className="flex justify-end w-full mt-4">
      <button
        onClick={toggleAudio}
        className={`p-2 rounded-full transition-transform transform hover:scale-110 ${
          isPlaying ? "text-green-500" : "text-gray-400"
        }`}
      >
        {isPlaying ? <FaVolumeUp size={24} /> : <FaVolumeMute size={24} />}
      </button>
      <audio ref={audioRef} preload="auto" />
    </div>
  );
}
