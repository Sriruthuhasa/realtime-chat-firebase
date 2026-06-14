import React, { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useMessages } from "../hooks/useMessages";
import ChatMessage from "../components/ChatMessage";
import { useAuth } from "../context/AuthContext";

const ChatRoom = () => {
  const { roomId } = useParams();
  const { user, logout } = useAuth();
  const { messages, loading, sendMessage } = useMessages(roomId);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setSending(true);
    await sendMessage(input);
    setInput("");
    setSending(false);
  };

  return (
    <div className="d-flex flex-column vh-100 bg-light">
      <nav className="navbar navbar-dark bg-primary px-3 shadow">
        <span className="navbar-brand fw-bold">
          <i className="bi bi-chat-dots-fill me-2" />
          Chat Room: {roomId}
        </span>
        <div className="d-flex align-items-center gap-3">
          <img src={user?.photoURL} alt="" className="rounded-circle" width={32} height={32} />
          <span className="text-white small">{user?.displayName}</span>
          <button className="btn btn-outline-light btn-sm" onClick={logout}>Sign Out</button>
        </div>
      </nav>

      <div className="flex-grow-1 overflow-auto p-3 p-md-4" style={{ background: "#f0f2f5" }}>
        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary" /></div>
        ) : messages.length === 0 ? (
          <div className="text-center text-muted py-5">
            <i className="bi bi-chat fs-1 d-block mb-2" />
            <p>No messages yet. Say hi!</p>
          </div>
        ) : (
          messages.map((msg) => <ChatMessage key={msg.id} message={msg} />)
        )}
        <div ref={bottomRef} />
      </div>

      <form onSubmit={handleSend} className="p-3 bg-white border-top shadow">
        <div className="input-group">
          <input
            className="form-control form-control-lg rounded-pill me-2 border-0 bg-light"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            disabled={sending}
          />
          <button
            type="submit"
            className="btn btn-primary rounded-circle d-flex align-items-center justify-content-center"
            style={{ width: 48, height: 48 }}
            disabled={!input.trim() || sending}
          >
            {sending
              ? <span className="spinner-border spinner-border-sm" />
              : <i className="bi bi-send-fill" />}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChatRoom;
