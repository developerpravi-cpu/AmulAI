"use client";
import styles from "./Products.module.css";

export default function Products() {
  const products = [
    {
      name: "Amul Milk",
      category: "Dairy",
      img: "/images/amul_milk.png",
    },
    {
      name: "Amul Butter",
      category: "Spreads",
      img: "/images/amul_spread.png",
    },
    {
      name: "Paneer",
      category: "Dairy",
      img: "/images/amul_panner.png",
    },
    {
      name: "Ice Cream",
      category: "Frozen",
      img: "/images/amul_ice.png",
    },
  ];

  return (
    <section className={styles.products}>
      <h2 className={styles.title}>
        Popular <span>Products</span>
      </h2>

      <div className={styles.grid}>
        {products.map((p, i) => (
          <div
            key={i}
            className={styles.card}
            style={{ animationDelay: `${i * 0.15}s` }}
          >
            <div className={styles.imageWrap}>
              <img src={p.img} alt={p.name} />
            </div>

            <div className={styles.info}>
              <p className={styles.category}>{p.category}</p>
              <h3>{p.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}