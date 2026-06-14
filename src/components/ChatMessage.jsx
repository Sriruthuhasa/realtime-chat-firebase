import React from "react";
import { useAuth } from "../context/AuthContext";
import TimeAgo from "react-timeago";

const ChatMessage = ({ message }) => {
  const { user } = useAuth();
  const isOwn = message.uid === user?.uid;
  const timestamp = message.createdAt?.toDate?.();

  return (
    <div className={`d-flex mb-3 ${isOwn ? "flex-row-reverse" : "flex-row"} align-items-end gap-2`}>
      <img
        src={message.photoURL || `https://ui-avatars.com/api/?name=${message.displayName}&background=random`}
        alt={message.displayName}
        className="rounded-circle flex-shrink-0"
        style={{ width: 32, height: 32, objectFit: "cover" }}
      />
      <div style={{ maxWidth: "70%" }}>
        {!isOwn && (
          <small className="text-muted d-block mb-1 ms-1">{message.displayName}</small>
        )}
        <div
          className={`px-3 py-2 rounded-3 shadow-sm ${
            isOwn ? "bg-primary text-white" : "bg-white border"
          }`}
        >
          {message.imageUrl && (
            <img src={message.imageUrl} alt="attachment" className="img-fluid rounded mb-2" style={{ maxHeight: 200 }} />
          )}
          <p className="mb-0" style={{ wordBreak: "break-word" }}>{message.text}</p>
        </div>
        {timestamp && (
          <small className={`d-block mt-1 text-muted ${isOwn ? "text-end me-1" : "ms-1"}`}>
            <TimeAgo date={timestamp} />
          </small>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
