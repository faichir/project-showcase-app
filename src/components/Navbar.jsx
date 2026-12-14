import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>☕ Coffee Admin</h2>
      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/add-product">Admin Portal</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;