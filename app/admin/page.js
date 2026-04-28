"use client";
import { useState, useEffect } from "react";
import styles from "./admin.module.css";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const [name, setName] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [products, setProducts] = useState([]);
  const router = useRouter();
  const [loading, setLoading] = useState(true);

// 🔒 PROTECT ROUTE
useEffect(() => {
  const isAdmin = localStorage.getItem("isAdmin");
 console.log("isAdmin:", localStorage.getItem("isAdmin"));
  if (!isAdmin) {
    router.replace("/login"); // better than push
  } else {
    setLoading(false);
  }
}, []);
  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/login");
  };

  const fetchProducts = async () => {
  try {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
  } catch (err) {
    console.error("Failed to fetch products", err);
  }
};

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleAdd = async () => {
    if (!name || !stock || !category) return;

    await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        stock: Number(stock),
        category,
      }),
    });

    setName("");
    setStock("");
    setCategory("");
    fetchProducts(); // refresh list
  };


if (loading) return null;

  return (
    <div className={styles.container}>
      
    <div className={styles.header}>
        <div className={styles.headerTop}>
          <h1>Amul Admin Panel</h1>

          {/* <button className={styles.logout} onClick={handleLogout}>
            Logout
          </button> */}
        </div>

        <p>
          Manage your dairy shop — add products, track stock,
          and monitor inventory in real time.
        </p>
    </div>

      {/* MAIN GRID */}
      <div className={styles.grid}>

        {/* ADD PRODUCT */}
        <div className={styles.card}>
          <div className={styles.heading}>🧈 Add Product</div>

          <input
            className={styles.input}
            placeholder="Product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            className={styles.input}
            type="number"
            placeholder="Stock quantity"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
          <select
            className={styles.input}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            <option value="Milk & Dairy">🥛 Milk & Dairy</option>
            <option value="Butter & Spreads">🧈 Butter & Spreads</option>
            <option value="Ice Cream & Frozen">🧊 Ice Cream & Frozen</option>
            <option value="Cheese Products">🧀 Cheese Products</option>
            <option value="Curd & Fermented">🍶 Curd & Fermented</option>
            <option value="Beverages & Drinks">🥤 Beverages & Drinks</option>
            <option value="Chocolates & Sweets">🍫 Chocolates & Sweets</option>
            <option value="Paneer & Protein">🧀 Paneer & Protein</option>
            <option value="Bakery & Snacks">🍪 Bakery & Snacks </option>
            <option value="Others">📦 Others</option>
          </select>
          <button className={styles.button} onClick={handleAdd}>
            Add Product
          </button>
        </div>

        {/* PRODUCT LIST */}
        <div className={styles.card}>
          <div className={styles.heading}>📦 Products</div>

          <div className={styles.list}>
            {products.map((p) => (
              <div key={p._id} className={styles.item}>
                <span>{p.name}</span>
                 <span>{p.category}</span>
                <span className={styles.badge}>
                  {p.stock} in stock
                </span>
              </div>
            ))}
          </div>
        </div>

<button
  onClick={async () => {
    await fetch("/api/products", { method: "DELETE" });
    fetchProducts();
  }}
  style={{
    marginTop: "10px",
    background: "black",
    color: "white",
    padding: "8px",
    borderRadius: "6px"
  }}
>
  Delete All Products
</button>
      </div>
    </div>
  );
}