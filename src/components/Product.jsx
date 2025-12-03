import { useState, useContext } from "react";
import "./Product.css";
import QuantityPicker from "./QuantityPicker.jsx";
import { FaCartPlus } from "react-icons/fa";
import GlobalContext from "../state/globalContext.js";   // <-- import context

function Product({ data }) {
  const [quantity, setQuantity] = useState(1);
  const { addProductToCart } = useContext(GlobalContext); // <-- get cart function

  const handleAddToCart = () => {
    // Create a product object with quantity
    const productToAdd = {
      ...data,
      quantity
    };
    addProductToCart(productToAdd); // <-- use context instead of alert
  };

  // Parse price safely
  const priceValue = parseFloat(String(data.price).replace("$", "")) || 0;
  const totalPrice = (priceValue * quantity).toFixed(2);

  // Decide whether to use full URL or local /images folder
  const imageSrc = data.image?.startsWith("http")
    ? data.image
    : "/images/" + data.image;

  return (
    <div className="product-card">
      {/* Product Image */}
      {data.image && (
        <img
          className="product-image"
          src={imageSrc}
          alt={data.title || "Product Image"}
        />
      )}

      {/* Product Details */}
      <div className="product-details">
        <label className="product-name">{data.title}</label>
        {data.category && (
          <label className="product-category">{data.category}</label>
        )}
        <label className="product-price">${priceValue.toFixed(2)}</label>
        <label className="total-price">Total: ${totalPrice}</label>
      </div>

      {/* Actions */}
      <button
        className="add-to-cart-btn"
        onClick={handleAddToCart}
      >
        <FaCartPlus /> Add to Cart
      </button>

      <QuantityPicker quantity={quantity} onChange={setQuantity} />
    </div>
  );
}

export default Product;