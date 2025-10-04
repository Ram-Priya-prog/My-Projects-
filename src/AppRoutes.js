import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import Landing from "./pages/Landing";
import Home from "./pages/Home";
import Wishlist from "./pages/Wishlist";
import DestinationDetail from "./pages/DestinationDetail";
import NotFound from "./pages/NotFound";

const AppRoutes = () => {
  const [wishlist, setWishlist] = useState([]);

  // ✅ Function to add items
  const addToWishlist = (place) => {
    if (!wishlist.find((item) => item.name === place.name)) {
      setWishlist([...wishlist, place]);
    }
  };

  // ✅ Hide wishlist button on landing page
  const location = useLocation();
  const isLandingPage = location.pathname === "/";

  return (
    <>
      {/* Wishlist button only if not on landing page */}
      {!isLandingPage && (
        <Link
          to="/wishlist"
          style={{
            position: "fixed",
            top: "15px",
            left: "15px",
            background: "#ff6f61",
            color: "white",
            padding: "10px 15px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold",
            zIndex: "1000",
          }}
        >
          ❤️ Wishlist ({wishlist.length})
        </Link>
      )}

      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Landing />} />

        {/* Home page with addToWishlist */}
        <Route path="/home" element={<Home addToWishlist={addToWishlist} />} />

        {/* Wishlist page with setWishlist for removing items */}
        <Route
          path="/wishlist"
          element={<Wishlist wishlist={wishlist} setWishlist={setWishlist} />}
        />

        {/* Destination detail page */}
        <Route path="/destination/:name" element={<DestinationDetail />} />

        {/* Not found page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

// Wrap AppRoutes with Router
const AppRoutesWrapper = () => (
  <Router>
    <AppRoutes />
  </Router>
);

export default AppRoutesWrapper;
