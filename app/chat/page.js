"use client";
import { useState, useRef, useEffect } from "react";
import styles from "./chat.module.css";
import Link from "next/link";

export default function ChatPage() {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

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

  // return (
  //   <div className={styles.container}>
  //     {/* Sidebar */}
  //     <div className={styles.sidebar}>
  //       <h2>Amul AI</h2>
  //       <button
  //         className={styles.newChat}
  //         onClick={() => setChat([])}
  //       >
  //         + New Chat
  //       </button>
  //     </div>

  //     {/* Chat Area */}
  //     <div className={styles.chatArea}>
  //       <div className={styles.messages}>
  //         {chat.map((msg, i) => (
  //           <div
  //             key={i}
  //             className={`${styles.message} ${
  //               msg.role === "user"
  //                 ? styles.user
  //                 : styles.bot
  //             }`}
  //           >
  //             {msg.text}
  //           </div>
  //         ))}

  //         {loading && (
  //           <div className={`${styles.message} ${styles.bot}`}>
  //             Thinking...
  //           </div>
  //         )}

  //         <div ref={chatEndRef}></div>
  //       </div>

  //       <div className={styles.inputBox}>
  //         <input
  //           value={input}
  //           onChange={(e) => setInput(e.target.value)}
  //           placeholder="Ask about Amul products..."
  //           onKeyDown={(e) =>
  //             e.key === "Enter" && sendMessage()
  //           }
  //         />
  //         <button onClick={sendMessage} disabled={loading}>
  //           Send
  //         </button>
  //       </div>
  //     </div>
  //   </div>
  // );

  return (
  <div className={styles.container}>

      {/* 🔙 Back to Home (TOP LEFT - separate) */}
    <Link href="/" className={styles.backHome}>
      ← Back to Home
    </Link>

    {/* 🔥 Floating New Chat */}
    <button
      className={styles.newChatFloating}
      onClick={() => setChat([])}
    >
      + New Chat
    </button>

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

        <div ref={chatEndRef}></div>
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
);
}