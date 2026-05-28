import { useState } from "react";
import "./App.css";
import researcherAgent from "./agents/researcherAgent";
import writerAgent from "./agents/writerAgent";
import strategistAgent from "./agents/strategistAgent";
import coderAgent from "./agents/coderAgent";
import analystAgent from "./agents/analystAgent";

function App() {
  const [niche, setNiche] = useState("");
  const [research, setResearch] = useState("");
  const [writing, setWriting] = useState("");
  const [strategy, setStrategy] = useState("");
  const [code, setCode] = useState("");
  const [analyst, setAnalyst] = useState("");

  function runAgents() {
    const researchResult = researcherAgent(niche);
    setResearch(researchResult);

    const writerResult = writerAgent(niche);
    setWriting(writerResult);

    const strategyResult = strategistAgent(niche);
    setStrategy(strategyResult);

    const codeResult = coderAgent(niche);
    setCode(codeResult);

    const analystResult = analystAgent(niche);
    setAnalyst(analystResult);
  }

  return (
    <div className="app">
      <h1>AI Tiktok Agent System</h1>
      <p className="subtitle">A 5-agent demo workflow built with React</p>

      <div className="control-panel">
        <input
          type="text"
          placeholder="Enter a niche"
          value={niche}
          onChange={() => setNiche(event.target.value)}
        />

        <button onClick={runAgents}>Run Ai Agents</button>
      </div>
      <div className="agent-grid">
        <div classname="agent-card">
          <h2>Researcher Agent</h2>
          <p>{research || "Waiting for input..."}</p>
        </div>

        <div className="agent-card">
          <h2>Writer Agent</h2>
          <p>{writing || "Waiting for input..."}</p>
        </div>

        <div className="agent-card">
          <h2>Strategist Agent</h2>
          <p>{strategy || "Waiting for input..."}</p>
        </div>

        <div classname="agent-card">
          <h2>Coder Agent</h2>
          <p>{code || "Waiting for input..."}</p>
        </div>

        <div className="agent-card">
          <h2>Analyst Agent</h2>
          <p>{analyst || "Waiting for input..."}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
