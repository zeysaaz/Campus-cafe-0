import { NavLink } from "react-router";

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <h2>☕ Campus Café</h2>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/menu">Menu</NavLink>

        <NavLink to="/cart">
          Cart {cartCount > 0 && `(${cartCount})`}
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;