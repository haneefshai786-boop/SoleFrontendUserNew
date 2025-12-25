import { Routes, Route } from "react-router-dom";
import BottomNav from "./components/BottomNav";

import Folders from "./pages/Folders";
import Vendors from "./pages/Vendors";
import Categories from "./pages/Categories";
import Subcategories from "./pages/Subcategories";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Checkout from "./pages/Checkout";

function App() {
  return (
    <div style={{ paddingBottom: 70 }}>
      <Routes>
        <Route path="/" element={<Folders />} />
        <Route path="/vendors/:folderId" element={<Vendors />} />
        <Route path="/categories/:vendorId" element={<Categories />} />
        <Route path="/subcategories/:categoryId" element={<Subcategories />} />
        <Route path="/products/:subcategoryId" element={<Products />} />

        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/orders" element={<Orders />} />

        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <BottomNav />
    </div>
  );
}

export default App;
