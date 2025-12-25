import { useCart } from "../context/CartContext";
import { useUser } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

export default function Cart() {
  const { cart, addQty, reduceQty } = useCart();
  const { user } = useUser();
  const navigate = useNavigate();

  if (!cart.length)
    return <p style={{ padding: 20 }}>Cart is empty</p>;

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div style={{ padding: 16 }}>
      <h2>My Cart</h2>

      {cart.map(item => (
        <Card key={item._id}>
          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => reduceQty(item._id)}>-</button>
            <b>{item.qty}</b>
            <button onClick={() => addQty(item._id)}>+</button>
          </div>
        </Card>
      ))}

      <Card>
        <h3>Total: ₹{total}</h3>
        <button
          style={{ width: "100%" }}
          onClick={() => {
            if (!user) return navigate("/login");
            navigate("/checkout");
          }}
        >
          Proceed to Checkout
        </button>
      </Card>
    </div>
  );
}
