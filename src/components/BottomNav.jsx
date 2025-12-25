import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function BottomNav() {
  const { cart } = useCart();
  const { pathname } = useLocation();
  const count = cart.reduce((s, i) => s + i.qty, 0);

  const Item = ({ to, icon, label }) => (
    <Link
      to={to}
      style={{
        flex: 1,
        textAlign: "center",
        color: pathname === to ? "green" : "#555",
        position: "relative"
      }}
    >
      <div style={{ fontSize: 20 }}>{icon}</div>
      <small>{label}</small>

      {to === "/cart" && count > 0 && (
        <span style={{
          position: "absolute",
          top: 0,
          right: "30%",
          background: "red",
          color: "#fff",
          fontSize: 10,
          padding: "2px 6px",
          borderRadius: "50%"
        }}>
          {count}
        </span>
      )}
    </Link>
  );

  return (
    <div style={{
      position: "fixed",
      bottom: 0,
      left: 0,
      right: 0,
      height: 60,
      display: "flex",
      background: "#fff",
      borderTop: "1px solid #ddd"
    }}>
      <Item to="/" icon="🏠" label="Home" />
      <Item to="/search" icon="🔍" label="Search" />
      <Item to="/cart" icon="🛒" label="Cart" />
      <Item to="/profile" icon="👤" label="Profile" />
    </div>
  );
}
