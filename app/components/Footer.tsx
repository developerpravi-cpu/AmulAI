"use client";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>

      <div className={styles.container}>

        {/* LOGO */}
        <h2 className={styles.logo}>
          Amul <span>Shop</span>
        </h2>

        {/* LINKS */}
        <div className={styles.links}>
          <a href="#products">Products</a>
          <a href="#how">How it works</a>
          <a href="/chat">Place Order</a>
        </div>

        {/* COPYRIGHT */}
        <p className={styles.copy}>
          © {new Date().getFullYear()} Amul Shop Assistant. All rights reserved.
        </p>

      </div>

    </footer>
  );
}