import React from "react";

function Header({ setCurrentPage }) {
  return (
    <header className="header">
      <h1 className="logo">LeafyMart</h1>
      <nav>
        <button onClick={() => setCurrentPage("home")}>Home</button>
        <button onClick={() => setCurrentPage("shop")}>Shop</button>
      </nav>
    </header>
  );
}

export default Header;
