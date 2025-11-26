import React, { useState } from "react";
import { loginUser } from "./auth";

function Login({ setLoggedUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const user = loginUser(username, password);
    if (!user) setError("Invalid username or password");
    else setLoggedUser(user);
  };

  return (
    <div>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input placeholder="Username" value={username}
        onChange={e => setUsername(e.target.value)} />
      <br />
      <input type="password" placeholder="Password" value={password}
        onChange={e => setPassword(e.target.value)} />
      <br />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
