import React, { useState } from "react";
import { X } from "react-feather"; 

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSearch(query.toLowerCase());
  };

  const handleClear = () => {
    setQuery("");
    onSearch(""); 
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 justify-center my-6 
                 bg-white/70 backdrop-blur-md p-3 rounded-xl shadow-md 
                 border border-pink-200 w-full max-w-3xl mx-auto"
    >
      {/* Input field */}
      <div className="relative flex-1">
        <input
          type="text"
          placeholder="Search by name or ID..."
          aria-label="Search Pokémon"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border border-gray-300 
                     focus:ring-2 focus:ring-pink-400 focus:border-pink-400 
                     outline-none transition-all"
        />

        {/* Clear button (appears when typing) */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 
                       text-gray-400 hover:text-red-500 transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Search button */}
      <button
        type="submit"
        disabled={!query.trim()}
        className="px-6 py-2 bg-gradient-to-r from-pink-500 to-red-500 
                   text-white rounded-lg hover:scale-105 
                   disabled:opacity-50 disabled:cursor-not-allowed 
                   transition-transform w-full sm:w-auto"
      >
        Search
      </button>
    </form>
  );
}
