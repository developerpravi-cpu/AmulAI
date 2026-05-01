"use client";
import styles from "./home.module.css";
import Link from "next/link";
import Image from "next/image";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HowItWorks from "./components/HowItWorks";
import Products from "./components/Products";

export default function Home() {
  return (
    <main className={styles.container}>
         <Header />
      <div className={styles.wrapper}>

        {/* HERO */}
        <section className={styles.hero}>
          <div className={styles.left}>
            <h1>
              Amul <span>Shop Assistant</span>
            </h1>

            <p>
              Order dairy products faster with AI — just type what you need
              and get it instantly.
            </p>

            <div className={styles.buttons}>
              <Link href="/chat">
                <button className={styles.primary}>
                  Order with AI
                </button>
              </Link>

              {/* 👇 small admin link */}
              <Link href="/login">
                <button className={styles.secondary}>
                  Admin Login
                </button>
              </Link>
            </div>
          </div>

          <div className={styles.right}>
            <Image
              src="/images/amul.jpeg"
              alt="Amul products"
              width={450}
              height={300}
              className={styles.image}
            />
          </div>
        </section>

        {/* FEATURES */}
        {/* <section className={styles.features}>
          <h2>Why use this?</h2>

          <div className={styles.grid}>

            <div className={styles.card}>
              <span>🤖</span>
              <h3>Smart AI Chat</h3>
              <p>Ask for products in natural language</p>
            </div>

            <div className={styles.card}>
              <span>⚡</span>
              <h3>Instant Orders</h3>
              <p>Place orders in seconds without forms</p>
            </div>

            <div className={styles.card}>
              <span>🧈</span>
              <h3>Dairy Focused</h3>
              <p>Built specifically for milk, butter & more</p>
            </div>

          </div>
        </section> */}
        <section id="products">
            <Products />
        </section>

        <section id="how">
          <HowItWorks />
        </section>

      </div>
      <Footer />
    </main>
  );
}