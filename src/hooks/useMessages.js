import { useState, useEffect, useCallback } from "react";
import { db } from "../firebase";
import {
  collection, query, orderBy, limit, onSnapshot,
  addDoc, serverTimestamp, where, getDocs, doc, setDoc, getDoc
} from "firebase/firestore";
import { useAuth } from "../context/AuthContext";

export const useMessages = (roomId) => {
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!roomId) return;
    const q = query(
      collection(db, "rooms", roomId, "messages"),
      orderBy("createdAt", "asc"),
      limit(100)
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    }, (err) => {
      setError(err.message);
      setLoading(false);
    });
    return unsub;
  }, [roomId]);

  const sendMessage = useCallback(async (text, imageUrl = null) => {
    if (!user || !roomId || !text.trim()) return;
    await addDoc(collection(db, "rooms", roomId, "messages"), {
      text: text.trim(),
      imageUrl,
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL,
      createdAt: serverTimestamp(),
      readBy: [user.uid],
    });
    await setDoc(doc(db, "rooms", roomId), {
      lastMessage: text.trim(),
      lastMessageAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }, { merge: true });
  }, [user, roomId]);

  return { messages, loading, error, sendMessage };
};

export const useRooms = () => {
  const { user } = useAuth();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, "rooms"),
      where("members", "array-contains", user.uid),
      orderBy("updatedAt", "desc")
    );
    const unsub = onSnapshot(q, (snapshot) => {
      setRooms(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      setLoading(false);
    });
    return unsub;
  }, [user]);

  const createRoom = useCallback(async (name, isPrivate = false) => {
    if (!user) return;
    const roomRef = await addDoc(collection(db, "rooms"), {
      name,
      isPrivate,
      members: [user.uid],
      createdBy: user.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      lastMessage: null,
    });
    return roomRef.id;
  }, [user]);

  return { rooms, loading, createRoom };
};

export const useOnlineStatus = () => {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    const userRef = doc(db, "users", user.uid);
    setDoc(userRef, {
      uid: user.uid,
      displayName: user.displayName,
      photoURL: user.photoURL,
      email: user.email,
      online: true,
      lastSeen: serverTimestamp(),
    }, { merge: true });

    return () => {
      setDoc(userRef, { online: false, lastSeen: serverTimestamp() }, { merge: true });
    };
  }, [user]);
};
