"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Set your launch date here
  const LAUNCH_AT = new Date("2025-09-23T12:00:00Z");

  useEffect(() => {
    function updateCountdown() {
      const now = new Date();
      const diff = Math.max(0, LAUNCH_AT - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTime({ days, hours, minutes, seconds });
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>🚧 Website Under Maintenance</h1>
        <p style={styles.text}>We’ll be back shortly. Thank you for your patience!</p>

        <div style={styles.countdown}>
          <TimeBlock label="Days" value={time.days} />
          <TimeBlock label="Hours" value={time.hours} />
          <TimeBlock label="Minutes" value={time.minutes} />
          <TimeBlock label="Seconds" value={time.seconds} />
        </div>
      </div>
    </div>
  );
}

function TimeBlock({ label, value }) {
  return (
    <div style={styles.block}>
      <div style={styles.blockValue}>{String(value).padStart(2, "0")}</div>
      <span style={styles.blockLabel}>{label}</span>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, #1e293b, #0f172a)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    color: "#fff",
  },
  card: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "16px",
    padding: "40px",
    textAlign: "center",
    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
  },
  title: {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "12px",
  },
  text: {
    fontSize: "16px",
    color: "#d1d5db",
    marginBottom: "24px",
  },
  countdown: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "12px",
  },
  block: {
    textAlign: "center",
  },
  blockValue: {
    fontSize: "22px",
    fontWeight: "bold",
    background: "rgba(255,255,255,0.1)",
    padding: "10px 0",
    borderRadius: "8px",
  },
  blockLabel: {
    fontSize: "12px",
    color: "#9ca3af",
    marginTop: "4px",
    display: "block",
  },
};
