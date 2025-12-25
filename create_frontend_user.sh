#!/bin/bash

# Create project structure
mkdir -p ~/SoleFrontendUserNew/src/{pages,components,context,api}
cd ~/SoleFrontendUserNew

# Initialize npm project
npm init -y

# Install dependencies
npm install react react-dom react-router-dom axios

# Create index.html
cat > index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Sole Frontend User</title>
</head>
<body>
<div id="root"></div>
<script type="module" src="/src/main.jsx"></script>
</body>
</html>
EOF

# Create main.jsx
cat > src/main.jsx << 'EOF'
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CartProvider } from "./context/CartContext";
import { UserProvider } from "./context/UserContext";
import './index.css';

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <UserProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </UserProvider>
  </BrowserRouter>
);
EOF

# Create App.jsx
cat > src/App.jsx << 'EOF'
import { Routes, Route } from "react-router-dom";
import Folders from "./pages/Folders";
import Vendors from "./pages/Vendors";
import Categories from "./pages/Categories";
import Subcategories from "./pages/Subcategories";
import Products from "./pages/Products";
import BottomNav from "./components/BottomNav";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Folders />} />
        <Route path="/vendors/:folderId" element={<Vendors />} />
        <Route path="/categories/:vendorId" element={<Categories />} />
        <Route path="/subcategories/:categoryId" element={<Subcategories />} />
        <Route path="/products/:subcategoryId" element={<Products />} />
      </Routes>
      <BottomNav />
    </>
  );
}
EOF

# Create BottomNav.jsx
cat > src/components/BottomNav.jsx << 'EOF'
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaClipboardList, FaUser, FaShoppingCart } from "react-icons/fa";

