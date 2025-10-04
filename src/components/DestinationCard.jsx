// src/components/DestinationCard.jsx
import React, { useState } from 'react';
import WishlistButton from './WishlistButton'; // your custom wishlist button

const DestinationCard = ({ destination, onAddToWishlist }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  const handleToggleWishlist = () => {
    setIsFavorite(!isFavorite); // toggle favorite state
    if (!isFavorite) {
      onAddToWishlist(destination); // add to wishlist only when adding
    }
  };

  return (
    <div className="card">
      {/* Image */}
      <img
        src={destination.image}
        alt={destination.name}
        style={{
          width: '100%',
          height: '180px',
          objectFit: 'cover',
          borderRadius: '8px',
          transition: 'transform 0.3s, box-shadow 0.3s'
        }}
      />

      {/* Hover effect on image */}
      <style>
        {`
          .card img:hover {
            transform: scale(1.05);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          }
        `}
      </style>

      {/* Destination Info */}
      <h3 style={{ margin: '0.8rem 0 0.4rem 0', color: '#00796b' }}>
        {destination.name}
      </h3>
      <p style={{ fontSize: '0.9rem', color: '#555' }}>{destination.description}</p>

      {/* Wishlist Button */}
      <WishlistButton
        isFavorite={isFavorite}
        onToggle={handleToggleWishlist}
      />
    </div>
  );
};

export default DestinationCard;
