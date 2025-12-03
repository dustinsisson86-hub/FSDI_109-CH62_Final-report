import { useContext } from "react";
import GlobalContext from "../state/globalContext";
import { Link } from "react-router-dom";
import {
  FaHome,
  FaShoppingCart,
  FaInfoCircle,
  FaEnvelope,
  FaUserShield
} from "react-icons/fa";
import "./Navbar.css";

export default function Navbar() {
  const { user, cart } = useContext(GlobalContext);

  return (
    <nav className="custom-navbar">
      <div className="custom-navbar-container">
        <div className="custom-navbar-brand">
          <h1>CH62 Collective</h1>
          <p className="user-greeting">Welcome, {user?.name || "Guest"}</p>
        </div>
        <ul className="custom-navbar-nav">
          <li><Link to="/" className="custom-nav-link"><FaHome /> Home</Link></li>
          <li><Link to="/catalog" className="custom-nav-link"><FaShoppingCart /> Catalog</Link></li>
          <li><Link to="/about" className="custom-nav-link"><FaInfoCircle /> About</Link></li>
          <li><Link to="/contact" className="custom-nav-link"><FaEnvelope /> Contact</Link></li>
          <li><Link to="/admin" className="custom-nav-link"><FaUserShield /> Admin</Link></li>
          <li><Link to="/cart" className="custom-nav-link cart-link">
                <FaShoppingCart />
                <span className="cart-count">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
                 Cart
                 </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}