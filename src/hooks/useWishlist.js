import { useState } from 'react';

export default function useWishlist() {
  const [wishlist, setWishlist] = useState([]);

  const addToWishlist = (destination) => {
    if (!wishlist.find((d) => d.name === destination.name)) {
      setWishlist([...wishlist, destination]);
    }
  };

  const removeFromWishlist = (name) => {
    setWishlist(wishlist.filter((d) => d.name !== name));
  };

  return { wishlist, addToWishlist, removeFromWishlist };
}