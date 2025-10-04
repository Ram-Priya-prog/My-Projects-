import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #ff61a3ff, #ffcc70)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textAlign: "center",
      }}
    >
      {/* Logo */}
      <img
        src="/assets/logo.jpg" // move logo.jpg to public/assets/logo.jpg
        alt="Travel Logo"
        style={{ width: "180px", marginBottom: "20px" }}
      />

      {/* Title */}
      <h1 style={{ fontSize: "2.5rem", marginBottom: "10px" }}>
        Welcome to Travel Explorer 🌍
      </h1>
      <p style={{ marginBottom: "30px", fontSize: "18px" }}>
        Discover your next adventure with us!
      </p>

      {/* Explore button */}
      <button
        onClick={() => navigate("/home")}
        style={{
          padding: "12px 24px",
          fontSize: "18px",
          background: "#fff",
          color: "#ff6f61",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Let’s Explore 🚀
      </button>
    </div>
  );
};

export default Landing;
