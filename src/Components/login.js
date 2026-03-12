import React, { useState, useEffect } from 'react';
import '../css/login.css';
import { useNavigate  } from 'react-router-dom';
import { Github, Google } from 'react-bootstrap-icons';

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user session exists in local storage
    const savedSession = localStorage.getItem("authUser"); 
    
    if (savedSession) {
      // If session exists, "replace" the history so they can't go back
      navigate("/home", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const credentials = { email, password };
    var data= "Hello user";
    try {
      const response = await fetch("http://localhost:9090/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });

      if (!response.ok) {
        throw new Error(`Error: ${response.status} caused due to ${response.message}`);
      }

      data = await response.json();
      console.log("Login successful:", data);
      

      localStorage.setItem("authToken", data.token);
      localStorage.setItem("authUser", JSON.stringify(data.user));

      navigate("/home", { replace: true });
    } catch (error) {
      console.log(data);
      console.error("Login failed:", error);
    }
  };
  
  return (
    <div className="lp-root">
      <div className="lp-orb orb-1" />
      <div className="lp-orb orb-2" />
      <div className="lp-orb orb-3" />

      <div className="lp-brand">
        <h1 className="lp-logo">YourBrand</h1>
        <p className="lp-tagline">Secure access to your intelligent workspace.</p>
      </div>

      <main className="lp-card">
        <div className="lp-card-glow" />

        <header className="lp-header">
          <h2>Welcome back</h2>
          <p>Sign in to continue your journey.</p>
        </header>

        <form className="lp-form" onSubmit={handleSubmit}>
          <div className="lp-field">
            <label htmlFor="email">Email</label>
            <div className="lp-input-wrap">
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              {/* <span className="lp-input-underline" /> */}
            </div>
          </div>

          <div className="lp-field">
            <label htmlFor="password">
              <span>Password</span>
              <button
                type="button"
                className="lp-link lp-link-ghost"
                onClick={() => console.log("Forgot password")}
              >
                Forgot?
              </button>
            </label>
            <div className="lp-input-wrap">
              <input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              
            </div>
          </div>

          <div className="lp-row">
            <label className="lp-remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
          </div>

          <button type="submit" className="lp-primary-btn">
            Sign in
          </button>

          <div className="lp-divider">
            <span>or continue with</span>
          </div>

          <div className="lp-social-row">
            <button type="button" className="lp-social-btn">
              <Google size={12} /> Google
            </button>
            <button type="button" className="lp-social-btn">
              <Github size={12} /> GitHub
            </button>
          </div>

          <p className="lp-meta">
            New here?{" "}
            <button
              type="button"
              className="lp-link"
              onClick={() => console.log("Go to signup")}
            >
              Create an account
            </button>
          </p>
        </form>
      </main>
    </div>
  );
}


export default Login;


