import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axiosConfig";
import { useCart } from "../context/CartContext";

export default function Products() {
  const { subcategoryId } = useParams();
  const [products, setProducts] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    API.get(`/products?subCategory=${subcategoryId}`)
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, [subcategoryId]);

  if (!products.length) {
    return <p style={{ padding: 20 }}>No products found</p>;
  }

  return (
    <div style={{ padding: 12 }}>
      <h2 style={{ marginBottom: 12 }}>Products</h2>

      {/* GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 12
        }}
      >
        {products.map(p => (
          <div
            key={p._id}
            style={{
              background: "#fff",
              borderRadius: 12,
              padding: 12,
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            {/* IMAGE PLACEHOLDER */}
            <div
              style={{
                height: 90,
                background: "#e6f7ec",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                marginBottom: 8
              }}
            >
              🍽️
            </div>

            {/* INFO */}
            <div>
              <h4 style={{ margin: "4px 0" }}>{p.name}</h4>
              <p style={{ fontSize: 12, color: "#777" }}>
                {p.description || "Fresh & tasty"}
              </p>
            </div>

            {/* PRICE + CART */}
            <div style={{ marginTop: 8 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <strong style={{ color: "#1fa463" }}>
                  ₹{p.price}
                </strong>

                <button
                  onClick={() => addToCart({ ...p, qty: 1 })}
                  style={{
                    background: "#1fa463",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "6px 10px",
                    fontSize: 12,
                    cursor: "pointer"
                  }}
                >
                  ADD
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
