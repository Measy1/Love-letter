import React, { useState } from "react";
import Envelope from "./Envelope";
import LoveLetter from "./LoveLetter";
import "./LoveLetter.css";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const [password, setPassword] = useState("");

  const correctPassword = "ourlove"; // Set your secret password here

  const handleLogin = () => {
    if (password === correctPassword) {
      setIsAuthenticated(true);
    } else {
      alert("Wrong password ❤️");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="login">
        <h2>Enter Our Secret Password 💕</h2>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password..."
        />
        <button onClick={handleLogin}>Open</button>
      </div>
    );
  }

  if (!isOpened) {
    return <Envelope onOpen={() => setIsOpened(true)} />;
  }

  return <LoveLetter />;
}
