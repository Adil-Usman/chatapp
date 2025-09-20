import React, { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:3001"); // connect to backend

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [user] = useState("User" + Math.floor(Math.random() * 1000));
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.on("chat message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });
    return () => socket.off("chat message");
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    const msg = { user, content: newMessage };
    socket.emit("chat message", msg);
    setNewMessage("");
  };

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>React Real-time Chat</h2>
      <div
        style={{
          border: "1px solid #ccc",
          height: 400,
          overflowY: "scroll",
          padding: 10,
        }}
      >
        {messages.map((msg, i) => (
          <div key={i}>
            <b>{msg.user}:</b> {msg.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <input
        type="text"
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        placeholder="Type a message..."
        style={{ width: "80%", padding: 5, marginRight: "2%" }}
      />
      <button onClick={sendMessage} style={{ padding: 5 }}>
        Send
      </button>
    </div>
  );
}
