import { useState } from "react";

function App() {
  const [result, setResult] = useState(null);

  async function getAdvisory() {
    const payload = {
      days_after_sowing: 65,
      ndvi: 0.38,
      weather: {
        temperature: 36,
        humidity: 82,
        rainfall_7d: 5,
      },
    };

    const response = await fetch("http://127.0.0.1:5000/advisory", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();
    setResult(data);
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🌾 Crop Advisory Dashboard</h1>

      <button onClick={getAdvisory} style={{ padding: "10px 20px" }}>
        Get Advisory
      </button>

      {result && (
        <div style={{ marginTop: "30px" }}>
          <h3>Crop Stage: {result.stage}</h3>
          <h4>Vegetation: {result.vegetation_status}</h4>

          <h3>Advisories:</h3>
          <ul>
            {result.advisories.map((a, index) => (
              <li key={index}>
                <b>{a.category}</b> ({a.severity}) — {a.action}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
