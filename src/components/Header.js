import React, { useState } from "react";
import { GiPokecog } from "react-icons/gi";
import { FaBolt } from "react-icons/fa6";   
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi"; 

const Header = ({ title }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-red-600 via-yellow-400 to-blue-600 shadow-md p-4">
      <div className="flex justify-between items-center">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <GiPokecog className="text-white text-5xl drop-shadow-lg animate-spin-slow" />
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg tracking-widest">
            {title}
          </h1>
          <FaBolt className="text-yellow-300 text-3xl sm:text-4xl drop-shadow-md animate-pulse" />
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-white font-semibold">
          <Link className="hover:text-yellow-200 transition-transform transform hover:scale-110" to="/">Home</Link>
          <Link className="hover:text-yellow-200 transition-transform transform hover:scale-110" to="/favourites">Favourites</Link>
          <Link className="hover:text-yellow-200 transition-transform transform hover:scale-110" to="/search">Search</Link>
        </nav>

        {/* Hamburger Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none">
            {isOpen ? <HiX className="w-8 h-8" /> : <HiMenu className="w-8 h-8" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="flex flex-col mt-4 space-y-3 md:hidden text-white font-semibold text-lg">
          <Link
            to="/"
            className="hover:text-yellow-200 transition-transform transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/favourites"
            className="hover:text-yellow-200 transition-transform transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            Favourites
          </Link>
          <Link
            to="/search"
            className="hover:text-yellow-200 transition-transform transform hover:scale-105"
            onClick={() => setIsOpen(false)}
          >
            Search
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
