import { useState } from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetail from "./pages/FoodDetail";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

function App() {

  const [cart, setCart] = useState([]);

  // Add to Cart
  function addToCart(food) {

    if (!food.available) return;

    setCart((prevCart) => {

      const existingItem = prevCart.find(
        (item) => item.id === food.id
      );

      if (existingItem) {

        return prevCart.map((item) =>
          item.id === food.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );

      }

      return [
        ...prevCart,
        { ...food, qty: 1 }
      ];

    });
  }

  // Increase Quantity
  function increaseQty(id) {

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, qty: item.qty + 1 }
          : item
      )
    );

  }

  // Decrease Quantity
  function decreaseQty(id) {

    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );

  }

  // Remove Item
  function removeItem(id) {

    setCart((prevCart) =>
      prevCart.filter(
        (item) => item.id !== id
      )
    );

  }

  // Clear Cart
  function clearCart() {
    setCart([]);
  }

  // Cart Total Quantity
  const cartCount = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  return (

    <>

      <Navbar cartCount={cartCount} />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Menu */}
        <Route
          path="/menu"
          element={
            <Menu addToCart={addToCart} />
          }
        />

        {/* Food Detail */}
        <Route
          path="/menu/:id"
          element={
            <FoodDetail addToCart={addToCart} />
          }
        />

        {/* Cart */}
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
              clearCart={clearCart}
            />
          }
        />

        {/* Not Found */}
        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

    </>

  );
}

export default App;