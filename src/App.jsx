import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import ChatRoom from "./pages/ChatRoom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/room/:roomId" element={<PrivateRoute><ChatRoom /></PrivateRoute>} />
          <Route path="*" element={<Navigate to="/room/general" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
