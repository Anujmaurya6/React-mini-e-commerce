import React, { useEffect, useState } from "react";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(stored);
  }, []);

  return (
    <div className="card p-6 mt-10">
      <h2 className="text-xl font-semibold mb-3">📦 Order History</h2>
      {orders.length === 0 ? (
        <p>No previous orders found.</p>
      ) : (
        <ul className="space-y-2">
          {orders.map((o, i) => (
            <li key={i} className="border-b pb-2">
              <span>Order #{i + 1}</span> — Total: ₹{o.total}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default OrderHistory;
