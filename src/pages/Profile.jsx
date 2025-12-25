import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Profile() {
  const { user, logout } = useUser();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={{ padding: 20 }}>
        <h2>My Profile</h2>

        <Link to="/login">
          <button style={btn}>Login</button>
        </Link>

        <Link to="/register">
          <button style={{ ...btn, background: "#e8f5e9", color: "green" }}>
            Register
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>My Profile</h2>

      <div style={card}>
        <p><b>Name:</b> {user.name}</p>
        <p><b>Email:</b> {user.email}</p>
      </div>

      <Link to="/orders">
        <button style={btn}>My Orders</button>
      </Link>

      <button
        onClick={() => {
          logout();
          navigate("/login");
        }}
        style={{ ...btn, background: "#ffebee", color: "red" }}
      >
        Logout
      </button>
    </div>
  );
}

const btn = {
  width: "100%",
  padding: 12,
  marginTop: 10,
  borderRadius: 8,
  border: "1px solid green",
  background: "green",
  color: "#fff",
  fontSize: 16
};

const card = {
  border: "1px solid #ddd",
  padding: 12,
  borderRadius: 8,
  marginBottom: 15
};
