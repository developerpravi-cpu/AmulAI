"use client";
import { useState } from "react";
import styles from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);

  const items = [
    "Milk", "Butter", "Paneer", "Ghee",
    "Cheese", "Curd", "Ice Cream", "Lassi"
  ];

  return (
    <header className={styles.header}>

      {/* NAV */}
      <div className={styles.navbar}>
        <h2 className={styles.logo}>
          Amul <span>Shop</span>
        </h2>

        {/* Desktop links */}
        <div className={styles.links}>
          <a href="#products">Products</a>
          <a href="#how">How it works</a>
          <a href="/chat">Place Order</a>
        </div>

        {/* Mobile menu button */}
        <button 
          className={styles.menuBtn}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className={styles.mobileMenu}>
          <a href="#products">Products</a>
          <a href="#how">How it works</a>
          <a href="#">Orders</a>
        </div>
      )}

      {/* SCROLL BAR (better than marquee) */}
      <div className={styles.scroll}>
        <div className={styles.track}>
          {[...items, ...items].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>

    </header>
  );
}