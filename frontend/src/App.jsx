import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState(null);

  const fetchMessage = async () => {
    const res = await fetch("/api/hello");
    const data = await res.json();
    setMessage(data.message);
  };

  return (
    <div className="app">
      <h1>Python + React</h1>
      <p>React frontend served by Flask backend.</p>
      <button onClick={fetchMessage}>Call API</button>
      {message && <p className="response">{message}</p>}
    </div>
  );
}

export default App;
