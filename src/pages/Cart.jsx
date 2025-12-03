import { useContext } from "react";
import GlobalContext from "../state/globalContext";
import { FaTrash, FaTimesCircle } from "react-icons/fa";
import "./Cart.css";

export default function Cart() {
  const { cart, removeProductFromCart, clearCart } = useContext(GlobalContext);

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Cart</h2>
        <p>The cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      <ul className="cart-list">
        {cart.map((item) => (
          <li key={item.id} className="cart-item">
            <img
              src={item.image?.startsWith("http") ? item.image : "/images/" + item.image}
              alt={item.title}
              className="cart-item-image"
            />
            <div className="cart-item-details">
              <h4>{item.title}</h4>
              <p>Quantity: {item.quantity}</p>
              <p>Price: ${item.price}</p>
              <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button
              className="remove-btn"
              onClick={() => removeProductFromCart(item.id)}
            >
              <FaTrash /> Remove
            </button>
          </li>
        ))}
      </ul>
      <button className="clear-btn" onClick={clearCart}>
        <FaTimesCircle /> Clear Cart
      </button>
    </div>
  );
}