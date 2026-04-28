"use client";
import { useEffect, useState } from "react";
import styles from "./orders.module.css";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

return (
  <div className={styles.container}>
    
    <h1 className={styles.title}>🛒 Orders</h1>

    {/* 🔥 STATS */}
    <div className={styles.stats}>
      <div className={styles.statCard}>
        <p>Total Orders</p>
        <h2>{orders.length}</h2>
      </div>

      <div className={styles.statCard}>
        <p>Total Items</p>
        <h2>
          {orders.reduce((sum, o) => sum + (o.quantity || 0), 0)}
        </h2>
      </div>
    </div>

    {/* GRID */}
    <div className={styles.grid}>
      {orders.map((order) => (
        <div key={order._id} className={styles.card}>

          <h3 className={styles.name}>
            {order.productName || "Unknown Product"}
          </h3>

          <p className={styles.qty}>
            {order.quantity} items ordered
          </p>

          <p className={styles.time}>
            {new Date(order.date || order.createdAt).toLocaleString()}
          </p>

        </div>
      ))}
    </div>

  </div>
);
}