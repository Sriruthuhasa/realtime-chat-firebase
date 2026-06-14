import React, { useState } from "react";
import { auth, googleProvider } from "../firebase";
import { signInWithPopup, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("login");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGoogle = async () => {
    setLoading(true);
    try { await signInWithPopup(auth, googleProvider); }
    catch (e) { setError(e.message); }
    setLoading(false);
  };

  const handleEmail = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (mode === "register") await createUserWithEmailAndPassword(auth, email, password);
      else await signInWithEmailAndPassword(auth, email, password);
    } catch (e) { setError(e.message); }
    setLoading(false);
  };

  return (
    <div className="min-vh-100 d-flex align-items-center" style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-sm-10 col-md-6 col-lg-4">
            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4">
                <div className="text-center mb-4">
                  <i className="bi bi-chat-dots-fill text-primary fs-1" />
                  <h3 className="fw-bold mt-2">ChatFire</h3>
                  <p className="text-muted">Real-time messaging, powered by Firebase</p>
                </div>
                <button className="btn btn-outline-dark w-100 mb-3 d-flex align-items-center justify-content-center gap-2" onClick={handleGoogle} disabled={loading}>
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" width={20} alt="Google" />
                  Continue with Google
                </button>
                <div className="text-center text-muted mb-3"><small>or</small></div>
                <ul className="nav nav-pills nav-fill mb-3">
                  {["login", "register"].map((m) => (
                    <li className="nav-item" key={m}>
                      <button className={`nav-link ${mode === m ? "active" : ""}`} onClick={() => setMode(m)}>
                        {m === "login" ? "Login" : "Sign Up"}
                      </button>
                    </li>
                  ))}
                </ul>
                <form onSubmit={handleEmail}>
                  <input className="form-control mb-2" type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
                  <input className="form-control mb-3" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} />
                  {error && <div className="alert alert-danger py-2 small">{error}</div>}
                  <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                    {loading ? <span className="spinner-border spinner-border-sm" /> : mode === "login" ? "Login" : "Create Account"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
