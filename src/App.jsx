
import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages]);

  const sendMessage = () => {
    if (!message.trim() || typing) return;

    const userText = message.trim();

    setMessages(prev => [
      ...prev,
      { text: userText, sender: "user" },
      { text: "", sender: "bot" }
    ]);

    setMessage("");
    setTyping(true);

    const reply =
      "Hello! Thanks for your message. I am happy to help you. What would you like to know today?";

    const words = reply.split(" ");
    let index = 0;

    const interval = setInterval(() => {
      index++;

      setMessages(prev => {
        const updated = [...prev];

        updated[updated.length - 1] = {
          text: words.slice(0, index).join(" "),
          sender: "bot"
        };

        return updated;
      });

      if (index >= words.length) {
        clearInterval(interval);
        setTyping(false);
      }
    }, 180);
  };

  return (
    <div className="page">

      <nav className="navbar">
        <h2>My Website</h2>
        <span>Home</span>
      </nav>

      <main className="content">
        <h1>Welcome to My Website</h1>
        <p>Explore and connect with us.</p>
      </main>

      {/* Chat Window */}

      {isOpen && (
        <div className="chat-window">

          <div className="chat-header">
            <div className="profile">
              <div className="bot-avatar">✦</div>
              <div>
                <h3>AI Assistant</h3>
                <p><span className="online-dot"></span> Online</p>
              </div>
            </div>

            <button
              className="close-btn"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="chat-body">

            {messages.length === 0 && (
              <div className="welcome">
                <div className="welcome-icon">✦</div>
                <h3>How can I help you?</h3>
                <p>Send a message and let's start chatting!</p>
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.sender}`}
              >
                {msg.sender === "bot" && (
                  <span className="bot-small">✦</span>
                )}

                <span>{msg.text}</span>

                {msg.sender === "bot" &&
                  index === messages.length - 1 &&
                  typing && (
                    <span className="cursor">|</span>
                  )}
              </div>
            ))}

            <div ref={chatEndRef}></div>

          </div>

          <div className="chat-footer">
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={e => setMessage(e.target.value)}
              onKeyDown={e =>
                e.key === "Enter" && sendMessage()
              }
              disabled={typing}
            />

            <button
              className="send-btn"
              onClick={sendMessage}
              disabled={typing || !message.trim()}
            >
              ➤
            </button>
          </div>

          <div className="footer-text">
            Powered by AI Assistant
          </div>

        </div>
      )}

      {/* Floating Chat Button */}

      <button
        className="floating-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open chat"
      >
        {isOpen ? "✕" : "✦"}
      </button>

    </div>
  );
}

export default App;
