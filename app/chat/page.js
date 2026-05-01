"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./chat.module.css";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { head } from "framer-motion/client";

export default function ChatPage() {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const messagesRef = useRef(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop =
        messagesRef.current.scrollHeight;
    }
  }, [chat]);
  // useEffect(() => {
  //   chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  // }, [chat]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setChat((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      const botMsg = {
        role: "bot",
        text: data.reply || "No response",
      };

      setChat((prev) => [...prev, botMsg]);
    } catch {
      setChat((prev) => [
        ...prev,
        { role: "bot", text: "Error occurred" },
      ]);
    }

    setLoading(false);
  };

  return (
  <div className={styles.page}>
    <Header />
      <main className={styles.main}>
        <div className={styles.container}>
            {/* 🔙 Back to Home (TOP LEFT - separate) */}
             <div className={styles.topBar}>
                <Link href="/" className={styles.backBtn}>
                  ← Home
                </Link>

                <button
                  className={styles.newChatBtn}
                  onClick={() => setChat([])}
                >
                  + New Chat
                </button>
             </div>

           {/* Chat Card */}
            <div className={styles.chatCard}>            
              <div className={styles.header}>
                Amul AI Assistant
              </div>
              <div className={styles.messages}>
                {chat.map((msg, i) => (
                  <div
                    key={i}
                    className={`${styles.message} ${
                      msg.role === "user" ? styles.user : styles.bot
                    }`}
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {msg.text}
                  </div>
                ))}

                {loading && (
                  <div className={`${styles.message} ${styles.bot}`}>
                    Thinking...
                  </div>
                )}

                <div className={styles.messages} ref={messagesRef}></div>
              </div>

              <div className={styles.inputBox}>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about Amul products..."
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                />
                <button onClick={sendMessage}>Send</button>
              </div>
            </div>

        </div>
      </main>
    <Footer />
 </div>
);
}