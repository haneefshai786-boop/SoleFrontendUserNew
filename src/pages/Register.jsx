import { useState } from "react";
import API from "../api/axiosConfig";
import { useUser } from "../context/UserContext";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useUser();
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", {
        name,
        email,
        password,
      });
      login(res.data);
      navigate("/");
    } catch (err) {
      const msg =
        err.response?.data?.message || "Registration failed";
      alert(msg);
    }
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={title}>Create Account</h2>

        <form onSubmit={submitHandler}>
          <input style={input} placeholder="Name" value={name}
            onChange={e => setName(e.target.value)} required />

          <input style={input} placeholder="Email" type="email"
            value={email}
            onChange={e => setEmail(e.target.value)} required />

          <input style={input} placeholder="Password" type="password"
            value={password}
            onChange={e => setPassword(e.target.value)} required />

          <button style={btn}>Register</button>
        </form>

        <p style={text}>
          Already have account?{" "}
          <Link to="/login" style={link}>Login</Link>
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
};

const link = {
  color: "#16a34a",
  fontWeight: "bold",
};
