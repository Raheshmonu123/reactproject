import React, { useState } from "react";
import { signupUser } from "./auth";

function Signup({ setShowSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const handleSignup = () => {
    const success = signupUser(username, password);
    if (!success) setErr("User already exists!");
    else {
      alert("Signup successful. Please login.");
      setShowSignup(false);
    }
  };

  return (
    <div>
      <h2>Signup</h2>
      {err && <p style={{ color: "red" }}>{err}</p>}

      <input placeholder="Username" value={username}
        onChange={e => setUsername(e.target.value)} /><br/>

      <input type="password" placeholder="Password"
        value={password} onChange={e => setPassword(e.target.value)} /><br/>

      <button onClick={handleSignup}>Signup</button>
      <p onClick={() => setShowSignup(false)} style={{ cursor: "pointer" }}>
        Already have an account? Login
      </p>
    </div>
  );
}

export default Signup;
