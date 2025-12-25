import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import API from "../api/axiosConfig";
import { useState } from "react";
import Card from "../components/Card";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");

  if (!cart.length) {
    return <p style={{ padding: 20 }}>Cart is empty</p>;
  }

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const placeOrder = async () => {
    if (!address || !phone) {
      alert("Fill address & phone");
      return;
    }

    try {
      await API.post(
        "/userorders",
        {
          products: cart.map(i => ({
            product: i._id,
            name: i.name,
            price: i.price,
            quantity: i.qty
          })),
          total,
          address,
          phone
        },
        {
          headers: { Authorization: `Bearer ${user.token}` }
        }
      );

      clearCart();
      navigate("/orders");
    } catch (err) {
      alert("Order failed");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Checkout</h2>

      <Card>
        <input
          placeholder="Delivery address"
          value={address}
          onChange={e => setAddress(e.target.value)}
        />
        <input
          placeholder="Phone number"
          value={phone}
          onChange={e => setPhone(e.target.value)}
        />
      </Card>

      <Card>
        <h3>Total: ₹{total}</h3>
        <button style={{ width: "100%" }} onClick={placeOrder}>
          Place Order
        </button>
      </Card>
    </div>
  );
}
