import { useState } from "react";

function App() {
  const [goal, setGoal] = useState("");
  const [result, setResult] = useState("");

  const generatePrompt = () => {
    if (goal === "job")
      setResult("find frontend internships in bangalore for freshers");
    if (goal === "product")
      setResult("best budget headphones under 3000");
    if (goal === "compare")
      setResult("compare iphone 13 vs iphone 14");
    if (goal === "nearby")
      setResult("cafes near me open now");
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h2>Bino Prompt Helper</h2>
      <p>Generate the right WhatsApp message for Bino search</p>

      <select
        style={{ padding: "10px", width: "100%" }}
        onChange={(e) => setGoal(e.target.value)}
      >
        <option value="">Select your goal</option>
        <option value="job">Find a job</option>
        <option value="product">Buy a product</option>
        <option value="compare">Compare products</option>
        <option value="nearby">Find nearby places</option>
      </select>

      <button
        style={{ marginTop: "15px", padding: "10px", width: "100%" }}
        onClick={generatePrompt}
      >
        Generate WhatsApp Message
      </button>

      {result && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#f1f1f1",
            borderRadius: "6px",
          }}
        >
          <strong>Copy this:</strong>
          <p>{result}</p>
        </div>
      )}
    </div>
  );
}

export default App;
