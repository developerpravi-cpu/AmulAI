"use client";
import { useEffect, useState } from "react";
import styles from "./lowStock.module.css";

export default function LowStockPage() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/api/low-stock")
      .then((res) => res.json())
      .then((res) => setProducts(res));
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>⚠️ Low Stock Products</h1>
      <p className={styles.subtitle}>
        Products that need restocking
      </p>

      <div className={styles.card}>
        {products.length === 0 ? (
          <p>All products are well stocked ✅</p>
        ) : (
          products.map((p) => (
            <div key={p._id} className={styles.item}>
              <span>{p.name}</span>
              <span className={styles.badge}>
                Stock: {p.stock}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}