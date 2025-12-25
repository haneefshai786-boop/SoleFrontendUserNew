import { useState } from "react";
import API from "../api/axiosConfig";
import { useUser } from "../context/UserContext";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useUser();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      login(res.data);
      navigate("/");
    } catch (err) {
      alert("Invalid email or password");
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={title}>Login</h2>

        <form onSubmit={submitHandler}>
          <input
            style={input}
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            style={input}
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button style={btn}>Login</button>
        </form>

        <p style={text}>
          New user?{" "}
          <Link to="/register" style={link}>Create account</Link>
        </p>
      </div>
    </div>
  );
}

const page = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f0fdf4",
  padding: 16,
};

const card = {
  width: "100%",
  maxWidth: 360,
  background: "#fff",
  padding: 20,
  borderRadius: 14,
  boxShadow: "0 6px 20px rgba(0,0,0,.1)",
};

const title = {
  textAlign: "center",
  marginBottom: 20,
  color: "#166534",
};

const input = {
  width: "100%",
  padding: 14,
  marginBottom: 14,
  fontSize: 16,
  borderRadius: 10,
  border: "1px solid #ccc",
};

const btn = {
  width: "100%",
  padding: 14,
  fontSize: 16,
  background: "#16a34a",
  color: "#fff",
  border: "none",
  borderRadius: 10,
  fontWeight: "bold",
};

const text = {
  marginTop: 14,
  textAlign: "center",
  fontSize: 14,
};

const link = {
  color: "#16a34a",
  fontWeight: "bold",
};
