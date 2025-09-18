import { useState } from 'react';
import './App.css';

function App() {
  const [inputData, setInputData] = useState("");
  const [response, setResponse] = useState(null);

  const handlePredict = () => {
    if (!inputData) return; // prevent empty input

    fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: inputData })
    })
      .then(res => res.json())
      .then(data => setResponse(data))
      .catch(err => console.error(err));
  }

  return (
    <div className="App">
      <div className="container">
        <h1 className="title">Text Classification Dashboard</h1>

        <textarea
          className="input-box"
          placeholder="Type your message here..."
          value={inputData}
          onChange={(e) => setInputData(e.target.value)}
        />

        <button className="send-btn" onClick={handlePredict}>
          Send to Backend
        </button>

        {response && (
          <div className="response-box">
            <h2>Prediction Result</h2>
            <p><strong>Text:</strong> {response.text}</p>
            <p><strong>Prediction:</strong> {response.prediction}</p>
            <p><strong>Confidence:</strong> {(response.probability * 100).toFixed(2)}%</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
