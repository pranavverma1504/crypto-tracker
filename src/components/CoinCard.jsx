import React from 'react';
import { FaHeart } from 'react-icons/fa';

const CoinCard = ({ id, name, symbol, price, change, image, isFavorite, toggleFavorite }) => {
  const isPositive = parseFloat(change) >= 0;

  return (
    <div
      className="relative w-[260px] h-[200px] bg-[#121212] rounded-2xl p-5 flex flex-col justify-between items-center text-center
      shadow-lg shadow-black/30 hover:scale-105 hover:shadow-yellow-500/30 transition-all duration-300"
    >
      {/* ❤️ Favorite Icon */}
      <FaHeart
        onClick={() => toggleFavorite(id)}
        className={`absolute top-4 right-4 text-2xl cursor-pointer transition-all duration-300 ${
          isFavorite ? 'text-red-500 scale-110' : 'text-gray-500 hover:text-red-400'
        }`}
      />

      {/* Coin Image + Info */}
      <div className="flex flex-col items-center gap-2">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-10 h-10 object-contain mb-2"
          />
        )}
        <h2 className="text-xl font-semibold">{name}</h2>
        <p className="uppercase text-gray-400 text-sm">{symbol}</p>
      </div>

      {/* Price and Change */}
      <div>
        <p className="text-lg font-bold">{price}</p>
        <p
          className={`text-sm font-medium ${
            isPositive ? 'text-green-400' : 'text-red-400'
          }`}
        >
          {change}
        </p>
      </div>
    </div>
  );
};

export default CoinCard;
