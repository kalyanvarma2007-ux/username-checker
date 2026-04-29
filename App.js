import React, { useState } from "react";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [result, setResult] = useState("");
  const [platforms, setPlatforms] = useState({});
  const [addUsername, setAddUsername] = useState("");
  const [addMessage, setAddMessage] = useState("");

  const checkUsername = async () => {
    if (!username) {
      setResult("⚠️ Enter a username");
      setPlatforms({});
      return;
    }

    try {
      const response = await fetch(
        `/check-username?username=${username}`
      );

      const data = await response.json();

      setPlatforms(data.platforms);

      if (data.available) {
        setResult("✅ Username Available");
      } else {
        setResult("❌ Username Taken");
      }
    } catch (error) {
      setResult("❌ Server error");
      setPlatforms({});
    }
  };

  const handleAddUsername = async () => {
    if (!addUsername) {
      setAddMessage("⚠️ Enter a username to add");
      return;
    }

    try {
      const response = await fetch("/add-username", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: addUsername }),
      });

      const data = await response.json();

      if (response.ok) {
        setAddMessage("✅ Username added successfully");
        setAddUsername("");
      } else {
        setAddMessage(`❌ ${data.error}`);
      }
    } catch (error) {
      setAddMessage("❌ Server error");
    }
  };

  return (
    <div className="app">
      <h2>Username Availability Checker</h2>

      <div className="section">
        <h3>Check Username</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button onClick={checkUsername}>Check</button>
        </div>

        <p className="result">{result}</p>

        {Object.keys(platforms).length > 0 && (
          <div className="platforms">
            <h4>Platform Status:</h4>
            <ul>
              {Object.entries(platforms).map(([platform, available]) => (
                <li key={platform} className={available === null ? "error" : available ? "available" : "taken"}>
                  {platform.charAt(0).toUpperCase() + platform.slice(1)}: {available === null ? "❓ Error" : available ? "✅ Available" : "❌ Taken"}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="section">
        <h3>Add Taken Username</h3>
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter username to mark as taken"
            value={addUsername}
            onChange={(e) => setAddUsername(e.target.value)}
          />
          <button onClick={handleAddUsername}>Add</button>
        </div>
        <p className="result">{addMessage}</p>
      </div>
    </div>
  );
}

export default App;