import React from 'react';

const WishlistButton = ({ isFavorite, onToggle }) => {
  return (
    <button onClick={onToggle}>
      {isFavorite ? '❤️ Remove from Wishlist' : '🤍 Add to Wishlist'}
    </button>
  );
};

export default WishlistButton;  