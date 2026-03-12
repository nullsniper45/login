import React, { useState, useEffect, useRef } from 'react';
import { VscSend } from 'react-icons/vsc';

const Chatmsg = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hey! How's the project coming along?", sender: "them", time: "10:00 AM" },
    { id: 2, text: "Almost done. Just polishing the UI.", sender: "me", time: "10:02 AM" },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now(),
      text: input,
      sender: "me",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.avatar}>JD</div>
        <div style={styles.headerText}>
          <div style={styles.name}>John Doe</div>
          <div style={styles.status}>Active now</div>
        </div>
      </div>

      {/* Message List */}
      <div style={styles.messageList}>
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            style={{ 
              ...styles.messageRow, 
              justifyContent: msg.sender === 'me' ? 'flex-end' : 'flex-start' 
            }}
          >
            <div style={{ 
              ...styles.bubble, 
              backgroundColor: msg.sender === 'me' ? '#e1f5fe' : '#fff',
              border: msg.sender === 'me' ? '1px solid #b3e5fc' : '1px solid #e0e0e0'
            }}>
              <div style={styles.text}>{msg.text}</div>
              <div style={styles.timestamp}>{msg.time}</div>
            </div>
          </div>
        ))}
        <div ref={scrollRef} />
      </div>

      {/* Input Area */}
      <form onSubmit={handleSend} style={styles.inputArea}>
        <input
          style={styles.input}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Send a message..."
        />
        <button type="submit" style={styles.sendBtn}>
          <VscSend />
        </button>
      </form>
    </div>
  );
};

// Simple Styles
const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    width: '350px',
    height: '450px',
    border: '1px solid #ccc',
    borderRadius: '8px 8px 0 0',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    backgroundColor: '#f5f5f5',
    fontFamily: 'Roboto, Arial, sans-serif'
  },
  header: {
    padding: '10px',
    backgroundColor: '#075e54',
    color: 'white',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    borderRadius: '8px 8px 0 0'
  },
  avatar: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    backgroundColor: '#ff5722',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold'
  },
  headerText: { display: 'flex', flexDirection: 'column' },
  name: { fontSize: '14px', fontWeight: 'bold' },
  status: { fontSize: '11px', opacity: 0.8 },
  messageList: {
    flex: 1,
    overflowY: 'auto',
    padding: '15px',
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  messageRow: { display: 'flex', width: '100%' },
  bubble: {
    maxWidth: '75%',
    padding: '8px 12px',
    borderRadius: '12px',
    position: 'relative',
    fontSize: '13px'
  },
  timestamp: {
    fontSize: '10px',
    color: '#888',
    textAlign: 'right',
    marginTop: '4px'
  },
  inputArea: {
    display: 'flex',
    padding: '10px',
    backgroundColor: 'white',
    borderTop: '1px solid #eee'
  },
  input: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: '14px'
  },
  sendBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '18px',
    color: '#075e54'
  }
};

export default Chatmsg;