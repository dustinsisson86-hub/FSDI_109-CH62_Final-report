import { useState } from "react";
import "./Admin.css";
import Product from "../components/Product.jsx";

function Admin() {
  // Product state
  const [productForm, setProductForm] = useState({
    title: "",
    category: "",
    image: "",
    price: ""
  });
  const [products, setProducts] = useState([]);

  // Coupon state
  const [couponForm, setCouponForm] = useState({
    code: "",
    discount: ""
  });
  const [coupons, setCoupons] = useState([]);

  // Handlers
  const handleProductChange = (e) =>
    setProductForm({ ...productForm, [e.target.name]: e.target.value });
  const handleCouponChange = (e) =>
    setCouponForm({ ...couponForm, [e.target.name]: e.target.value });

  const saveProduct = () => {
    if (!productForm.title || !productForm.price) return;
    setProducts([...products, productForm]);
    setProductForm({ title: "", category: "", image: "", price: "" });
  };

  const saveCoupon = () => {
    if (!couponForm.code || !couponForm.discount) return;
    setCoupons([...coupons, couponForm]);
    setCouponForm({ code: "", discount: "" });
  };

  return (
    <div className="admin-container">
      <h1 className="text-center mb-5">Store Administration</h1>

      <div className="d-flex gap-4">
        {/* Product Form + Products List */}
        <section className="w-50">
          <div className="p-4 border rounded">
            <h2>Add Product</h2>
            <div>
              <label>Title</label>
              <input
                type="text"
                name="title"
                value={productForm.title}
                onChange={handleProductChange}
              />
            </div>
            <div>
              <label>Category</label>
              <input
                type="text"
                name="category"
                value={productForm.category}
                onChange={handleProductChange}
              />
            </div>
            <div>
              <label>Image (URL)</label>
              <input
                type="text"
                name="image"
                value={productForm.image}
                onChange={handleProductChange}
              />
            </div>
            <div>
              <label>Price</label>
              <input
                type="number"
                name="price"
                value={productForm.price}
                onChange={handleProductChange}
              />
            </div>
            <div>
              <button className="btn btn-dark" onClick={saveProduct}>
                Save Product
              </button>
            </div>

            {/* Products directly under the form */}
            <h3 className="mt-4">Products:</h3>
            {products.length === 0 ? (
              <p>No products yet</p>
            ) : (
              <div className="product-grid">
                {products.map((p, i) => (
                  <Product key={i} data={p} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Coupon Form + Coupons List */}
        <section className="w-50">
          <div className="p-4 border rounded">
            <h2>Add Coupon</h2>
            <div>
              <label>Code</label>
              <input
                type="text"
                name="code"
                value={couponForm.code}
                onChange={handleCouponChange}
              />
            </div>
            <div>
              <label>Discount</label>
              <input
                type="number"
                name="discount"
                value={couponForm.discount}
                onChange={handleCouponChange}
              />
            </div>
            <div>
              <button className="btn btn-dark" onClick={saveCoupon}>
                Save Coupon
              </button>
            </div>

            {/* Coupons directly under the form */}
            <h3 className="mt-4">Coupons:</h3>
            {coupons.length === 0 ? (
              <p>No coupons yet</p>
            ) : (
              <ul>
                {coupons.map((c, i) => (
                  <li key={i}>
                    {c.code} — {c.discount}%
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Admin;