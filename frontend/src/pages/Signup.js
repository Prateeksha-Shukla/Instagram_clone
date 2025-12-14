import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [fullname, setFullname] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (!email || !fullname || !username || !password) {
      return alert("Please fill all fields");
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, fullname, username, password }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Signup successful! You can now log in.");
        navigate("/login"); // go to login page
      } else {
        alert(data.message || "Error signing up");
      }
    } catch (err) {
      console.error(err);
      alert("Server error, try again later");
    }
  };

  return (
    <div className="signup-container">
      <div className="signup-card">
        <h1 className="signup-logo">Instagram</h1>
        <p className="signup-subtext">
          Sign up to see photos and videos from your friends.
        </p>

        <form onSubmit={handleSignup} className="signup-form">
          <input
            type="email"
            placeholder="Mobile Number or Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Full Name"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="signup-btn">
            Sign up
          </button>
        </form>

        <p className="signup-terms">
          By signing up, you agree to our <b>Terms</b>, <b>Privacy Policy</b> and{" "}
          <b>Cookies Policy</b>.
        </p>
      </div>

      <div className="signup-login-box">
        <p>
          Have an account?{" "}
          <Link to="/login" className="signup-login-link">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
