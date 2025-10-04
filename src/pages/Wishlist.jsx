import React from 'react';
import { useNavigate } from 'react-router-dom';

const Wishlist = ({ wishlist, setWishlist }) => {
  const navigate = useNavigate();

  // Function to remove an item by name
  const removeFromWishlist = (name) => {
    const updatedWishlist = wishlist.filter((item) => item.name !== name);
    setWishlist(updatedWishlist);
  };

  return (
    <div
      style={{
        padding: '30px',
        minHeight: '100vh',
        backgroundImage: 'url(/assets/wishlist-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        color: 'white',
      }}
    >
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          marginBottom: '20px',
          padding: '10px 15px',
          fontSize: '16px',
          background: '#131212ff',
          color: 'white',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: 'bold',
        }}
      >
        ← Back
      </button>

      <h2 style={{ marginBottom: '20px' }}>❤️ Your Wishlist</h2>

      {wishlist.length === 0 ? (
        <p>No destinations added yet!</p>
      ) : (
        <div className="wishlist-list">
          {wishlist.map((place, index) => (
            <div
              key={index}
              style={{
                border: '1px solid #ddd',
                padding: '15px',
                marginBottom: '10px',
                borderRadius: '8px',
                backgroundColor: 'rgba(0,0,0,0.5)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <div>
                <h3>{place.name}</h3>
                <p>{place.location}</p>
                <p>{place.description}</p>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromWishlist(place.name)}
                style={{
                  padding: '8px 12px',
                  fontSize: '14px',
                  background: '#ff4d4d',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: 'bold',
                }}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
