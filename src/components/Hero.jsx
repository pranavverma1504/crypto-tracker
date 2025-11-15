import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CoinCard from './CoinCard';
import Navbar from './Navbar';

const Hero = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false); // 🔹 New state

  // 🔹 Fetch data
  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await axios.get(
          'https://api.coingecko.com/api/v3/coins/markets',
          {
            params: {
              vs_currency: 'usd',
              order: 'market_cap_desc',
              per_page: 60,
              page: 1,
              sparkline: false,
            },
          }
        );
        setCoins(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching coins:', error);
      }
    };

    fetchCoins();
  }, []);

  // 🔹 Search handler
  const handleSearchChange = (value) => setSearchTerm(value);

  // 🔹 Favorite toggle logic
  const toggleFavorite = (coinId) => {
    setFavorites((prev) =>
      prev.includes(coinId)
        ? prev.filter((id) => id !== coinId)
        : [...prev, coinId]
    );
  };

  // 🔹 Toggle favorites view
  const toggleViewFavorites = () => {
    setShowFavorites((prev) => !prev);
  };

  // 🔹 Filter logic
  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 🔹 Show either all or only favorites
  const displayCoins = showFavorites
    ? filteredCoins.filter((coin) => favorites.includes(coin.id))
    : filteredCoins;

  return (
    <>
      <Navbar
        onSearchChange={handleSearchChange}
        favoritesCount={favorites.length}
        toggleViewFavorites={toggleViewFavorites}
        showFavorites={showFavorites}
      />

      <section className="w-full min-h-[90vh] bg-[#0b0b0b] text-white px-6 py-10">
        <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-4xl font-bold mb-3">
            Track Your Favorite Cryptocurrencies
          </h1>
          <p className="text-gray-400 mb-10">
            Stay updated with live market prices and trends — all in one place.
          </p>

          {/* 🔹 Status Info */}
          {showFavorites && (
            <p className="text-yellow-400 font-semibold mb-6">
              Showing Favorite Coins ❤️
            </p>
          )}

          {loading ? (
            <p className="text-gray-400">Loading...</p>
          ) : displayCoins.length === 0 ? (
            <p className="text-gray-400">No coins found.</p>
          ) : (
            <div className="flex flex-wrap justify-center gap-6">
              {displayCoins.map((coin) => (
                <CoinCard
                  key={coin.id}
                  id={coin.id}
                  name={coin.name}
                  symbol={coin.symbol}
                  price={`$${coin.current_price.toLocaleString()}`}
                  change={`${coin.price_change_percentage_24h.toFixed(2)}%`}
                  image={coin.image}
                  isFavorite={favorites.includes(coin.id)}
                  toggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Hero;
