"use client";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Type your order",
      desc: "Just write naturally like “2 milk and butter”",
    },
    {
      id: 2,
      title: "AI understands",
      desc: "It finds products instantly from database",
    },
    {
      id: 3,
      title: "Order confirmed",
      desc: "Stock updates & order is placed instantly",
    },
  ];

  return (
    <section className={styles.how}>
      <h2 className={styles.title}>
        How it <span>works</span>
      </h2>

      <div className={styles.steps}>
        {steps.map((step, i) => (
          <div
            key={step.id}
            className={styles.step}
            style={{ animationDelay: `${i * 0.2}s` }}
          >
            <div className={styles.circle}>{step.id}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}