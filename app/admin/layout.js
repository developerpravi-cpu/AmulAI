"use client";
import styles from "./adminLayout.module.css";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/login");
  };

 return (
  <div className={styles.container}>
    
    {/* MOBILE TOP BAR */}
    <div className={styles.topbar}>
      <button onClick={() => setOpen(!open)} className={styles.menuBtn}>
        ☰
      </button>
      <h2>Admin</h2>
    </div>

    {/* OVERLAY (NEW) */}
    {open && (
      <div 
        className={styles.overlay} 
        onClick={() => setOpen(false)} 
      />
    )}

    {/* SIDEBAR */}
    <aside className={`${styles.sidebar} ${open ? styles.show : ""}`}>
      <h2 className={styles.logo}>Amul Admin</h2>

      <nav className={styles.nav}>
        <Link href="/admin" onClick={() => setOpen(false)}>Manage Products</Link>
        <Link href="/admin/orders" onClick={() => setOpen(false)}>Orders</Link>
        <Link href="/admin/analytics" onClick={() => setOpen(false)}>Analytics</Link>
        <Link href="/admin/low-stock" onClick={() => setOpen(false)}>Low Stock</Link>
      </nav>

      <button onClick={handleLogout} className={styles.logout}>
        Logout
      </button>
    </aside>

    {/* CONTENT */}
    <main className={styles.content}>
      {children}
    </main>
  </div>
);
}