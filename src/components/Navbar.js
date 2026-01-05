import React from "react";

function Navbar() {
  return (
    <nav style={{
      backgroundColor: "#001f3f",
      padding: "1rem 2rem",
      color: "#00bfff",
      fontSize: "1.5rem",
      fontWeight: "bold",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
    }}>
      <div>Drone Vision</div>
      <div style={{ fontSize: "1rem", color: "#fff" }}>People Detection System</div>
    </nav>
  );
}

export default Navbar;
