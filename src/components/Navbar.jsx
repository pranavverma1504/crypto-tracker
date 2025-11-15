import React from 'react';
import { FaHeart } from 'react-icons/fa';

const Navbar = ({ onSearchChange, favoritesCount, toggleViewFavorites, showFavorites }) => {
  return (
    <nav className="h-[10vh] w-full flex justify-between items-center bg-black px-6 text-white sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <h1 className="text-2xl font-bold">Crypto Tracker</h1>

      {/* Search bar + favorites */}
      <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search coin..."
          onChange={(e) => onSearchChange(e.target.value)}
          className="px-3 py-1 rounded-md w-[20vw] bg-gray-800 text-white outline-none border border-gray-700 focus:border-blue-500"
        />

        {/* ❤️ Favorites Toggle */}
        <div
          className="relative flex items-center cursor-pointer"
          onClick={toggleViewFavorites}
        >
          <FaHeart
            className={`text-2xl transition-all duration-200 ${
              showFavorites ? 'text-red-500 scale-110' : 'text-gray-400 hover:text-red-400'
            }`}
          />
          {favoritesCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-xs px-1.5 rounded-full">
              {favoritesCount}
            </span>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
