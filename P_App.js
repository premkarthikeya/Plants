import React, { useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./components/Cart";
import Footer from "./components/Footer";

function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [cartItems, setCartItems] = useState([]);

  const handleAddToCart = (plant) => {
    setCartItems([...cartItems, plant]);
  };

  return (
    <>
      <Header setCurrentPage={setCurrentPage} />
      {currentPage === "home" && <Home setCurrentPage={setCurrentPage} />}
      {currentPage === "shop" && (
        <Shop onAddToCart={handleAddToCart} />
      )}
      <Cart cartItems={cartItems} />
      <Footer />
    </>
  );
}

export default App;