export default function BottomNav() {
  const location = useLocation();
  const links = [
    { to: "/", label: "Home", icon: <FaHome /> },
    { to: "/orders", label: "Orders", icon: <FaClipboardList /> },
    { to: "/profile", label: "Profile", icon: <FaUser /> },
    { to: "/cart", label: "Cart", icon: <FaShoppingCart /> },
  ];
  return (
    <nav style={{
      position: "fixed",
      bottom: 0,
      width: "100%",
      background: "#fff",
      boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
      display: "flex",
      justifyContent: "space-around",
      padding: "8px 0",
      zIndex: 1000,
    }}>
      {links.map(link => (
        <Link
          key={link.to}
          to={link.to}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: 12,
            color: location.pathname === link.to ? "#27ae60" : "#555",
            textDecoration: "none",
            fontWeight: location.pathname === link.to ? "600" : "400",
          }}
        >
          <span style={{ fontSize: 20, marginBottom: 2 }}>{link.icon}</span>
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
EOF

# Create Contexts
cat > src/context/UserContext.jsx << 'EOF'
import { createContext, useContext, useState } from "react";
export const UserContext = createContext();
export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  return <UserContext.Provider value={{ user, setUser }}>{children}</UserContext.Provider>
};
export const useUser = () => useContext(UserContext);
EOF

cat > src/context/CartContext.jsx << 'EOF'
import { createContext, useContext, useState } from "react";
export const CartContext = createContext();
export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const addToCart = (product) => setCart([...cart, product]);
  return <CartContext.Provider value={{ cart, addToCart }}>{children}</CartContext.Provider>
};
export const useCart = () => useContext(CartContext);
EOF

# Create index.css
cat > src/index.css << 'EOF'
body { margin:0; font-family:Arial,sans-serif; background:#f4f9f4; color:#333; }
.page { padding:16px; }
.grid-2 { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:16px; }
.card { background:#fff; border-radius:12px; box-shadow:0 2px 8px rgba(0,0,0,0.1); padding:16px; text-align:center; cursor:pointer; transition:0.2s; }
.card:hover { transform:translateY(-5px); box-shadow:0 6px 18px rgba(0,0,0,0.15); background-color:#e0f4e0; }
.card-icon { font-size:28px; margin-bottom:8px; color:#27ae60; }
.product-card { background:#fff; border-radius:12px; padding:16px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.1); transition:0.2s; }
.product-card:hover { transform:translateY(-4px); box-shadow:0 6px 12px rgba(0,0,0,0.15); }
.product-card h3 { margin:0 0 8px 0; color:#27ae60; }
button { background-color:#27ae60; color:#fff; border:none; padding:8px 12px; border-radius:6px; cursor:pointer; font-weight:600; transition:0.2s; }
button:hover { background-color:#1e8449; }
EOF

# Create Pages (Folders, Vendors, Categories, Subcategories, Products)
cat > src/pages/Folders.jsx << 'EOF'
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axiosConfig";

export default function Folders() {
  const [folders, setFolders] = useState([]);
  useEffect(() => { API.get("/folders").then(res=>setFolders(res.data)).catch(console.error); }, []);
  return (
    <div className="page">
      <div className="grid-2">
        {folders.map(f => (
          <Link key={f._id} to={`/vendors/${f._id}`}>
            <div className="card">
              <div className="card-icon">🏪</div>
              <h3>{f.name}</h3>
              <p style={{fontSize:12,color:"#777"}}>Explore</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
EOF

cat > src/pages/Vendors.jsx << 'EOF'
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axiosConfig";

export default function Vendors() {
  const { folderId } = useParams();
  const [vendors, setVendors] = useState([]);
  useEffect(()=>{ API.get(`/vendors/folder/${folderId}`).then(res=>setVendors(res.data)).catch(console.error); }, [folderId]);
  return <div className="page">
    <div className="grid-2">{vendors.map(v=>(
      <Link key={v._id} to={`/categories/${v._id}`}>
        <div className="card">
          <div className="card-icon">🏬</div>
          <h3>{v.name}</h3>
        </div>
      </Link>
    ))}</div>
  </div>
}
EOF

cat > src/pages/Categories.jsx << 'EOF'
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axiosConfig";

export default function Categories() {
  const { vendorId } = useParams();
  const [categories, setCategories] = useState([]);
  useEffect(()=>{ API.get(`/categories/vendor/${vendorId}`).then(res=>setCategories(res.data)).catch(console.error); }, [vendorId]);
  return <div className="page">
    <div className="grid-2">{categories.map(c=>(
      <Link key={c._id} to={`/subcategories/${c._id}`}>
        <div className="card">
          <div className="card-icon">📂</div>
          <h3>{c.name}</h3>
        </div>
      </Link>
    ))}</div>
  </div>
}
EOF

cat > src/pages/Subcategories.jsx << 'EOF'
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api/axiosConfig";

export default function Subcategories() {
  const { categoryId } = useParams();
  const [subcategories, setSubcategories] = useState([]);
  useEffect(()=>{ API.get(`/subcategories/${categoryId}`).then(res=>setSubcategories(res.data)).catch(console.error); }, [categoryId]);
  return <div className="page">
    <div className="grid-2">{subcategories.map(s=>(
      <Link key={s._id} to={`/products/${s._id}`}>
        <div className="card">
          <div className="card-icon">🗂️</div>
          <h3>{s.name}</h3>
        </div>
      </Link>
    ))}</div>
  </div>
}
EOF

cat > src/pages/Products.jsx << 'EOF'
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axiosConfig";
import { useCart } from "../context/CartContext";

export default function Products() {
  const { subcategoryId } = useParams();
  const [products,setProducts]=useState([]);
  const { addToCart } = useCart();
  useEffect(()=>{ API.get(`/products?subCategory=${subcategoryId}`).then(res=>setProducts(res.data)).catch(console.error); }, [subcategoryId]);
  return <div className="page">
    <h2>Products</h2>
    {products.map(p=>(
      <div key={p._id} className="product-card">
        <h3>{p.name}</h3>
        <p>{p.description}</p>
        <p>₹{p.price}</p>
        <button onClick={()=>addToCart({...p, qty:1})}>Add to Cart</button>
      </div>
    ))}
  </div>
}
EOF

echo "✅ Sole Frontend User (new) created at ~/SoleFrontendUserNew"
echo "cd ~/SoleFrontendUserNew && npm run dev to start"
