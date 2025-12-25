import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { useCart } from "../context/CartContext";

export default function Search() {
  const [q, setQ] = useState("");
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    if (!q) {
      setProducts([]);
      return;
    }
    API.get(`/products?search=${q}`)
      .then(res => setProducts(res.data))
      .catch(console.error);
  }, [q]);

  return (
    <div style={{ padding: 16 }}>
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search products..."
        style={{
          width: "100%",
          padding: 12,
          borderRadius: 8,
          border: "1px solid green",
          marginBottom: 12
        }}
      />

      {products.map(p => (
        <div
          key={p._id}
          style={{
            border: "1px solid #ddd",
            padding: 12,
            borderRadius: 8,
            marginBottom: 10
          }}
        >
          <h4>{p.name}</h4>
          <p>₹{p.price}</p>
          <button
            onClick={() => addToCart(p)}
            style={{
              background: "green",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: 6
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
