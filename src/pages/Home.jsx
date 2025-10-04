import React, { useState } from 'react';
import destinations from '../data/destinations.js';
import DestinationCard from '../components/DestinationCard.jsx';
import SearchBar from '../components/SearchBar.jsx';
import FilterPanel from '../components/FilterPanel.jsx';
import backgroundImage from '../assets/images/backgroundImage.jpeg'; // your background image

const Home = ({ addToWishlist }) => {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ region: '', type: '' });

  const filteredDestinations = destinations.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) &&
    (filters.region ? d.region === filters.region : true) &&
    (filters.type ? d.type === filters.type : true)
  );

  return (
    <div
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        minHeight: '100vh',
        padding: '20px',
      }}
    >
      <h1 style={{ color: 'white', textAlign: 'center' }}>
        Explore Destinations 🌍
      </h1>

      {/* Search bar */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Filters */}
      <FilterPanel filters={filters} onChange={setFilters} />

      {/* Destination grid */}
      <div className="grid">
        {filteredDestinations.map((destination) => (
          <DestinationCard
            key={destination.name}
            destination={destination}
            onAddToWishlist={addToWishlist}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
