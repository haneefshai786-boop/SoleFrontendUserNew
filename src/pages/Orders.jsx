import { useEffect, useState } from "react";
import API from "../api/axiosConfig";
import { useUser } from "../context/UserContext";
import Card from "../components/Card";

export default function Orders() {
  const { user } = useUser();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) return;
    API.get("/userorders", {
      headers: { Authorization: `Bearer ${user.token}` }
    }).then(res => setOrders(res.data));
  }, [user]);

  if (!user) return <p style={{ padding: 20 }}>Please login</p>;

  return (
    <div style={{ padding: 16 }}>
      <h2>My Orders</h2>

      {orders.map(o => (
        <Card key={o._id}>
          <b>Status: {o.status}</b>
          <p>Total: ₹{o.total}</p>

          {o.products.map(p => (
            <p key={p._id}>
              {p.name} × {p.quantity}
            </p>
          ))}
        </Card>
      ))}
    </div>
  );
}
