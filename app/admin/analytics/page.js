"use client";
import { useEffect, useState } from "react";
import styles from "./analytics.module.css";

export default function AnalyticsPage() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("/api/analytics")
      .then((res) => res.json())
      .then((res) => setData(res));
  }, []);

  return (
    <div className={styles.analyticsContainer}>
      
      {/* HEADER */}
      <div className={styles.analyticsHeader}>
        <h1>📊 Sales Analytics</h1>
        <p>Track your most sold Amul products in real-time</p>
      </div>

      {/* GRID */}
      <div className={styles.analyticsGrid}>
        {data.length === 0 ? (
          <p className={styles.empty}>No data available</p>
        ) : (
          data.map((item, i) => (
            <div key={i} className={styles.analyticsCard}>
              
              <div className={styles.cardTop}>
                <span className={styles.productName}>
                  {item._id}
                </span>

                <span className={styles.salesBadge}>
                  {item.totalSold}
                </span>
              </div>

              <div className={styles.progressBar}>
                <div
                  className={styles.progressFill}
                  style={{
                    width: `${Math.min(item.totalSold * 2, 100)}%`,
                  }}
                />
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}